import {brickStock,fitSupports} from "./supports.js";
import {multilevel} from "./multilevel.js";
const dirs=[[1,0],[0,1],[-1,0],[0,-1]];
const move=([x,y],dir,n)=>[x+dirs[dir][0]*n,y+dirs[dir][1]*n];

export function networkRow(part) {
  const {w,h}=part.graph;
  return {inv:part.id,name:part.name,color:"#9333ea",size:w+"×"+h,shape:"network",
    blk:[0,0,w,h],drop:part.drop,len:0,mesh:part.mesh,
    offset:[(w-part.dims[0]/16)/2,(h-part.dims[1]/16)/2]};
}

// A connector rectangle occupies the swept width of two studs. Short turns
// have both ends on adjacent faces of their two by two footprint.
function element(k,def,start,dir,level,label) {
  const len=def.blk[2], turn=def.exit?.[2]||0;
  const mid=move(start,dir,len/2), next=(dir+turn)%4;
  const end=move(mid,next,len/2);
  const [ox,oy]=move(start,(dir+3)%4,1);
  const bw=dir%2?2:len,bh=dir%2?len:2;
  const path=turn ? [{arc:{c:move(start,next,1),r:1,a0:dir*90+(turn===1?-90:90),a1:dir*90}}] : [{line:[start,end]}];
  return {k,def,dir,ox,oy,level,bx:mid[0]-bw/2,by:mid[1]-bh/2,bw,bh,
    len:def.len,drop:def.drop,label,entry:start,exitPt:end,path,next};
}

export function networkPlan(part, stock, limits, grid, defs, rng, options, style) {
  const fail=error=>({error});
  const cap=k=>Math.min(stock[k]??0,limits[k]?.max??Infinity);
  const need=k=>limits[k]?.min??0;
  const {w,h,ports,routes}=part.graph;
  const inputs=ports.filter(p=>p.role==="in"), outputs=ports.filter(p=>p.role==="out");
  if (!part.mesh || part.pending) return fail("Druckteil noch nicht verfügbar. Bitte den Import prüfen.");
  for(const [k,v] of Object.entries(limits)) {
    if (![v.min??0,v.max??0].every(n=>Number.isSafeInteger(n)&&n>=0) || need(k)>cap(k))
      return fail("Bitte prüfe Mindestmenge, Höchstmenge und Bestand.");
  }
  if(cap(part.id)<1||cap("terminal")<outputs.length||cap("kugeln")<1)
    return fail("Für dieses Teil werden "+outputs.length+" Ziele und eine Kugel benötigt.");
  const width=Math.max(grid,w+8),height=Math.max(grid,h+8);
  const left=Math.floor((width-w)/2),top=Math.floor((height-h)/2);
  const def=networkRow(part);
  const startLevel=Math.max(...inputs.map(p=>p.level))+1;
  const hub={k:part.id,def,dir:0,ox:left,oy:top,bx:left,by:top,
    bw:w,bh:h,level:startLevel-1,drop:part.drop,len:0,path:[],label:"Druckteil"};
  const port=p=>[left+p.xy[0],top+p.xy[1]];
  const edges=routes.filter(r=>ports[r.from].role==="in"&&ports[r.to].role==="out")
    .map(r=>({...r,inlet:inputs.findIndex(p=>p.id===r.from)+1,outlet:outputs.findIndex(p=>p.id===r.to)+1}));
  const formats=brickStock(options?.counts);
  if(options?.multi) return multilevel({formats,wr6Stock:stock.wr6,part,inputs,outputs,edges,hub,cap,need,limits,defs,rng,style,grid,plates:options.plates});
  for(let attempt=0;attempt<160;attempt++){
    const pieces=[],towers=[],used={[part.id]:1},occupied=new Set();
    function place(piece,first=false) {
      const {bx,by,bw,bh}=piece;
      const key=piece.def.inv||"terminal";
      if((used[key]||0)>=cap(key)||bx<0||by<0||bx+bw>width||by+bh>height) return false;
      const cells=[];
      for(let x=bx;x<bx+bw;x++) for(let y=by;y<by+bh;y++) {
        const id=x+","+y;
        if(occupied.has(id)||(!first&&x>=left&&x<left+w&&y>=top&&y<top+h)) return false;
        cells.push(id);
      }
      cells.forEach(id=>occupied.add(id));
      used[key]=(used[key]||0)+1;
      pieces.push(piece);
      return true;
    }
    function choose(keys,make,first) {
      const order=keys.map(k=>({k,score:rng()+((used[defs[k].inv]||0)<need(defs[k].inv)?2:0)}))
        .sort((a,b)=>b.score-a.score);
      for(const {k} of order){
        const piece=make(k,defs[k]);
        if(place(piece,first)) return piece;
      }
    }
    let ok=true;
    for(const [i,p] of outputs.entries()){
      let start=port(p),dir=p.dir,level=p.level;
      const count=Math.max(1,level)+(attempt>100?0:Math.floor(rng()*(grid<20?2:4)));
      for(let j=0;j<count;j++){
        const keys=level?["r2","r4","r8"]:["s2","s4","s8"];
        if(j>0&&!level) keys.push("c2l","c2r");
        const q=choose(keys,(k,d)=>element(k,d,start,dir,level,"Auslauf "+(i+1)),j===0);
        if(!q){ok=false;break;}
        q.outlet=i+1;
        if(level) towers.push({cell:move(start,dir,1).map(x=>x-1),h:level,width:2});
        start=q.exitPt;dir=q.next;level-=q.drop;
      }
      if(!ok||level||!place(element("end",defs.end,start,dir,0,"Ziel "+(i+1)))){ok=false;break;}
      pieces.at(-1).outlet=i+1;
    }
    if(!ok) continue;
    pieces.push(hub);
    for(const [i,p] of inputs.entries()){
      const end=port(p);
      const q=choose(["r2","r4","r8"],(k,d)=>element(k,d,move(end,p.dir,d.len),(p.dir+2)%4,p.level+1,"Einlauf "+(i+1)),true);
      if(!q){ok=false;break;}
      q.inlet=i+1;
      for(const dist of (q.len===2?[1]:[1,q.len-1])) {
        const mid=move(end,p.dir,dist);
        if(p.level || dist===q.len-1) towers.push({cell:mid.map(x=>x-1),h:p.level+(dist===q.len-1?1:0),width:2});
      }
    }
    if(!ok) continue;
    let tun=0;
    for(const p of pieces) if(p.def.tun && tun<need("tunnel")) { p.tunnel=true; tun++; }
    const bricks=towers.reduce((sum,t)=>sum+t.h,0);
    const counts={...used,bricks,kugeln:1,tunnel:tun};
    if(Object.keys(limits).filter(k=>!formats||k!=="bricks").some(k=>(counts[k]||0)<need(k) || (counts[k]||0)>cap(k))) continue;
    const plan={ok:true,network:{inputs:inputs.length,outputs:outputs.length,edges},pieces,used,towers,bricks,
      startLevel,bbox:[0,0,width,height],name:part.name+" · "+outputs.length+" Ziele",tun,
      stats:{turns:used.c2||0,slides:pieces.filter(q=>q!==hub&&q.drop).length,crossings:0,trackUsed:pieces.length-outputs.length}};
    if(!formats||fitSupports(plan,formats,need("bricks"),cap("bricks")))return plan;
  }
  return fail("Keine passende Verzweigung gefunden. Prüfe Rutschen, Geraden, Ziele und Pflichtteile oder wähle eine größere Bahn.");
}
