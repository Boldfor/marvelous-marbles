import React,{useState} from "react";
import {lengths} from "./supports";

const colors={1:"#a34415",2:"#2259aa",3:"#007269",4:"#7341b3",6:"#a52561",8:"#334155"};
const format=n=>n===1?"1×2":"2×"+n;
const column=x=>x<26?String.fromCharCode(65+x):column(Math.floor(x/26)-1)+column(x%26);
const position=b=>column(b.x)+(b.y+1);
const orientation=b=>b.w===b.h?"–":b.w>b.h?"waagerecht":"senkrecht";

export function Materials({supports:{stock,used}}){
  return <div className="mt-4">
    <h3 className="font-bold">Steinformate der Unterkonstruktion</h3>
    <table className="w-full text-center text-sm mt-2">
      <thead><tr><th className="text-left">Format</th><th>Benötigt</th><th>Aus Sets</th><th>Übrig</th></tr></thead>
      <tbody>{lengths.map(n=><tr key={n} className="border-t">
        <th className="py-1 text-left" style={{color:colors[n]}}>{format(n)}</th>
        <td>{used[n]}</td><td>{stock[n]}</td><td>{stock[n]-used[n]}</td>
      </tr>)}</tbody>
    </table>
    <p className="text-xs mt-2 text-slate-600">{stock.tiles} glatte Decksteine bleiben unverbaut. Die Formate stammen aus den Setlisten. Manuelle Änderungen der Gesamtzahl begrenzen die Menge, ergänzen aber keine Formate.</p>
  </div>;
}

export default function SupportPlan({plan}){
  const [layer,select]=useState(0);
  const {blocks}=plan.supports;
  const levels=blocks.at(-1).z+1,z=Math.min(layer,levels-1);
  const row=blocks.filter(b=>b.z===z);
  const [left,top,w,h]=plan.bbox;
  return <div className="bg-white rounded-2xl shadow p-5 space-y-3">
    <h3 className="font-bold">Unterkonstruktion · {blocks.length} Steine</h3>
    <p className="text-sm">Beginne auf der Grundplatte mit Lage 1. Die Zahlen im Raster sind die Steinnummern dieser Lage. Die Position bezeichnet die linke obere Noppe.</p>
    <div className="flex flex-wrap gap-2">
      {Array.from({length:levels},(_,i)=><button key={i} aria-pressed={i===z} onClick={()=>select(i)}
        className={"rounded-full text-sm font-bold px-3 py-2 "+(i===z?"bg-slate-800 text-white":"bg-slate-100")}>Lage {i+1}</button>)}
    </div>
    <div className="flex flex-wrap gap-3 text-sm font-bold"><span>{row.length} Steine</span>
      {lengths.map(n=>{const qty=row.filter(b=>b.n===n).length;
        return qty?<span key={n} style={{color:colors[n]}}>{qty} × {format(n)}</span>:null;})}
    </div>
    <div className="overflow-auto">
      <svg className="w-full" style={{minWidth:w*17}} viewBox={[-2,-1.7,w+2.2,h+2].join(" ")} role="img" aria-label={"Stützen in Lage "+(z+1)}>
        <defs><pattern id="studGrid" width="1" height="1" patternUnits="userSpaceOnUse">
          <rect width="1" height="1" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth=".04"/>
        </pattern></defs>
        <rect width={w} height={h} fill="url(#studGrid)"/>
        <g fontSize=".6" textAnchor="middle" fill="#334155">
          {Array.from({length:w},(_,i)=><text key={i} x={i+.5} y={-.4}>{column(i+left)}</text>)}
          {Array.from({length:h},(_,i)=><text key={i} x={-1} y={i+.72}>{i+top+1}</text>)}
        </g>
        {Array.from({length:(plan.network?.plates||1)-1},(_,i)=><rect key={i} x={20*(i+1)-.06} width=".12" height={h} fill="#64748b"/>)}
        <g transform={"translate("+(-left)+" "+(-top)+")"}>{row.map((b,i)=><g key={i}>
          <title>{position(b)} · {format(b.n)} · {orientation(b)}</title>
          <rect x={b.x+.04} y={b.y+.04} width={b.w-.08} height={b.h-.08} rx=".16" fill={colors[b.n]}/>
          <text x={b.x+b.w/2} y={b.y+b.h/2} fill="white" textAnchor="middle" dominantBaseline="central"
            fontWeight="bold" fontSize={b.w===1?".58":".75"}>{i+1}</text>
        </g>)}</g>
      </svg>
    </div>
    <details><summary className="text-sm font-bold cursor-pointer">Positionen für Lage {z+1}</summary>
      <div className="grid gap-1 md:grid-cols-3 text-xs mt-3">{row.map((b,i)=><div className="rounded bg-slate-50 p-2" key={i}>
        <b>{i+1}. {position(b)}</b> · {format(b.n)} {orientation(b)}
      </div>)}</div>
    </details>
  </div>;
}
