import {pitch,rise,floor,profile,groove} from "./units.js";
import data from "../pieces.json" with {type:"json"};

export const samples=Object.fromEntries(["s2","s4","s8","r2","r4","r8","c2r","c2l","c4r","c4l","cr4r","cr4l","w6","wr6","tunnel","x2"].map(k=>{
  const d=data.pieces[k];
  return [k,d ? d.name+" "+d.size+(k.endsWith("l")?" links":k.endsWith("r")?" rechts":""):"Gerade mit Tunneldach"];
}));

// Sweep a U-section along an arc-length parameterized centreline in mm.
// The short curves are centred on the inner corner of a two-stud block.
export function standard(key,tunnel=key==="tunnel",definition,shift=0){
  const piece=definition||data.pieces[key==="tunnel"?"s4":key];
  const size=piece.blk[2]*pitch;
  const drop=piece.drop*rise;
  const curve=key.startsWith("c"), left=key.endsWith("l"), turn=key==="w6"||key==="wr6";
  const height=curve||turn?size:32;
  const mesh=[],sockets=[];
  const point=(x,y,z,dir,role)=>sockets.push({x,y,z,dir,role});
  const quad=(a,b,c,d)=>mesh.push(...a,...b,...c,...a,...c,...d);
  if(key==="x2"){
    const pt=(x,y)=>{
      const r=Math.min(Math.abs(x-16),Math.abs(y-16),groove);
      return [x,y,floor+groove-Math.sqrt(groove**2-r**2)];
    };
    for(let x=0;x<32;x++) for(let y=0;y<32;y++)
      quad(pt(x,y),pt(x+1,y),pt(x+1,y+1),pt(x,y+1));
    point(0,16,floor,2,"in");point(32,16,floor,0,"out");
    point(16,0,floor,3,"out");point(16,32,floor,1,"out");
  } else {
    const angle=curve?Math.PI/2:turn?Math.PI:0;
    const r=turn?size/2-16:size-16;
    const lead=turn?size/2:0;
    const length=angle?lead*2+r*angle:size;
    const frame=t=>{
      const s=t*length, a=Math.min(angle,Math.max(0,(s-lead)/r));
      const x=angle?Math.min(s,lead)+r*Math.sin(a)-Math.max(0,s-lead-r*angle):s;
      const y=16+r*(1-Math.cos(a));
      const dir=left?-1:1;
      const z=key==="rocker"?floor+drop*(1-1.6*t*(1-t)):floor+drop*(1-t*t*(3-2*t));
      return ([side,dz])=>[(key==="rocker"?1+t*(size-2):x)-side*Math.sin(a),(left?height-y:y)+dir*side*Math.cos(a),z+dz];
    };
    function sweep(section,start,end,n){
      let last=section.map(frame(start));
      for(let i=1;i<=n;i++){
        const next=section.map(frame(start+(end-start)*i/n));
        for(let j=0;j<last.length;j++){
          const k=(j+1)%last.length;
          quad(last[j],last[k],next[k],next[j]);
        }
        last=next;
      }
    }
    const section=profile();
    if(piece.inv==="switch"){
      // Outer lip of the tipping cradle stays above the bottom exit.
      section.at(-1)[1]+=rise;section.splice(-1,0,[-13,rise*2-floor]);
    }
    sweep(section,0,1,Math.ceil(length/1.5));
    if(tunnel){
      const roof=[[-16,32],[16,32],[16,13]];
      for(let i=0;i<=24;i++)roof.push([14*Math.cos(i*Math.PI/24),13+14*Math.sin(i*Math.PI/24)]);
      roof.push([-16,13]);
      const center=.5+shift*pitch/length;
      sweep(roof,center-24/length,center+24/length,32);
    }
    point(...frame(0)([0,0]),2,"in");
    point(...frame(1)([0,0]),turn?2:curve?(left?3:1):0,"out");
  }
  return {mesh:new Float32Array(mesh),dims:[size,height,tunnel?38+drop:rise+drop],sockets};
}
