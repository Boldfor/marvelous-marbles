import React, { useState } from "react";
import { shapes, printedPart } from "./planning";
import { STLLoader } from "three/addons/loaders/STLLoader.js";
import { single3mf } from "./single3mf";

export async function readMesh(file, def) {
  if (file.size > 20000000) throw Error("Maximal 20 MB auswählen.");
  const bytes = await file.arrayBuffer();
  const mesh = /\.3mf$/i.test(file.name)
    ? new Float32Array(await single3mf(bytes))
    : new STLLoader().parse(bytes).attributes.position.array;
  if (!mesh.length || mesh.length % 9 || mesh.length > 5400000 || !mesh.every(Number.isFinite))
    throw Error("Ungültiges oder zu großes Dreiecksnetz.");
  const min = [Infinity,Infinity,Infinity], max = [-Infinity,-Infinity,-Infinity];
  mesh.forEach((v,i) => {
    min[i%3] = Math.min(min[i%3],v);
    max[i%3] = Math.max(max[i%3],v);
  });
  const dims = max.map((v,i) => v - min[i]);
  const [x,y,w,h] = def.blk;
  if (dims.some(n => n <= 0) || Math.abs(dims[0]-w*16)>2 || Math.abs(dims[1]-h*16)>2 ||
      dims[2] > (1+def.drop+def.extra)*19.2+4)
    throw Error("Maße passen nicht zur gewählten Form oder Höhe (" + dims.map(n => n.toFixed(1)).join(" × ") + " mm).");
  const offset = [x,y,-def.drop];
  return mesh.map((v,i) => offset[i%3] + (v-min[i%3]) / (i%3 === 2 ? 19.2 : 16));
}

const field = "block w-full mt-1 p-2 rounded-lg border";
export default function PrintEditor({ parts, save, remove }) {
  const [shape,setShape] = useState("straight");
  const [error,setError] = useState("");
  const [busy,setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const values = new FormData(form);
    const part = { id:"print_"+crypto.randomUUID(), name:values.get("name").trim(), shape,
      length:Number(values.get("length") || 4), drop:Number(values.get("drop")), extra:Number(values.get("extra")) };
    setBusy(true);
    try {
      const def = printedPart(part);
      const file = values.get("file");
      if (file.name) part.mesh = await readMesh(file,def);
      save(part,Number(values.get("stock")),values.has("required"));
      form.reset();
      setShape("straight");
      setError("");
    } catch (err) { setError(err.message); }
    finally { setBusy(false); }
  }
  return <section className="bg-white rounded-2xl shadow p-5 space-y-3 text-sm">
    <h3 className="font-bold text-base">Eigene Druckteile</h3>
    <p>Wähle die Form des Kugelwegs mit einem Eingang und einem Ausgang. Sie bestimmt die Anschlüsse.
      Mehrere Ausgänge werden noch nicht unterstützt.</p>
    {parts.map(p => <div key={p.id} className="flex items-center justify-between bg-violet-50 rounded-lg p-2">
      <span>{p.name} · {shapes[p.shape]} · {printedPart(p).size} · {p.mesh ? "3D-Datei" : "Standardansicht"}</span>
      <button className="text-red-700" onClick={() => remove(p.id)}>Entfernen</button>
    </div>)}
    <form onSubmit={submit} className="grid gap-3 sm:grid-cols-3">
      <label>Name<input name="name" required maxLength={50} className={field}/></label>
      <label>Kugelweg<select className={field} value={shape} onChange={e=>setShape(e.target.value)}>
        {Object.entries(shapes).map(([k,v])=><option key={k} value={k}>{v}</option>)}
      </select></label>
      <label>Länge in Noppen<input name="length" disabled={shape!=="straight"} type="number" min="2" max="24" defaultValue="4" required className={field}/></label>
      <label>Gefälle in Ebenen<input name="drop" type="number" min="0" max="3" required defaultValue="0" className={field}/></label>
      <label>Freie Ebenen darüber<input name="extra" type="number" min="0" max="6" required defaultValue="0" className={field}/></label>
      <label>Gedruckte Stückzahl<input name="stock" type="number" min="1" defaultValue="1" required className={field}/></label>
      <label className="sm:col-span-3">Optionales 3D-Modell in mm, Z nach oben, Einfahrt in Richtung +X
        <input type="file" name="file" accept=".stl,.3mf" className={field}/></label>
      <p className="sm:col-span-3 text-slate-500">STL oder 3MF mit einem Netz. Die Datei dient der Ansicht und bleibt nur für diese Sitzung geladen. Maße und Vorgaben bleiben lokal gespeichert. Prüfe den Kugelweg am echten Teil.</p>
      <label className="self-center"><input type="checkbox" name="required"/> Pflichtteil</label>
      <button disabled={busy} className="bg-violet-700 text-white rounded-full font-bold p-2">Druckteil hinzufügen</button>
      {error && <p role="alert" className="sm:col-span-3 text-red-700">{error}</p>}
    </form>
  </section>;
}
