import React,{useCallback,useEffect,useMemo,useRef,useState} from "react";
import {meshStore} from "../importPart";
import {printedModel,revision} from "./units";
import {standard,samples} from "./standard";
import Viewer from "./Viewer";

const status={exit:"Auslauf",lost:"Herausgefallen",timeout:"Zeitlimit",stuck:"Stillstand",blocked:"Einlauf blockiert"};
const btn="px-4 py-2 rounded-full bg-slate-100 hover:bg-slate-200 text-sm font-bold disabled:opacity-40";
const primary="px-4 py-2 rounded-full bg-violet-700 text-white text-sm font-bold disabled:opacity-40";
const num=v=>v.toLocaleString("de-DE",{minimumFractionDigits:2,maximumFractionDigits:2});
const worker=()=>new Worker(new URL("./physics.worker.js",import.meta.url),{type:"module"});

function Summary({runs,entries,exits}) {
  if(!runs.length) return null;
  const arrived=runs.filter(r=>r.status==="exit");
  const outcomes=Object.keys(status).filter(k=>k!=="exit");
  return <div className="space-y-3">
    <div className="flex flex-wrap gap-3 text-sm">
      <strong className="text-green-800">{arrived.length} von {runs.length} am Auslauf</strong>
      {outcomes.map(k=><span key={k}>{status[k]} {runs.filter(r=>r.status===k).length}</span>)}
    </div>
    <div className="overflow-auto">
      <table className="w-full text-sm text-center">
        <thead className="bg-slate-100"><tr><th className="p-2">Start</th><th>Läufe</th>
          {exits.map((_,i)=><th key={i} className="p-2">A{i+1}</th>)}<th>Ø Austritt</th><th>Ø Laufzeit*</th></tr></thead>
        <tbody>{entries.map((_,i)=>{
          const a=arrived.filter(r=>r.inlet===i);
          const mean=(key,unit)=>a.length?num(a.reduce((sum,r)=>sum+r[key],0)/a.length)+unit:"–";
          return <tr key={i} className="border-b"><th className="p-2 text-green-800">E{i+1}</th>
            <td>{runs.filter(r=>r.inlet===i).length}</td>
            {exits.map((_,j)=><td key={j} className="text-blue-800">{a.filter(r=>r.outlet===j).length}</td>)}
            <td>{mean("final"," m/s")}</td><td>{mean("duration"," s")}</td></tr>;
        })}</tbody>
      </table>
    </div>
    <p className="text-xs text-slate-500">* Mittelwerte nur für erreichte Ausläufe. Die Tabelle zählt beobachtete Durchläufe. Ein leerer Auslauf kann bei anderen Startbedingungen erreichbar sein.</p>
  </div>;
}

function Session({model,cacheKey,active,automatic,done,halt}){
  const [inlet,setInlet]=useState(0),[speed,setSpeed]=useState(.45);
  const [rate,setRate]=useState(.25),[playing,setPlaying]=useState(false),[reset,setReset]=useState(0);
  const [result,setResult]=useState(null),[busy,setBusy]=useState(false);
  const [runs,setRuns]=useState([]),[running,setRunning]=useState(false);
  const [ready,setReady]=useState(false),[error,setError]=useState("");
  const ref=useRef(null),finished=useRef(false);
  const entries=model.sockets.filter(s=>s.role==="in"),exits=model.sockets.filter(s=>s.role==="out");
  const total=entries.length*100;
  const finish=useCallback(()=>{finished.current=true;setPlaying(false);},[]);
  useEffect(()=>{
    let live=true, w, records=[];
    function fail(message){
      if(!live)return;
      setError(message);setRunning(false);setBusy(false);setReady(false);halt();
      w?.terminate();
    }
    async function init(){
      try {records=await meshStore(cacheKey)||[];} catch {records=[];}
      if(!live)return;
      setRuns([...records]);
      if(records.length===total && !active){done();return;}
      w=worker();ref.current=w;
      w.onerror=()=>fail("Physik konnte nicht geladen werden. Bitte aktualisiere die Seite.");
      w.onmessage=({data})=>{
        if(!live)return;
        if(data.type==="ready"){
          setReady(true);
          if(automatic && records.length<total){
            w.postMessage({type:"batch",index:records.length});setRunning(true);
          } else if(automatic) done();
        }
        if(data.type==="error")fail(data.message||"Berechnung fehlgeschlagen.");
        if(data.type==="shot"){
          setResult(data.result);setBusy(false);finished.current=false;
          setPlaying(data.result.trace.length>0);
        }
        if(data.type==="trial" && data.index===records.length+1){
          records.push(data.result);setRuns([...records]);
          if(records.length%5===0) meshStore(cacheKey,[...records]).catch(()=>{
            if(live)setError("Ergebnisse konnten nur für diese Sitzung gespeichert werden.");
          });
          if(records.length===total){setRunning(false);done();}
        }
      };
      w.postMessage({type:"init",model});
    }
    init().catch(e=>fail(e.message));
    return ()=>{live=false;w?.terminate();};
  },[cacheKey,model]);
  function shoot(){
    setPlaying(false);setBusy(true);setResult(null);
    ref.current.postMessage({type:"shot",inlet,speed});
  }
  function toggleBatch(){
    ref.current.postMessage({type:running?"pause":"batch",index:runs.length});
    setRunning(!running);
    if(running) halt();
  }
  function rewind(){
    setPlaying(false);finished.current=false;setReset(v=>v+1);
  }
  if(!active)return running?<div className="rounded-xl bg-violet-50 p-3 text-sm">Druckteiltest im Hintergrund · {runs.length} / {total} · <button className="underline" onClick={toggleBatch}>Pausieren</button></div>:null;
  return <>
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_260px]">
      <div>
        <Viewer model={model} inlet={inlet} trace={result?.trace} playing={playing} rate={rate} reset={reset} onFinish={finish}/>
        <p className="text-xs mt-2 text-slate-500">Ziehen zum Drehen · Scrollen zum Zoomen · <b className="text-green-800">E Eingang</b> · <b className="text-blue-800">A Ausgang</b></p>
      </div>
      <div className="space-y-4 text-sm">
        <h3 className="font-bold text-base">Einzelkugel · Ø 24,5 mm</h3>
        <label className="block">Einlauf
          <select className="w-full p-2 mt-1 border rounded-xl" value={inlet} disabled={busy} onChange={e=>{rewind();setResult(null);setInlet(+e.target.value);}}>
            {entries.map((_,i)=><option key={i} value={i}>E{i+1}</option>)}
          </select>
        </label>
        <label className="block">Starttempo · <b>{num(speed)} m/s</b>
          <input className="block w-full mt-2" type="range" min="0" max="1.5" step=".05" value={speed} disabled={busy} onChange={e=>{rewind();setSpeed(+e.target.value);setResult(null);}}/>
        </label>
        <div className="flex gap-2 flex-wrap">
          <button className={primary} disabled={!ready||busy} onClick={shoot}>{busy?"Berechne …":!ready?"Modell laden …":"Kugel starten"}</button>
          <button className={btn} disabled={!result?.trace.length} onClick={()=>{if(finished.current)rewind();setPlaying(!playing);}}>{playing?"Pause":finished.current?"Wiederholen":"Weiter"}</button>
          <button className={btn} disabled={!result} onClick={rewind}>Zurücksetzen</button>
        </div>
        <label className="block">Wiedergabe
          <select className="ml-2 border p-1 rounded" value={rate} onChange={e=>setRate(+e.target.value)}>
            {[.1,.25,.5,1].map(n=><option key={n} value={n}>{n.toLocaleString("de-DE")}×</option>)}
          </select>
        </label>
        {result && <div className="bg-amber-50 rounded-xl p-3 space-y-1">
          <b>{status[result.status]} {result.outlet>=0?"A"+(result.outlet+1):""}</b>
          <p>Laufzeit {num(result.duration)} s</p><p>Spitze {num(result.peak)} m/s</p>
          {result.outlet>=0 && <p>Austritt {num(result.final)} m/s</p>}
        </div>}
      </div>
    </div>
    {error && <p role="alert" className="text-red-700">{error}</p>}
    <div className="border-t pt-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-bold">Testreihe · {runs.length} / {total}</h3>
        {runs.length<total ? <button className={btn} disabled={!ready} onClick={toggleBatch}>
          {running?"Pausieren":runs.length?"Test fortsetzen":"Testreihe starten"}</button>:<b className="text-green-800">Abgeschlossen</b>}
      </div>
      <progress className="w-full accent-violet-600" value={runs.length} max={total}/>
      <p className="text-xs text-slate-600">100 Läufe pro Einlauf mit 0,20 bis 1,15 m/s und fünf seitlichen Startpositionen. Nach 6 s endet ein Lauf mit Zeitlimit. Große Dateien können mehrere Minuten benötigen. Ergebnisse bleiben auf diesem Gerät.</p>
      <Summary runs={runs} entries={entries} exits={exits}/>
    </div>
  </>;
}

export default function Lab({parts,active,selected,select}){
  const eligible=useMemo(()=>parts.filter(p=>p.mesh&&!p.pending&&p.graph),[parts]);
  const [complete,setComplete]=useState([]),[paused,setPaused]=useState(false);
  const key=p=>revision+"-"+p.id+"-"+p.graph.ports.map(q=>q.role).join("");
  const next=eligible.find(p=>!complete.includes(key(p)));
  const current=active && selected ? selected : next?.id || eligible[0]?.id || "r4";
  const part=eligible.find(p=>p.id===current);
  const id=part?current:samples[current]?current:"r4";
  const model=useMemo(()=>part?printedModel(part):standard(id),[part,id]);
  const cacheKey=part?key(part):revision+"-"+id;
  const automatic=!!part&&!paused&&!complete.includes(cacheKey);
  useEffect(()=>{if(active&&!selected) select(id);},[active,selected,id,select]);
  const session=<Session key={cacheKey} model={model} active={active} automatic={automatic} cacheKey={cacheKey}
    halt={()=>setPaused(true)} done={()=>setComplete(all=>all.includes(cacheKey)?all:[...all,cacheKey])}/>;
  if(!active)return automatic?session:null;
  return <section className="bg-white rounded-2xl shadow p-5 space-y-4">
    <div className="flex gap-3 items-center justify-between flex-wrap">
      <h2 className="text-xl font-bold">Physik · Bauteiltest</h2>
      <select aria-label="Bauteil testen" value={id} onChange={e=>select(e.target.value)} className="border rounded-xl px-3 py-2 max-w-full">
        {eligible.length>0&&<optgroup label="Druckteile">{eligible.map(p=><option key={p.id} value={p.id}>{p.name}</option>)}</optgroup>}
        <optgroup label="Standardteile">{Object.entries(samples).map(([k,v])=><option key={k} value={k}>{v}</option>)}</optgroup>
      </select>
    </div>
    <p className="text-sm text-slate-600">{part?"Berechnung am vollständigen Druckmodell.":"Standardteil mit angenähertem Rinnenprofil."} Rapier simuliert Schwerkraft, Rotation und Kontakt. Reibung und Material sind Schätzwerte. Prüfe den Lauf am echten Teil.</p>
    {session}
    {parts.length>eligible.length&&<p className="text-xs">Für weitere Druckteile werden ein gespeichertes Modell und erkannte Ein- und Ausläufe benötigt.</p>}
  </section>;
}
