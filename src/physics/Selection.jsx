import React,{useEffect,useRef,useState} from "react";

export default function Selection({settings,seed,setSeed,onBusy}){
  const [report,setReport]=useState(null);
  const worker=useRef(null);
  function stop(){
    worker.current?.terminate();
    worker.current=null;
    onBusy(false);
  }
  useEffect(()=>{
    setReport(prev=>prev?.settings===settings && prev.current===seed?prev:null);
    return stop;
  },[settings,seed]);

  function start(){
    const base={settings,current:seed,original:seed};
    setReport({...base,busy:true,rows:[]});
    onBusy(true);
    function fail(message){
      stop();
      setReport({...base,message,rows:[]});
    }
    try{
      const w=worker.current=new Worker(new URL("./physics.worker.js",import.meta.url),{type:"module"});
      w.onerror=()=>{if(worker.current===w)fail("Die Simulation konnte nicht gestartet werden.");};
      w.onmessage=({data})=>{
        if(worker.current!==w)return;
        if(data.type==="progress") setReport({...base,busy:true,...data.progress});
        if(data.type==="error")fail(data.message);
        if(data.type==="selection"){
          stop();
          const {winner,rows}=data.result;
          const current=winner??seed;
          const message=!winner?"Keine Variante hat von jedem Start aus ein Ziel erreicht. Die bisherige Bahn bleibt erhalten.":
            winner===seed?"Die bisherige Bahn bleibt die beste Wahl.":"Bahn "+winner+" wurde übernommen.";
          setReport({...base,rows,current,winner,message});
          setSeed(current);
        }
      };
      w.postMessage({type:"optimize",input:{...settings,seed}});
    } catch(e){fail(e.message);}
  }

  return <section className="bg-white shadow rounded-2xl p-4 space-y-3 text-sm">
    <div className="flex flex-wrap gap-3 items-center">
      <div className="flex-1 min-w-[220px]">
        <h2 className="font-bold text-base">Mit Physik optimieren</h2>
        <p className="text-slate-600">Vergleicht diese Bahn mit bis zu zwei Varianten und übernimmt die beste automatisch. Fünf Geschwindigkeiten je Start, bei Weichen zwei Reihen mit wechselnden Stellungen ab links und ab rechts. Große Druckteile können mehrere Minuten dauern.</p>
      </div>
      {report?.busy?<button className="bg-slate-100 font-bold rounded-full px-4 py-2" onClick={()=>{stop();setReport(null);}}>Suche abbrechen</button>:
        <button className="bg-sky-700 hover:bg-sky-800 text-white font-bold rounded-full px-4 py-2" onClick={start}>Beste Bahn suchen</button>}
    </div>
    {report?.busy&&<div role="status">{report.total?
      <><b>Bahn {report.code} · {report.done} von {report.total} Läufen</b>
      <progress className="block w-full" value={report.done} max={report.total}/></>:"Erzeuge Varianten …"}
      <p className="text-xs">Ein Tabwechsel oder geänderte Vorgaben beenden die Suche.</p></div>}
    {report?.message&&<div role="status" className="flex flex-wrap items-center gap-3">
      <b>{report.message}</b>
      {report.current!==report.original&&<button className="text-sky-800 underline" onClick={()=>setSeed(report.original)}>Zurück zu {report.original}</button>}
    </div>}
    {!!report?.rows.length&&<>
      <div className="overflow-auto"><table className="w-full text-center whitespace-nowrap">
        <thead><tr>{["Bahncode","Im Ziel","Offen","Fehler","Treffer je Start","Erreichte Ziele","Ø Fahrweg"].map(t=><th className="p-2" key={t}>{t}</th>)}</tr></thead>
        <tbody>{report.rows.map(r=><tr key={r.code} className={r.code===report.winner?"bg-sky-100 font-bold":"border-t"}>
          <td className="p-2">{r.code}{r.code===report.original?" (Ausgangsbahn)":""}</td>
          <td>{r.passed}/{r.total} · {Math.round(100*r.passed/r.total)} %</td><td>{r.open}</td><td>{r.failed}</td>
          <td>{r.hits.join(" · ")}{r.hits.includes(0)?" (ausgeschieden)":""}</td><td>{r.goals}</td><td>{r.passed?Math.round(r.mean)+" cm":"–"}</td>
        </tr>)}</tbody>
      </table></div>
      <p className="text-xs text-slate-600">Jeder Start braucht mindestens einen Treffer. Es zählen zuerst die meisten Treffer, dann der schwächste Start, weniger Fehler und mehr erreichte Ziele. Bei Gleichstand zählt der längere mittlere Kugelweg. Nach 20 Sekunden bleibt ein Lauf offen. Die Simulation ist eine Näherung.</p>
    </>}
  </section>;
}
