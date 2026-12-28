import React,{useEffect,useRef,useState} from "react";
import Viewer from "./Viewer";
import {trackModel,speeds} from "./track";

const reasons={lost:"Bahn verlassen",timeout:"Nach 20 s noch unterwegs",stuck:"Stecken geblieben",
  blocked:"Start blockiert",offroute:"Übergang verpasst"};
const button="rounded-full font-bold text-sm px-4 py-2 disabled:opacity-50 bg-slate-100 hover:bg-slate-200";
const primary=button+" !bg-sky-700 text-white hover:!bg-sky-800";
const speedLabel=v=>v.toFixed(2).replace(".",",")+" m/s";
const outcome=r=>r.status==="exit"?"Ziel "+(r.outlet+1):reasons[r.status];

export default function TrackLab({plan,seed}){
  const [data,setData]=useState(null);
  const [mode,setMode]=useState("auto-left");
  useEffect(()=>{
    try { setData({plan,mode,model:trackModel(plan,mode.endsWith("right"),mode.startsWith("auto"))}); }
    catch(e){setData({plan,mode,error:e.message});}
  },[plan,mode]);
  if(data?.plan!==plan||data.mode!==mode) return <p>Baue das Physikmodell …</p>;
  if(data.error) return <p role="alert">{data.error}</p>;
  return <>
    {plan.used?.switch>0&&<label className="block p-3 bg-orange-50 rounded-xl">Weichenmodus
      <select className="mx-3 p-1 rounded" value={mode} onChange={e=>setMode(e.target.value)}>
        <option value="auto-left">Automatisch · zuerst links</option><option value="auto-right">Automatisch · zuerst rechts</option>
        <option value="left">Fest links</option><option value="right">Fest rechts</option>
      </select>
      <span className="text-sm">Im Automatikmodus schaltet jede befahrene Weiche einzeln um. Die Testreihe startet in der gewählten Stellung.</span>
    </label>}
    <Session key={mode} model={data.model} name={plan.name} seed={seed}/>
  </>;
}

function Session({model,name,seed}){
  const worker=useRef(),positions=useRef(null);
  const [error,setError]=useState(""),[total,setTotal]=useState(0),[busy,setBusy]=useState(false);
  const [inlet,setInlet]=useState(0),[speed,setSpeed]=useState(.35);
  const [runs,setRuns]=useState([]),[selected,select]=useState(0);
  const [playing,play]=useState(false),[rate,setRate]=useState(1),[reset,restart]=useState(0);
  const starts=model.routes.map((_,i)=>i);
  const result=runs[selected],passed=runs.filter(r=>r.status==="exit").length;
  useEffect(()=>()=>worker.current?.terminate(),[]);
  function stop(){
    worker.current?.terminate();
    worker.current=null;
    setBusy(false);
  }
  function show(i){
    select(i);restart(x=>x+1);play(true);
  }
  function start(all){
    const queue=all?starts.flatMap(inlet=>speeds.map(speed=>({inlet,speed}))):[{inlet,speed}];
    setError("");setRuns([]);select(0);play(false);setTotal(queue.length);setBusy(true);
    const w=worker.current=new Worker(new URL("./physics.worker.js",import.meta.url),{type:"module"});
    function fail(msg){stop();setError(msg);}
    w.onerror=()=>fail("Die Simulation konnte nicht ausgeführt werden.");
    w.onmessage=({data})=>{
      if(worker.current!==w)return;
      if(data.type==="error")return fail(data.message);
      if(data.type==="shot"){
        positions.current=data.result.motion?.final;
        setRuns(prev=>[...prev,data.result]);
        if(!all)show(0);
      }
      if(queue.length)w.postMessage({type:"shot",...queue.shift()});
      else stop();
    };
    const devices=model.devices?.map(d=>d.kind==="switch"&&d.auto&&!all&&positions.current?
      {...d,right:positions.current[d.index]??d.right}:d);
    w.postMessage({type:"init",model:{...model,devices}});
  }
  const open=runs.filter(r=>r.status==="timeout").length;
  const last=result?.last??model.sockets[result?.inlet??inlet].index;
  return <section className="bg-white rounded-2xl shadow p-5 space-y-4">
    <h2 className="text-xl font-extrabold">Bahnprüfung · {name} <small className="text-slate-500">#{seed}</small></h2>
    <div className="flex flex-wrap gap-3 items-center text-sm">
      <label>Start <select className="rounded border p-2" value={inlet} disabled={busy} onChange={e=>setInlet(+e.target.value)}>
        {starts.map(i=><option key={i} value={i}>S{i+1}</option>)}</select></label>
      <label>Tempo <select className="rounded border p-2" value={speed} disabled={busy} onChange={e=>setSpeed(+e.target.value)}>
        {speeds.map(v=><option key={v} value={v}>{speedLabel(v)}</option>)}</select></label>
      <button className={button} disabled={busy} onClick={()=>start(false)}>Einzellauf</button>
      {busy?<button className={button} onClick={stop}>Abbrechen</button>:
        <button className={primary} onClick={()=>start(true)}>Alle Starts prüfen · {starts.length*speeds.length} Läufe</button>}
    </div>
    <p className="text-sm text-slate-600">Die Testreihe prüft je Start fünf Anschubgeschwindigkeiten. Ein Lauf zählt, wenn die Kugel alle Übergänge eines Wegs der Reihe nach passiert und die Zielmitte erreicht.</p>
    {error&&<p role="alert">{error}</p>}
    {total>0&&<div className={"rounded-xl p-3 "+(passed===total?"bg-emerald-50":busy?"bg-sky-50":"bg-amber-50")} aria-live="polite">
      <b>{busy?"Prüfung läuft":runs.length<total?"Unvollständig":passed===total?"Alle Läufe im Ziel":open+passed===runs.length?"Ausgang offen":"Prüfung mit Ausfällen"} · {runs.length} von {total} berechnet</b>
      {busy&&<progress className="block w-full my-2" value={runs.length} max={total}/>}
      {runs.length>0&&<div>{passed} von {runs.length} im Ziel ({Math.round(100*passed/runs.length)} %) · {open} offen · {runs.length-open-passed} fehlgeschlagen · Erreichte Ziele {new Set(runs.filter(r=>r.status==="exit").map(r=>r.outlet)).size} von {model.sockets.length-starts.length}</div>}
    </div>}
    <Viewer model={model} inlet={result?.inlet??inlet} trace={result?.trace} motion={result?.motion} playing={playing} rate={rate} reset={reset}
      failed={result&&result.status!=="exit"?last:null} onFinish={()=>play(false)}/>
    {result&&<div className="flex flex-wrap items-center gap-2 text-sm">
      <b>S{result.inlet+1} · {speedLabel(result.speed)} · {outcome(result)} · {result.duration.toFixed(2)} s · {Math.round(result.cm||0)} cm</b>
      {result.motion?.changes.map(c=><span key={c.index}>Weiche #{c.index+1} → {c.right?"rechts":"links"}</span>)}
      {result.motion?.peak.map((a,i)=>a>.005&&<span key={"w"+i}>Wippe {i+1} · {(a*180/Math.PI).toFixed(1)}°</span>)}
      {result.status!=="exit"&&<span className="text-red-700">Zuletzt erreicht · Teil {last+1} ({model.groups[last].name})</span>}
      {!!result.trace.length&&<>
        <button className={button} onClick={()=>show(selected)}>Von vorn</button>
        <button className={button} onClick={()=>play(!playing)}>{playing?"Pause":"Abspielen"}</button>
        <button className={button} onClick={()=>setRate(rate===1?.25:1)}>{rate===1?"Zeitlupe":"Normaltempo"}</button>
      </>}
    </div>}
    {runs.length>0&&<div className="overflow-auto">
      <h3 className="font-bold mb-2">Lauf zur Wiedergabe auswählen</h3>
      <table className="text-sm w-full"><thead><tr><th>Start</th>{(total===1?[runs[0].speed]:speeds).map(v=><th key={v}>{speedLabel(v)}</th>)}</tr></thead>
        <tbody>{(total===1?[runs[0].inlet]:starts).map(i=><tr key={i}><th>S{i+1}</th>
          {(total===1?[0]:speeds.map((_,j)=>i*speeds.length+j)).map(k=>{
            const r=runs[k];
            return <td key={k} className="text-center p-1">{r?<button onClick={()=>show(k)}
              className={"w-full rounded-lg p-2 "+(r.status==="exit"?"bg-emerald-100 text-emerald-900":"bg-amber-100 text-amber-900")+(selected===k?" ring-2 ring-slate-700":"")}>{outcome(r)}</button>:"–"}</td>;
          })}</tr>)}</tbody></table>
    </div>}
    <p className="text-xs text-slate-500">Modelltest mit einer 24,5-mm-Kugel. Die Weiche wechselt nach der Durchfahrt zwischen zwei Rinnen. Wippen kippen unter Kugellast. Maße, Masse und Rückstellung sind Näherungen. Standardrinnen, Start und Ziel sind angenähert. Importierte Modelle mit erkannten Anschlüssen verwenden die Druckgeometrie. {model.supports?"Die Stützsteine sind feste Hindernisse. Die Standfestigkeit bleibt ungeprüft.":"Stütztürme sind nicht simuliert."} Drucktoleranzen und die Rückhaltung im Ziel werden nicht geprüft. Ein Zeitlimit lässt den Ausgang offen.</p>
  </section>;
}
