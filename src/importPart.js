import { classify } from "./geometry.js";
import { STLLoader } from "three/addons/loaders/STLLoader.js";
import { single3mf } from "./single3mf.js";

const maxBytes = 20_000_000;
const tooLarge = "Die Datei darf höchstens 20 MB groß sein.";

export async function downloadPart(link) {
  let url;
  try { url = new URL(link.trim()); } catch {}
  if (url?.protocol !== "https:" || url.username || url.password)
    throw Error("Bitte einen direkten HTTPS-Link zur Datei einfügen.");
  const response = await fetch(url, { credentials: "omit", referrerPolicy: "no-referrer",
    signal: AbortSignal.timeout(30000) });
  if (!response.ok || !response.body || response.headers.get("content-type")?.includes("text/html"))
    throw Error("Kein direkter Download. Bitte die Datei lokal auswählen.");
  const reader = response.body.getReader(), chunks = [];
  let size = 0;
  while (true) {
    const {value,done} = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > maxBytes) { await reader.cancel(); throw Error(tooLarge); }
    chunks.push(value);
  }
  const name = response.headers.get("content-disposition")?.match(/filename="?([^";]+)/i)?.[1]
    || decodeURIComponent(url.pathname.split("/").pop()) || "Druckteil";
  return new File(chunks,name);
}

export async function importPart(file) {
  if (file.size>maxBytes) throw Error(tooLarge);
  const bytes=await file.arrayBuffer();
  const archive=new Uint8Array(bytes,0,Math.min(1,bytes.byteLength))[0]===80 &&
    new Uint8Array(bytes)[1]===75;
  let mesh;
  if (archive) mesh=new Float32Array(await single3mf(bytes));
  else {
    if (bytes.byteLength<84) throw Error("Keine vollständige STL- oder 3MF-Datei.");
    mesh=new STLLoader().parse(bytes).attributes.position.array;
  }
  if (!mesh.length || mesh.length%9 || mesh.length>5400000 || !mesh.every(Number.isFinite))
    throw Error("Ungültiges oder zu großes Dreiecksnetz.");
  const min=[Infinity,Infinity,Infinity], max=[-Infinity,-Infinity,-Infinity];
  mesh.forEach((v,i)=>{ min[i%3]=Math.min(min[i%3],v); max[i%3]=Math.max(max[i%3],v); });
  const dims=max.map((v,i)=>v-min[i]);
  if (dims.some(n=>n<=0)) throw Error("Das Modell hat kein Volumen.");
  mesh.forEach((v,i)=>{ mesh[i]=v-min[i%3]; });
  const part={ id:"print_"+crypto.randomUUID(), name:file.name.replace(/\.(stl|3mf)$/i,"").trim() || "Druckteil",
    dims, mesh, pending:true, shape:null, drop:null, length:null, extra:null };
  return classify(part);
}

export function restorePart(p,mesh) {
  if (p.analysis===2) return {...p,mesh};
  // Legacy inline tracks were already converted into stud coordinates.
  if (!p.pending && p.shape==="straight") return {...p,mesh};
  return classify({...p,mesh});
}

// Keep large meshes separate from the small settings and history records.
export function meshStore(id, value) {
  return new Promise((resolve,reject)=>{
    const req=indexedDB.open("marbles-prints",1);
    req.onupgradeneeded=()=>req.result.createObjectStore("meshes");
    req.onerror=()=>reject(req.error);
    req.onsuccess=()=>{
      const db=req.result;
      const tx=db.transaction("meshes",value===undefined?"readonly":"readwrite");
      const store=tx.objectStore("meshes");
      const op=value===undefined ? store.get(id) : value===null ? store.delete(id) : store.put(value,id);
      tx.oncomplete=()=>{ db.close(); resolve(op.result); };
      tx.onabort=()=>{ db.close(); reject(tx.error); };
    };
  });
}
