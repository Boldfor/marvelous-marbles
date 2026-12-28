// Match the locally stored, translated triangle array, including earlier imports.
// Neither the model nor the user's filename is part of the published catalog.
export async function recognizeSwirl(part) {
  const mesh=part.mesh;
  if (!part.pending || mesh?.length!==5011830) return part;
  const digest=await crypto.subtle.digest("SHA-256",mesh);
  const hex=Array.from(new Uint8Array(digest),n=>n.toString(16).padStart(2,"0")).join("");
  if (hex!=="d849688074a7a0fbe154139b466c85ed93839c6df08860e7a041fc063f0b9371") return part;
  return {...part, pending:false, shape:"swirl", drop:3, length:10, extra:0};
}

export function swirlRow(part) {
  return {inv:part.id,name:part.name,color:"#9333ea",size:"10×10",shape:"swirl",
    blk:[0,0,10,10],drop:3,len:0,mesh:part.mesh};
}

const dirs=[[1,0],[0,1],[-1,0],[0,-1]];
const move=([x,y],dir,n)=>[x+dirs[dir][0]*n,y+dirs[dir][1]*n];

// Four independent feed ramps and four radial collectors. Never connect
// a specific inlet to a predicted outlet through the bowl.
export function swirlPlan(part, stock, limits, grid, defs, rng) {
  const fail=error=>({error});
  const cap=k=>Math.min(stock[k]??0,limits[k]?.max??Infinity);
  if (!part.mesh) return fail("Swirl wird geladen. Falls das Modell fehlt, bitte die Datei erneut importieren.");
  for (const [k,v] of Object.entries(limits)) {
    if (![v.min??0,v.max??0].every(n=>Number.isSafeInteger(n)&&n>=0) || (v.min??0)>cap(k))
      return fail("Bitte prüfe Mindestmenge, Höchstmenge und Bestand.");
  }
  if (cap(part.id)<1 || cap("terminal")<4 || cap("kugeln")<1)
    return fail("Die Testbahn braucht einen Swirl, vier Start-/Zielstücke und eine Kugel.");
  const center=grid===14?8:grid/2;
  const origin=[center,center], pieces=[], towers=[];
  const used={ [part.id]:1, terminal:4 };
  const keys=["r2","r4","r8","s2","s4","s8"];
  const fits=k=>Number(k[1])+(k[0]==="r"?5:6)<=center;
  const need=k=>limits[k]?.min??0;
  const choose=type=>{
    const candidates=keys.filter(k=>k[0]===type && fits(k) && (used[k]||0)<cap(k));
    const k=candidates.find(k=>(used[k]||0)<need(k)) || candidates[Math.floor(rng()*candidates.length)];
    if (k) used[k]=(used[k]||0)+1;
    return k;
  };
  const add=(k,start,dir,level,label)=>{
    const def=defs[k], end=move(start,dir,def.blk[2]);
    const [ox,oy]=move(start,(dir+3)%4,1);
    const [bx,by]=[Math.min(start[0],end[0])-(dir%2),Math.min(start[1],end[1])-(1-dir%2)];
    pieces.push({k,def,dir,ox,oy,level,bx,by,bw:dir%2?2:def.blk[2],bh:dir%2?def.blk[2]:2,
      len:def.len,drop:def.drop,label,entry:start,exitPt:end,path:[{line:[start,end]}]});
  };
  for (let d=0;d<4;d++) {
    const k=choose("s");
    if (!k) return fail("Für die vier Ausläufe fehlen passende Geraden. Prüfe den Bestand oder wähle eine größere Bahn.");
    const start=move(origin,d,4);
    add(k,start,d,0,"Auslauf "+(d+1));
    add("end",move(start,d,defs[k].len),d,0,"Ziel "+(d+1));
  }
  const def=swirlRow(part);
  pieces.push({k:part.id,def,dir:0,ox:center-5,oy:center-5,bx:center-5,by:center-5,
    bw:10,bh:10,level:3,drop:3,len:0,path:[],label:"Trichter"});
  for (let d=0;d<4;d++) {
    const k=choose("r");
    if (!k) return fail("Für die vier Einläufe fehlen passende Rutschen. Prüfe den Bestand oder wähle eine größere Bahn.");
    const port=move(move(origin,d,5),(d+1)%4,4);
    const start=move(port,d,defs[k].len);
    add(k,start,(d+2)%4,4,"Einlauf "+(d+1));
    for (const [dist,h] of [[0,3],[defs[k].len-2,4]]) {
      if (dist===0 && h===3 && defs[k].len===2) continue;
      const mid=move(port,d,dist+1);
      towers.push({cell:[mid[0]-1,mid[1]-1],h,width:2});
    }
  }
  const bricks=towers.reduce((sum,t)=>sum+t.h,0);
  const counts={...used,bricks,kugeln:1};
  if (Object.keys(limits).some(k=>(counts[k]||0)<need(k) || (counts[k]||0)>cap(k)))
    return fail("Die Swirl-Testbahn verwendet genau einen Swirl, vier Rutschen, vier Geraden und vier Ziele. Prüfe die Mengenvorgaben.");
  return {ok:true,swirl:true,pieces,used,towers,bricks,startLevel:4,bbox:[0,0,center*2,center*2],
    name:part.name+" · Vier Ausläufe",tun:0,stats:{turns:0,slides:4,crossings:0,trackUsed:9}};
}
