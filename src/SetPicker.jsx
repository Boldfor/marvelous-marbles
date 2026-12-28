import React,{useEffect,useRef} from "react";
import {ids,standardKeys} from "./inventory";
import {PRESETS} from "./engine";

export default function SetPicker({counts,extras,change,inline=false}){
  const menu=useRef(null);
  useEffect(()=>{
    if(inline)return;
    const close=e=>{if(!menu.current?.contains(e.target))menu.current.open=false;};
    document.addEventListener("pointerdown",close);
    return ()=>document.removeEventListener("pointerdown",close);
  },[inline]);
  const selected=ids.filter(id=>counts[id]);
  const adjusted=standardKeys.some(key=>extras[key]);
  const names=selected.map(id=>(counts[id]>1?counts[id]+"× ":"")+PRESETS[id].short);
  const plates=selected.reduce((sum,id)=>sum+counts[id]*PRESETS[id].plates,0);
  function update(id,n){
    const next={...counts};
    if(n) next[id]=n;
    else delete next[id];
    change(next,extras);
  }
  const options=<fieldset className="space-y-1 text-sm">
    <legend className="sr-only">Meine Sets</legend>
    {ids.map(id=>{
      const p=PRESETS[id],n=counts[id]||0;
      return <div key={id} className={"flex items-center gap-1 p-2 rounded-lg "+(n?"bg-sky-50":"hover:bg-slate-50")}>
        <label className="flex items-center gap-2 flex-1 cursor-pointer">
          <input type="checkbox" className="w-4 h-4 shrink-0" checked={!!n} onChange={()=>update(id,n?0:1)}/>
          <span><b>{p.short}</b><span className="block text-xs text-slate-600">{p.official===false?"Vorlage mit 3.200 Bausteinen":
            p.parts+" Teile · "+p.plates+" Grundplatte"+(p.plates===1?"":"n")}</span></span>
        </label>
        <button aria-label={p.short+" entfernen"} className="rounded-full bg-white border w-8 h-8 disabled:opacity-40" disabled={!n} onClick={()=>update(id,n-1)}>−</button>
        <b className="min-w-6 text-center">{n}</b>
        <button aria-label={p.short+" hinzufügen"} className="rounded-full bg-white border w-8 h-8" onClick={()=>update(id,n+1)}>+</button>
      </div>;
    })}
    {selected.length>0&&<p className="pt-2 font-semibold">{names.join(" + ")}{!selected.includes("xxl-sammlung")&&" · "+plates+" Grundplatte"+(plates===1?"":"n")}</p>}
    {adjusted&&<div className="text-xs text-slate-600 pt-1">Manuelle Abweichungen werden mitgerechnet.{" "}
      <button className="underline text-sky-800" onClick={()=>change(counts,Object.fromEntries(Object.entries(extras).filter(([k])=>!standardKeys.includes(k))))}>Manuelle Korrekturen zurücksetzen</button></div>}
  </fieldset>;
  if(inline)return options;
  return <details className="relative" ref={menu} onKeyDown={e=>{
    if(e.key==="Escape"){menu.current.open=false;menu.current.querySelector("summary").focus();}
  }}>
    <summary className="cursor-pointer rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold bg-white max-w-[260px] break-words">
      {names.length?names.join(" + ")+(adjusted?" · angepasst":""):adjusted?"Eigener Bestand":"Sets auswählen"}
    </summary>
    {/** Fixed on small screens so the panel cannot overflow a wrapped toolbar. */}
    <div className="fixed inset-x-3 bottom-3 sm:absolute sm:inset-auto sm:top-full sm:left-1/2 sm:-translate-x-1/2 sm:w-80 mt-2 z-50 bg-white shadow-xl border rounded-2xl p-3 max-h-[75vh] overflow-auto">
      {options}
      <button className="w-full mt-3 rounded-full bg-slate-800 text-white py-2 text-sm font-bold" onClick={()=>{menu.current.open=false;}}>Fertig</button>
    </div>
  </details>;
}
