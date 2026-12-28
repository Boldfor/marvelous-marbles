// Vertical intersections at 2 mm spacing, including surfaces below bridges.
export function raster(mesh, w, h, dims) {
  const nx=w*8, ny=h*8, grid=Array.from({length:nx*ny},()=>[]);
  const ox=(w*16-dims[0])/2, oy=(h*16-dims[1])/2;
  let budget=25000000;
  for(let i=0;i<mesh.length;i+=9) {
    const x=mesh[i]+ox,y=mesh[i+1]+oy,z=mesh[i+2];
    const a=mesh[i+3]-mesh[i], b=mesh[i+4]-mesh[i+1];
    const c=mesh[i+6]-mesh[i], d=mesh[i+7]-mesh[i+1], det=a*d-b*c;
    if(Math.abs(det)<1e-8) continue;
    const x0=Math.max(0,Math.ceil((x+Math.min(0,a,c)-1)/2)), x1=Math.min(nx-1,(x+Math.max(0,a,c)-1)/2);
    const y0=Math.max(0,Math.ceil((y+Math.min(0,b,d)-1)/2)), y1=Math.min(ny-1,(y+Math.max(0,b,d)-1)/2);
    budget-=Math.max(0,Math.floor(y1)-y0+1)*Math.max(0,Math.floor(x1)-x0+1);
    if(budget<0) throw Error("Zu viele überlagerte Dreiecke für die lokale Auswertung.");
    for(let j=y0;j<=y1;j++) for(let k=x0;k<=x1;k++){
      const dx=k*2+1-x,dy=j*2+1-y,u=(dx*d-dy*c)/det,v=(dy*a-dx*b)/det;
      if(u>=-1e-6&&v>=-1e-6&&u+v<=1.000001)
        grid[j*nx+k].push(z+u*(mesh[i+5]-z)+v*(mesh[i+8]-z));
    }
  }
  for(const a of grid) {
    a.sort((x,y)=>x-y);
    let count=0;
    for(const z of a) if(!count || z-a[count-1]>.01) a[count++]=z;
    a.length=count;
    if(count>100) throw Error("Zu viele Schichten im Modell.");
  }
  return (x,y)=>x>=0&&y>=0&&x<w*16&&y<h*16 ? grid[Math.floor(y/2)*nx+Math.floor(x/2)] : [];
}

const vectors=[[1,0],[0,1],[-1,0],[0,-1]];
const shift=([x,y],dir,d)=>[x+vectors[dir][0]*d,y+vectors[dir][1]*d];
const layer=19.2;
const radius=11.5;

// Find recessed as well as flush sockets. Require a channel on two
// cross-sections and a clear approach from outside at the same height.
function sockets(at,w,h) {
  const found=[];
  for(let dir=0;dir<4;dir++) {
    const span=dir%2?w:h, depth=dir%2?h:w;
    for(let i=1;i<span;i++) for(let j=0;j<depth/2;j++) {
      const xy=[[w-j,i],[i,h-j],[j,i],[i,j]][dir];
      const sample=(d,s=0)=>at(...shift(shift(xy.map(v=>16*v),dir,-d),(dir+1)%4,s));
      const section=sample(3);
      for(let k=section.length-1;k>=0;k--) {
        const z=section[k], level=Math.max(0,Math.round((z-6)/layer));
        if (section[k+1]-z<2*radius || Math.abs(z-6-level*layer)>7) continue;
        if(![3,7].every(d=>{
          const floor=sample(d).find(v=>Math.abs(v-z)<4);
          return floor!==undefined && [-12,12].every(s=>sample(d,s).some(v=>v>floor+1.6 && v<floor+20));
        })) continue;
        let clear=true;
        for(let d=-1;d>=-16*j;d-=2) for(const side of [-11,0,11])
          if(sample(d,side).some(v=>v>z-4 && v<z+21)) clear=false;
        if(clear && !found.some(p=>p.dir===dir&&p.level===level&&p.xy[dir%2?0:1]===i))
          found.push({xy,dir,level,z});
      }
    }
  }
  return found;
}

// A virtual sphere can stand at the top of a merged interval of forbidden
// centre heights. Keep multiple floors per pixel for covered passages.
function surfaces(at,w,h) {
  const cols=w*8, rows=h*8, disk=[];
  for(let x=-5;x<=5;x++) for(let y=-5;y<=5;y++){
    const r=radius**2-4*(x*x+y*y);
    if(r>0) disk.push([2*x,2*y,Math.sqrt(r)]);
  }
  return Array.from({length:cols*rows},(_,i)=>{
    const x=(i%cols)*2+1,y=Math.floor(i/cols)*2+1;
    const floors=at(x,y);
    if(!floors.length) return [];
    const intervals=[];
    for(const [a,b,r] of disk) {
      const hits=at(x+a,y+b);
      for(let j=0;j<hits.length;j++)
        intervals.push([hits[j]-r,hits[j]+r]);
    }
    intervals.sort((a,b)=>a[0]-b[0]);
    const candidates=[];
    let top=-Infinity;
    for(const [low,high] of intervals){
      if(low>top+0.3 && top>=radius && floors.some(z=>z<=top-radius+0.1 && z>=top-34))
        candidates.push({x,y,i,top,ceiling:low});
      top=Math.max(top,high);
    }
    candidates.push({x,y,i,top,ceiling:Infinity});
    return candidates;
  });
}

// Graph search for supported downhill motion. The small upward tolerance
// accommodates sampling ripple, not arbitrary climbs over ridges.
function trace(grid,cols,source,targets) {
  function near(p){
    const [x,y]=shift(p.xy.map(n=>n*16),p.dir,-3);
    const set=[];
    for(const a of [-1,1]) for(const b of [-1,1]){
      const cell=grid[Math.floor((y+b)/2)*cols+Math.floor((x+a)/2)];
      for(const q of cell||[]) if(Math.abs(q.top-p.z-radius)<5) set.push(q);
    }
    return set;
  }
  const queue=near(source), prev=new Map(queue.map(q=>[q,null]));
  const floor=new Map(queue.map(q=>[q,q.top]));
  for(let j=0;j<queue.length;j++){
    const q=queue[j];
    for(const offset of [1,-1,cols,-cols,cols+1,cols-1,1-cols,-1-cols]){
      for(const n of grid[q.i+offset]||[]){
        if(prev.has(n)||Math.abs(q.x-n.x)>2||n.top>q.top+1.15 ||
           n.top>floor.get(q)+3.5 || n.top>source.z+radius+3.2 || q.top>n.ceiling+1 || q.top-n.top>2*radius) continue;
        floor.set(n,Math.min(floor.get(q),n.top));
        prev.set(n,q);
        queue.push(n);
      }
    }
  }
  return targets.flatMap(target=>{
    let q=near(target).find(n=>prev.has(n));
    if(!q) return [];
    const path=[];
    while(q){ path.push([q.x/16,q.y/16,Math.round(q.top*10)/10]); q=prev.get(q); }
    return [{from:source.id,to:target.id,path:path.reverse()}];
  });
}

export function inspect(mesh,dims) {
  const [w,h]=dims.map(v=>Math.round(v/16));
  if(w<2||h<2||w>24||h>24||Math.abs(w*16-dims[0])>2||Math.abs(h*16-dims[1])>2) return null;
  const at=raster(mesh,w,h,dims);
  const ports=sockets(at,w,h).map((p,id)=>({...p,id}));
  if(ports.length<2 || ports.length>32) return {w,h,ports:[],routes:[]};
  const grid=surfaces(at,w,h);
  const routes=ports.flatMap(p=>trace(grid,w*8,p,ports.filter(t=>t!==p && t.level<=p.level)));
  const used=new Set(routes.flatMap(r=>[r.from,r.to]));
  if(!used.size) return {w,h,ports:[],routes:[]};
  const connected=ports.filter(p=>used.has(p.id));
  const indices=new Map(connected.map((p,id)=>[p.id,id]));
  return {w,h,ports:connected.map((p,id)=>({...p,id})),
    routes:routes.map(r=>({...r,from:indices.get(r.from),to:indices.get(r.to)}))};
}

// Assign roles only to connected openings. On a level junction the selected
// approach is reversible and can be changed by the user.
export function classify(part, graph=inspect(part.mesh,part.dims)) {
  const base={...part,analysis:2,shape:"network",pending:true,graph};
  if(!graph) return base;
  const {ports,routes}=graph;
  const falling=routes.filter(r=>ports[r.from].level>ports[r.to].level);
  const preferred=ports.filter(p=>routes.some(r=>r.from===p.id))
    .sort((a,b)=>((a.dir+2)%4)-((b.dir+2)%4))[0];
  const paths=falling.length ? falling : routes.filter(r=>r.from===preferred?.id);
  const chosen=ports.map(p=>({...p,role:paths.some(r=>r.from===p.id)?"in":
    paths.some(r=>r.to===p.id)?"out":"off"}));
  return assign(base,chosen,false);
}

export function assign(part,ports,manual=true) {
  const inputs=ports.filter(p=>p.role==="in"), outputs=ports.filter(p=>p.role==="out");
  const routes=part.graph.routes.filter(r=>ports[r.from]?.role==="in" && ports[r.to]?.role==="out");
  const pending=!inputs.length||!outputs.length||inputs.some(p=>!routes.some(r=>r.from===p.id))
    ||outputs.some(p=>!routes.some(r=>r.to===p.id));
  const drop=pending?0:Math.max(...inputs.map(p=>p.level))-Math.min(...outputs.map(p=>p.level));
  const graph={...part.graph,ports};
  const base={...part,channel:undefined,manual,graph,drop,pending,shape:"network",length:graph.w,extra:0};
  if(pending||inputs.length!==1||outputs.length!==1||outputs[0].level!==0) return base;
  const [a]=inputs,[b]=outputs;
  const edge=p=>p.xy[p.dir%2] === [graph.w,graph.h,0,0][p.dir];
  if(!edge(a)||!edge(b)) return base;
  // Canonical two-port coordinates for the ordinary seeded path generator.
  const forward=(a.dir+2)%4;
  const local=([x,y])=>{
    const dx=x-a.xy[0],dy=y-a.xy[1];
    return [dx*vectors[forward][0]+dy*vectors[forward][1],
      1-dx*vectors[forward][1]+dy*vectors[forward][0]];
  };
  const corners=[[0,0],[graph.w,graph.h]].map(local);
  const blk=[0,1].map(i=>Math.min(...corners.map(p=>p[i])));
  blk.push(...(forward%2?[graph.h,graph.w]:[graph.w,graph.h]));
  const turn=(b.dir-forward+4)%4, end=local(b.xy);
  const exit=[...shift(end,(turn+3)%4,1),turn];
  const points=[[0,.5],...routes[0].path.filter((_,i)=>i%3===1).map(p=>local(p)),
    shift(end,(turn+3)%4,.5)];
  const path=points.slice(1).map((p,i)=>({line:[points[i],p]}));
  const len=path.reduce((sum,{line:[p,q]})=>sum+Math.hypot(q[0]-p[0],q[1]-p[1]),0);
  const shape=turn===0 && end[1]===1 && blk[3]===2 ? "straight" : "channel";
  return {...base,shape,length:blk[2],extra:Math.max(0,Math.ceil((part.dims[2]-4)/layer)-1-drop),
    channel:{blk,exit,path,len,forward,offset:local([(graph.w-part.dims[0]/16)/2,(graph.h-part.dims[1]/16)/2])}};
}
