import React from "react";

export default function Quantities({ rows, inv, limits, onStock, onLimits, plan }) {
  function field(row, key, placeholder) {
    const id = row.inv;
    const label = { stock: "Bestand", min: "Minimum", max: "Maximum" }[key];
    return <input type="number" min="0" aria-label={label + " " + row.name}
      className="w-full border rounded-lg p-1 text-center text-sm"
      placeholder={String(placeholder)}
      value={key === "stock" ? inv[id] ?? 0 : limits[id]?.[key] ?? ""}
      onChange={e => {
        const n = e.target.value === "" ? undefined : Number(e.target.value);
        if (key === "stock") onStock({ ...inv, [id]: n ?? 0 });
        else onLimits({ ...limits, [id]: { ...limits[id], [key]: n } });
      }} />;
  }
  return <>
    <h3 className="font-bold">Welche Teile sollen in die Bahn?</h3>
    <p className="text-sm text-slate-600 my-2">Minimum 1 macht ein Teil zur Pflicht. Maximum 0 schließt es aus.
      Leere Felder lassen den ganzen Bestand zu. {plan.supports?"Die Stützsteine sind nach Format in der Stückliste aufgeschlüsselt.":"Die Stützen sind geschätzt."}
      Die Regeln gelten für neu berechnete Bahnen.</p>
    <button className="text-sm text-sky-700 mb-3" onClick={() => onLimits({})}>Alle Mengenvorgaben löschen</button>
    <div className="grid gap-x-2 gap-y-3 items-center text-xs" style={{gridTemplateColumns:"minmax(0,1fr) repeat(3, minmax(44px, 13%)) 12%"}}>
      <b>Bauteil</b><b>Bestand</b><b>Min.</b><b>Max.</b><b>Plan</b>
      {rows.map(row => {
        const k = row.inv;
        const count = k === "bricks" ? plan.bricks : k === "kugeln" ? 1 : k === "tunnel" ? plan.tun : plan.used?.[k] || 0;
        return <React.Fragment key={k}>
          <div className="break-words"><span style={{color:row.color}}>● </span>{row.name} {!k.startsWith("print_") && row.size}
            {limits[k]?.min > 0 && <strong className="block text-violet-700">Pflicht</strong>}</div>
          {field(row,"stock",0)}{field(row,"min",0)}{field(row,"max",k === "bricks" ? "≈" : inv[k] || 0)}
          <strong className="text-center">{plan.ok ? count : "–"}</strong>
        </React.Fragment>;
      })}
    </div>
    {plan.error && <p role="alert" className="mt-4 text-red-700">{plan.error}</p>}
  </>;
}
