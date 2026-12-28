import data from "../pieces.json" with {type:"json"};
import {directions,pitch,rise,floor} from "./units.js";
import {standard} from "./standard.js";

export const speeds=[.2,.35,.5,.65,.8];

// Build fixed and articulated geometry. Sensors only observe crossings, never
// constrain the ball or transfer its velocity between components.
export function trackModel(plan,right=false,auto=true){
  const [left,top,w,h]=plan.bbox;
  const devices=[],groups=[],chunks=[],entries=[],exits=[],gates=[];
  let count=0,height=0,hub;
  for(const [index,original] of plan.pieces.entries()){
    const p=right&&original.fork?{...original,...original.fork}:original;
    const d=p.def,network=d.shape==="network";
    const bottom=network?(p.base||0)*rise:(p.level-p.drop)*rise;
    const [a,b]=directions[p.dir];
    const gate=(pt,dir,z)=>({x:(pt[0]-left)*pitch,y:(pt[1]-top)*pitch,z,dir,index});
    if(p.factory)hub=index;
    if(network) hub=index;
    else {
      const entry=gate(p.entry,p.dir,p.level*rise+floor);
      gates[index]=entry;
      if(p.k==="start"||p.openStart||(p.inlet&&!plan.network.plates)){
        const dist=p.k==="start"||p.openStart?14:0;
        entries.push({...entry,x:entry.x+a*dist,y:entry.y+b*dist,role:"in",dir:(p.dir+2)%4});
      }
      if(p.k==="end") exits.push({...entry,x:entry.x+a*16,y:entry.y+b*16,role:"out"});

    }
    let raw,x,y,dir=p.dir;
    if(d.offset){
      if(!d.mesh?.length) throw Error("Druckmodell fehlt. Bitte erneut importieren.");
      raw=d.mesh;
      dir=(dir-(d.forward||0)+4)%4;
      x=(p.ox-left+a*d.offset[0]-b*d.offset[1])*pitch;
      y=(p.oy-top+b*d.offset[0]+a*d.offset[1])*pitch;
    } else {
      const key=d.shape||p.k;
      const model=standard(key,!!p.tunnel,d,p.shift);
      raw=model.mesh;
      x=(p.entry[0]-left)*pitch+b*model.sockets[0].y;
      y=(p.entry[1]-top)*pitch-a*model.sockets[0].y;
    }
    const [u,v]=directions[dir],chunk=new Float32Array(raw.length);
    for(let i=0;i<raw.length;i+=3){
      chunk[i]=x+u*raw[i]-v*raw[i+1];
      chunk[i+1]=y+v*raw[i]+u*raw[i+1];
      chunk[i+2]=bottom+raw[i+2];
      height=Math.max(height,chunk[i+2]);
    }
    if(p.fork){
      const other=p.fork.def;
      const leftMesh=standard("c2l",false,original.def),rightMesh=standard("c2r",false,other);
      const sides=[leftMesh,rightMesh].map(m=>{
        const sx=(p.entry[0]-left)*pitch+b*m.sockets[0].y,sy=(p.entry[1]-top)*pitch-a*m.sockets[0].y;
        return m.mesh.map((v,i,arr)=>i%3===0?sx+a*v-b*arr[i+1]:i%3===1?sy+b*arr[i-1]+a*v:bottom+v);
      });
      devices.push({kind:"switch",index,right,auto,sides,a,b,x:(p.bx+1-left)*pitch,y:(p.by+1-top)*pitch,
        after:p.goals.map(goal=>plan.pieces.findIndex(q=>q.outlet===goal&&!q.goals))});
    }
    if(p.k==="rocker")devices.push({kind:"rocker",index,mesh:chunk,axis:{x:-b,y:a,z:0},
      pivot:[(p.bx+p.bw/2-left)*pitch,(p.by+p.bh/2-top)*pitch,bottom+rise*.6]});
    groups.push({start:count/3,count:chunk.length/3,color:d.color||data.colors[p.k]||"#64748b",name:d.name});
    chunks.push(chunk);
    count+=chunk.length;
  }
  const mesh=new Float32Array(count);
  let pos=0;
  for(const chunk of chunks){mesh.set(chunk,pos);pos+=chunk.length;}
  for(const d of devices)if(d.kind==="switch")for(const id of d.after)gates[id].fromSwitch=true;
  const routes=entries.map((s,i)=>exits.flatMap((e,j)=>{
    if(!plan.network) return [{goal:j,gates:gates.slice(1)}];
    if(!plan.network.edges.some(edge=>edge.inlet===i+1&&edge.outlet===j+1)) return [];
    const approach=gates.filter((g,k)=>plan.pieces[k].inlet===i+1);
    const last=plan.pieces[approach.at(-1).index];
    const [x,y]=last.exitPt;
    const port={x:(x-left)*pitch,y:(y-top)*pitch,z:(last.level-last.drop)*rise+floor,dir:last.next,index:hub};
    return [{goal:j,gates:[...approach.slice(1),port,
      ...gates.filter((g,k)=>!plan.pieces[k].factory&&(plan.pieces[k].goals?.includes(j+1)||plan.pieces[k].outlet===j+1))]}];
  }));
  const supports=plan.supports?.blocks.map(b=>({
    x:(b.x-left+b.w/2)*pitch,y:(b.y-top+b.h/2)*pitch,z:(b.z+.5)*rise,
    w:b.w*pitch,h:b.h*pitch,d:rise
  }));
  return {mesh,devices,supports,dims:[w*pitch,h*pitch,height],groups,sockets:[...entries,...exits],routes};
}
