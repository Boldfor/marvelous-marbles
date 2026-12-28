import { assign, classify } from "./geometry";
import React, { useState } from "react";
import { downloadPart, importPart, meshStore } from "./importPart";

export default function PrintEditor({ parts, save, remove, test, update, simulate }) {
  const [link,setLink]=useState("");
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState("");
  async function add(files) {
    if (busy) return;
    setBusy(true);
    const errors=[];
    for (const file of files) {
      try {
        const part=await importPart(file || await downloadPart(link));
        await meshStore(part.id,part.mesh).catch(()=>{throw Error("Lokaler Speicher nicht verfügbar oder voll.");});
        save(part);
        if (!file) setLink("");
      } catch (e) {
        errors.push((file ? file.name+" – " : "") + (e instanceof TypeError || e.name==="TimeoutError"
          ? "Download oder Import fehlgeschlagen. Bitte die STL- oder 3MF-Datei lokal auswählen." : e.message));
      }
    }
    setError(errors.join("\n"));
    setBusy(false);
  }
  return <section className="bg-white rounded-2xl shadow p-5 space-y-3 text-sm">
    <h3 className="font-bold text-base">Eigene Druckteile</h3>
    <form className="flex flex-wrap gap-2" onSubmit={e=>{ e.preventDefault(); add([null]); }}>
      <input type="url" aria-label="Direkter Dateilink" placeholder="https://…/teil.3mf"
        className="border rounded-xl px-3 py-2 flex-1 min-w-0" value={link} required disabled={busy}
        onChange={e=>setLink(e.target.value)}/>
      <button disabled={busy || !link.trim()} className="rounded-full bg-violet-700 text-white disabled:opacity-50 font-bold px-4 py-2">Link importieren</button>
      <label className="cursor-pointer rounded-full bg-violet-50 text-violet-800 font-bold px-4 py-2 focus-within:ring">
        Dateien auswählen
        <input type="file" accept=".stl,.3mf" multiple disabled={busy} className="sr-only"
          onChange={e=>{ const files=Array.from(e.target.files); e.target.value=""; if (files.length) add(files); }}/>
      </label>
    </form>
    <p className="text-xs text-slate-500">STL oder 3MF · bis 20 MB je Datei · lokal auf diesem Gerät gespeichert</p>
    {busy && <p role="status">Teile werden eingelesen …</p>}
    {error && <p role="alert" className="text-red-700 whitespace-pre-line">{error}</p>}
    <ul className="divide-y" aria-live="polite">
      {parts.map(p=><li key={p.id} className="flex flex-wrap items-center gap-3 py-3">
        <strong className="flex-1 break-all">{p.name}</strong>
        {p.restoreFailed ? <span>Datei fehlt · Bitte neu importieren</span> :
          p.dims && !p.mesh ? <span>Analyse läuft …</span> :
          !p.pending ? <button className="rounded-full bg-violet-700 text-white px-3 py-2 font-bold" onClick={()=>test(p.id)}>Einbauen</button>
          : <span className="text-amber-800">Anschlüsse unklar</span>}
        {p.graph && p.mesh && !p.pending && <button className="rounded-full bg-sky-100 text-sky-900 px-3 py-2 font-bold" onClick={()=>simulate(p.id)}>Physik testen</button>}
        <button disabled={busy} className="text-slate-600 underline" onClick={()=>{remove(p.id); meshStore(p.id,null).catch(()=>{});}}>Entfernen</button>
        {p.mesh && p.graph?.ports.length>0 && <details className="basis-full text-xs">
          <summary className="cursor-pointer text-violet-800">Anschlüsse prüfen</summary>
          <p className="my-2">Draufsicht mit Ursprung links oben. Wähle je Öffnung die Verwendung. Nur geometrisch verbundene Wege sind möglich.</p>
          {p.graph.ports.map(port=><label key={port.id} className="flex justify-between py-1">
            {["Rechts","Unten","Links","Oben"][port.dir]} · {port.xy.join(" / ")} · Ebene {port.level}
            <select className="border rounded p-1" value={port.role||"off"} onChange={e=>update(assign(p,p.graph.ports.map(q=>q.id===port.id?{...q,role:e.target.value}:q)))}>
              <option value="off">Unbenutzt</option><option value="in">Einlauf</option><option value="out">Auslauf</option>
            </select>
          </label>)}
          <button className="text-violet-800 underline" onClick={()=>update(classify(p))}>Automatisch erkennen</button>
        </details>}
      </li>)}
    </ul>
    {parts.some(p=>p.pending) && <p className="text-xs text-slate-600">Bei diesen Teilen ist der Kugelweg noch unklar. Sie bleiben in der Liste und werden bei der Planung ausgelassen.</p>}
  </section>;
}
