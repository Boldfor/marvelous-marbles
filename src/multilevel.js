import {fitSupports} from "./supports.js";
// Grow every arm outwards from the detected ports. For an inlet, reverse
// both the order and the direction of the pieces before exposing the plan.
const dirs=[[1,0],[0,1],[-1,0],[0,-1]];
const move=([x,y],d,n)=>[x+dirs[d][0]*n,y+dirs[d][1]*n];
const rev=d=>(d+2)%4;

function segment(k,d,pos,dir,z,arm){
  const n=d.blk[2],turn=d.exit?.[2]||0;
  const next=(dir+turn)%4;
  const end=turn?move(move(pos,dir,n-1),next,n-1):move(pos,dir,n);
  const mid=turn?move(move(pos,dir,n/2),next,n/2-1):move(pos,dir,n/2);
  const bw=turn||dir%2===0?n:2,bh=turn||dir%2?n:2;
  const {inlet,outlet}=arm;
  const entry=inlet?end:pos,exitPt=inlet?pos:end;
  const forward=inlet?rev(next):dir,after=inlet?rev(dir):next;
  const right=after===(forward+1)%4;
  const a0=forward*90+(right?-90:90);
  const path=turn?[{arc:{c:move(entry,after,n-1),r:n-1,a0,a1:forward*90}}]:[{line:[entry,exitPt]}];
  const [ox,oy]=move(entry,(forward+3)%4,1);
  const code=inlet&&turn?k.slice(0,-1)+(right?"r":"l"):k;
  return {k:code,dir:forward,next:after,entry,exitPt,path,ox,oy,bx:mid[0]-bw/2,by:mid[1]-bh/2,bw,bh,
    level:z+(inlet?d.drop:0),drop:d.drop,len:d.len,inlet,outlet,
    label:inlet?"Einlauf "+inlet:"Auslauf "+outlet};
}

export function multilevel({formats,part,inputs,outputs,edges,hub,cap,need,limits,defs,rng,style,grid,plates}){
  const fail=error=>({error});
  // Keep the original search budget for seeded layouts. Apply manual
  // quantity limits to the packed bricks, not the number of bearing pads.
  const padBudget=formats?Object.values(formats).reduce((a,b)=>a+b,0):cap("bricks");
  const terminals=inputs.length+outputs.length;
  if(cap("terminal")<terminals) return fail("Mehrstöckig braucht "+terminals+" Start- und Zielstücke. Bitte Bestand und Höchstmenge prüfen.");
  if(!plates)return fail("Mehrstöckig braucht mindestens eine große Grundplatte (20 × 28 Noppen).");
  const count=Math.min(plates,grid<20?1:grid<30?2:3);
  const width=count*20,height=28;
  if(hub.bw+8>width||hub.bh+8>height)return fail("Für das Druckteil fehlen freie Ränder. Bitte eine größere Bahn wählen.");
  const lift=count===3?2:1;
  const left=width/2-Math.floor(hub.bw/2),top=height/2-Math.floor(hub.bh/2);
  Object.assign(hub,{ox:left,oy:top,bx:left,by:top,base:lift,level:hub.level+lift});
  const feet=baseSupports(hub);
  if(feet.length<1)return fail("Keine tragende 2×2-Fläche an der Unterseite erkannt. Bitte den einfachen Aufbau verwenden.");
  const arms=[...outputs.map((p,i)=>({p,outlet:i+1})),...inputs.map((p,i)=>({p,inlet:i+1}))];
  const fast=style==="rasant",curvy=style==="kurvenreich";
  const flat=["s2","s4","s8","c2l","c2r","c4l","c4r","x2"];
  const slopes=["r2","r4","r8","cr4l","cr4r"];
  let best,score=-1;
  for(let trial=0;trial<48||(!best&&trial<110);trial++){
    const used={[part.id]:1},occupied=new Array(width*height),towers=[];
    let bricks=0,ok=true;
    function tower(cell,h){
      if(h>0){towers.push({cell,h,width:2});bricks+=h;}
    }
    for(const cell of feet) tower(cell,lift);
    function place(q,first){
      const {bx,by,bw,bh,level,drop,entry,exitPt,dir,next}=q;
      const d=q.def=defs[q.k],id=d.inv||"terminal";
      if(bx<0||by<0||bx+bw>width||by+bh>height||level<drop||(used[id]||0)>=cap(id))return;
      const cells=[],under=new Set();
      for(let x=bx;x<bx+bw;x++)for(let y=by;y<by+bh;y++){
        if(!first&&x>=left&&x<left+hub.bw&&y>=top&&y<top+hub.bh)return;
        const i=y*width+x,prev=occupied[i];
        if(prev){
          // A long straight spans a lower lane. Keep both bearing ends free.
          const offset=dir%2?y-by:x-bx;
          if(q.k!=="s8"||offset<2||offset>=6||level-prev.level<3||prev.crossing||
            prev.dir%2===dir%2||prev.next!==prev.dir||prev.k==="end"||prev.k==="start")return;
          under.add(prev);
        }
        cells.push([i,prev]);
      }
      const before=towers.length,old=bricks;
      const support=(point,h)=>tower(point.map(v=>v-1),h);
      support(move(entry,dir,1),level);
      if(d.blk[2]>=8||dir!==next&&d.blk[2]>=4)support(move(exitPt,rev(next),1),level-drop);
      if(bricks>padBudget){bricks=old;towers.length=before;return;}
      q.crossing=under.size;
      for(const [i] of cells)occupied[i]=q;
      used[id]=(used[id]||0)+1;
      return ()=>{
        for(const [i,prev] of cells)occupied[i]=prev;
        if(--used[id]===0)delete used[id];
        towers.length=before;bricks=old;
      };
    }
    const paths=arms.map(arm=>({...arm,path:[],pos:[left+arm.p.xy[0],top+arm.p.xy[1]],dir:arm.p.dir,z:arm.p.level+lift}));
    // Reserve all connectors before a neighbouring branch can close a port.
    for(const a of paths){
      for(const k of (rng()<.5?["s4","s2"]:["s2","s4"])){
        const q=segment(k,defs[k],a.pos,a.dir,a.z,a);
        if(!place(q,true))continue;
        a.path.push(q);a.pos=a.inlet?q.entry:q.exitPt;break;
      }
      if(!a.path.length){ok=false;break;}
    }
    if(!ok)continue;
    const target=Math.max(4,count*5-Math.floor(trial/10));
    for(const a of paths){
      const length=Math.max(4,target-(a.inlet?3:0));
      const drops=a.inlet?Math.min(length-2,count+(fast?2:0)):a.z;
      if(drops>length-1){ok=false;break;}
      const descents=new Set();
      for(let j=0;j<drops;j++)descents.add(a.inlet?
        length-1-Math.round(j*(length-2)/(drops-.7)):1+Math.floor((j+.40)*(length-1)/drops));
      let budget=180;
      function grow(pos,dir,z,i){
        if(--budget<0)return false;
        const keys=i===length?[a.inlet?"start":"end"]:descents.has(i)?slopes:flat;
        const order=[];
        for(const k of keys){
          const d=defs[k],id=d.inv||"terminal";
          if((used[id]||0)>=cap(id))continue;
          const q=segment(k,d,pos,dir,z,a);
          const turn=k.startsWith("c");
          const weight=(turn?(curvy ? .21 : fast ? -.12 : .12):0)+(k==="s8"&&a.inlet ? .24 : 0)
            +(k==="x2" ? .06 : 0)+(d.blk[2]===4&&turn?-.17:0);
          order.push({q,s:rng()+weight+((used[id]||0)<need(id)?3:0)});
        }
        order.sort((x,y)=>y.s-x.s);
        for(const {q} of order){
          const undo=place(q,false);
          if(!undo)continue;
          a.path.push(q);
          if(i===length||grow(a.inlet?q.entry:q.exitPt,a.inlet?rev(q.dir):q.next,z+(a.inlet?q.drop:-q.drop),i+1))return true;
          a.path.pop();undo();
          if(budget<0)break;
        }
        return false;
      }
      if(!grow(a.pos,a.dir,a.z,1)){ok=false;break;}
    }
    if(!ok)continue;
    const pieces=[...paths.filter(a=>a.outlet).flatMap(a=>a.path),hub,
      ...paths.filter(a=>a.inlet).flatMap(a=>a.path.reverse())];
    const crossings=pieces.reduce((n,q)=>n+(q.crossing||0),0);
    const turns=(used.c2||0)+(used.c4||0)+(used.cr4||0);
    const roofs=pieces.filter(q=>q.def.tun);
    const tun=Math.min(cap("tunnel"),roofs.length,Math.max(need("tunnel"),Math.floor(pieces.length/6)));
    const counts={...used,bricks,tunnel:tun,kugeln:1};
    if(Object.keys(limits).filter(k=>!formats||k!=="bricks").some(k=>(counts[k]||0)<need(k)||(counts[k]||0)>cap(k)))continue;
    const value=pieces.length+Math.min(crossings,6)*3+turns*(curvy ? .3 : .06)+bricks/200;
    if(value<=score)continue;
    for(let i=0;i<tun;i++)roofs[Math.floor(i*roofs.length/tun)].tunnel=true;
    const candidate={ok:true,network:{feet:feet.length,inputs:inputs.length,outputs:outputs.length,edges,plates:count},pieces,used,towers,bricks,
      startLevel:Math.max(...pieces.map(q=>q.level)),bbox:[0,0,width,height],name:part.name+" · Mehrstöckig",tun,
      stats:{turns,slides:pieces.filter(q=>q!==hub&&q.drop).length,crossings,trackUsed:pieces.length-terminals}};
    if(!need("bricks"))redistribute(candidate);
    if(formats&&!fitSupports(candidate,formats,need("bricks"),cap("bricks")))continue;
    score=value;
    best=candidate;
  }
  return best||fail("Kein mehrstöckiger Plan passt. Prüfe Stützen, Pflichtmengen und Grundplatten oder wähle eine andere Größe.");
}

// On long straight run-outs, move a late slide forward within its own
// footprint. Only lower the intermediate lanes, so bridges keep clearance.
function redistribute(plan){
  const pieces=plan.pieces;
  for(let i=0;i<pieces.length;i++){
    const first=pieces[i];
    if(!first.outlet||first.k!=="s8"||first.level===0)continue;
    let j=i+1;
    while(["s2","s4","s8"].includes(pieces[j]?.k))j++;
    const last=pieces[j];
    if(last?.k!=="r4"||j-i<3)continue;
    const run=pieces.slice(i,j+1);
    const bearing=q=>move(q.entry,q.dir,1).map(v=>v-1);
    const cells=run.flatMap(q=>q.k==="s8"?[bearing(q),move(q.exitPt,rev(q.dir),1).map(v=>v-1)]:[bearing(q)]);
    plan.towers=plan.towers.filter(t=>!cells.some(([x,y])=>t.cell[0]===x&&t.cell[1]===y));
    let pos=first.entry,z=first.level;
    const order=[last,...run.slice(1,-1),first];
    for(const [offset,old] of order.entries()){
      const q=segment(old.k,old.def,pos,first.dir,z,first);
      q.def=old.def;q.tunnel=old.tunnel;
      if(z){
        plan.towers.push({cell:bearing(q),h:z,width:2});
        if(q.k==="s8")plan.towers.push({cell:move(q.exitPt,rev(q.dir),1).map(v=>v-1),h:z,width:2});
      }
      pieces[i+offset]=q;
      pos=q.exitPt;z-=q.drop;
    }
    i=j;
  }
  plan.bricks=plan.towers.reduce((sum,t)=>sum+t.h,0);
}

// Prefer separated 2×2 areas with bottom vertices in all four studs.
// These are bearing suggestions, not a reconstruction of stud sockets.
function baseSupports(hub){
  const {mesh,offset}=hub.def;
  const {bw:w,bh:h}=hub;
  const contacts=new Set();
  for(let i=0;i<mesh.length;i+=3){
    if(mesh[i+2]>1)continue;
    const x=Math.floor(mesh[i]/16+offset[0]),y=Math.floor(mesh[i+1]/16+offset[1]);
    if(x>=0&&x<w&&y>=0&&y<h)contacts.add(y*w+x);
  }
  const options=[];
  for(let y=1;y<=h-3;y++)for(let x=1;x<=w-3;x++){
    if([0,1,w,w+1].every(d=>contacts.has(y*w+x+d)))options.push([x,y]);
  }
  const chosen=[];
  while(chosen.length<4&&options.length){
    const distance=([x,y])=>Math.min(...(chosen.length?chosen:[[w/2-1,h/2-1]]).map(([a,b])=>(x-a)**2+(y-b)**2));
    options.sort((a,b)=>distance(b)-distance(a));
    const cell=options.shift();
    if(chosen.every(([x,y])=>Math.abs(x-cell[0])>=2||Math.abs(y-cell[1])>=2))chosen.push(cell);
  }
  return chosen.map(([x,y])=>[hub.bx+x,hub.by+y]);
}
