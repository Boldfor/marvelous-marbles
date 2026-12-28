import { recognizeSwirl } from "./swirl.js";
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

// Sample the upper surface along the centre and the two edges of the channel.
function channel(mesh, length, width, swap) {
  const count = 13;
  const heights = new Float64Array(count*3).fill(-Infinity);
  for (let i=0; i<mesh.length; i+=9) {
    const x=i+Number(swap), y=i+Number(!swap);
    const ax=mesh[x], ay=mesh[y], bx=mesh[x+3]-ax, by=mesh[y+3]-ay;
    const cx=mesh[x+6]-ax, cy=mesh[y+6]-ay, det=bx*cy-cx*by;
    if (Math.abs(det)<1e-8) continue;
    for (let n=0; n<count; n++) {
      const dx=1+(length-2)*n/(count-1)-ax;
      for (let k=0;k<3;k++) {
        const dy=width/2+(k-1)*12-ay;
        const u=(dx*cy-dy*cx)/det, v=(dy*bx-dx*by)/det;
        if (u>=-1e-6 && v>=-1e-6 && u+v<=1.000001)
          heights[n*3+k]=Math.max(heights[n*3+k],mesh[i+2]*(1-u-v)+mesh[i+5]*u+mesh[i+8]*v);
      }
    }
  }
  if (!heights.every(Number.isFinite)) return null;
  const start=heights[1], end=heights.at(-2);
  const drop=Math.round(Math.abs(start-end)/19.2);
  if (drop>3 || Math.abs(Math.abs(start-end)-19.2*drop)>2.5) return null;
  for (let n=0;n<count;n++) {
    const z=heights[n*3+1];
    if (Math.min(heights[n*3],heights[n*3+2]) < z+1.5 ||
        Math.abs(z-start-(end-start)*n/(count-1))>2) return null;
  }
  return {drop,reverse:end>start};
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
  for (const swap of [false,true]) {
    const [l,w,h]=swap ? [dims[1],dims[0],dims[2]] : dims;
    const length=Math.round(l/16);
    if (length<2 || length>24 || Math.abs(l-length*16)>2 || Math.abs(w-32)>2) continue;
    const result=channel(mesh,l,w,swap);
    if (!result) continue;
    const {drop,reverse}=result;
    const extra=Math.max(0,Math.ceil((h-4)/19.2)-1-drop);
    if (extra>6) continue;
    for (let i=0;i<mesh.length;i+=3) {
      const x=swap ? mesh[i+1] : mesh[i], y=swap ? w-mesh[i] : mesh[i+1];
      mesh[i]=(reverse ? l-x : x)/16;
      mesh[i+1]=(reverse ? w-y : y)/16;
      mesh[i+2]=mesh[i+2]/19.2-drop;
    }
    return {...part, pending:false, shape:"straight", length, drop, extra};
  }
  return recognizeSwirl(part);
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
