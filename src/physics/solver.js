import {mechanisms} from "./mechanics.js";
import R from "@dimforge/rapier3d-compat";
import {diameter,directions,step,rise} from "./units.js";
const mm=0.001, radius=diameter*mm/2;
let ready;
export async function makeSolver({mesh,dims,sockets,routes,supports,devices=[],groups}) {
  await (ready ||= R.init());
  if(!mesh?.length || mesh.length%9 || !mesh.every(Number.isFinite)) throw Error("Ungültiges Modell");
  const world=new R.World({x:0,y:0,z:-9.81});
  world.timestep=step;
  world.lengthUnit=0.05;
  world.maxCcdSubsteps=3;
  const moving=new Set(devices.map(d=>d.index));
  const indices=Uint32Array.from({length:mesh.length/3},(_,i)=>i);
  const flags=R.TriMeshFlags.FIX_INTERNAL_EDGES_TWO_SIDED | R.TriMeshFlags.DELETE_DEGENERATE_TRIANGLES;
  function material(raw,ids=Uint32Array.from({length:raw.length/3},(_,i)=>i)){
    return R.ColliderDesc.trimesh(raw.map(v=>v*mm),ids,flags).setFriction(.24).setRestitution(.18);
  }
  let fixed=indices;
  if(devices.length){
    const keep=new Uint8Array(indices.length);
    groups.forEach((g,i)=>{if(!moving.has(i))keep.fill(1,g.start,g.start+g.count);});
    fixed=indices.filter(i=>keep[i]);
  }
  const track=world.createCollider(material(mesh,fixed));
  const mechanics=mechanisms(world,devices,material);
  for(const b of supports||[]){
    world.createCollider(R.ColliderDesc.cuboid(b.w*mm/2,b.h*mm/2,b.d*mm/2)
      .setTranslation(b.x*mm,b.y*mm,b.z*mm).setFriction(.24).setRestitution(.18));
  }
  const ball=new R.Ball(radius);
  const identity={x:0,y:0,z:0,w:1};
  const entries=sockets.filter(s=>s.role==="in");
  const exits=sockets.filter(s=>s.role==="out");
  if(!entries.length||!exits.length) {world.free();throw Error("Ein- und Auslauf fehlen");}
  function run(inlet,speed,offset=0,record=false){
    const s=entries[inlet], [dx,dy]=directions[s.dir];
    const v={x:-dx*speed,y:-dy*speed,z:0};
    const start={x:(s.x-2*dx-offset*dy)*mm,y:(s.y-2*dy+offset*dx)*mm,z:(s.z+.5)*mm+radius};
    while(track.intersectsShape(ball,start,identity)) {
      start.z+=.00025;
      if(start.z>s.z*mm+radius+.004)
        return {inlet,speed,offset,status:"blocked",outlet:-1,duration:0,peak:0,final:0,trace:[]};
    }
    const body=world.createRigidBody(R.RigidBodyDesc.dynamic()
      .setTranslation(start.x,start.y,start.z)
      .setLinvel(v.x,v.y,0).setAngvel({x:-v.y/radius,y:v.x/radius,z:0})
      .setLinearDamping(.08).setAngularDamping(.12).setCcdEnabled(true));
    world.createCollider(R.ColliderDesc.ball(radius).setDensity(1050).setFriction(.24).setRestitution(.18),body);
    const trace=[],motion=mechanics.begin(record);
    let candidates=routes?.[inlet], passed=0, last=s.index;
    const limit=routes?20:6;
    let cm=0,status="timeout", outlet=-1, duration=0, peak=speed, final=speed, quiet=0;
    let prev=body.translation();
    motion.sample(0,prev,last);
    if(record) trace.push(prev.x*1000,prev.y*1000,prev.z*1000);
    for(let i=1;i<=limit/step;i++){
      world.step();
      const p=body.translation(), vel=body.linvel();
      cm+=100*Math.hypot(p.x-prev.x,p.y-prev.y,p.z-prev.z);
      duration=i*step;
      final=Math.hypot(vel.x,vel.y,vel.z);
      if(!Number.isFinite(final+p.x+p.y+p.z)) throw Error("Numerischer Fehler beim Kugellauf");
      peak=Math.max(peak,final);
      if(record) trace.push(p.x*1000,p.y*1000,p.z*1000);
      const crosses=(e,width=6,tolerance=5)=>{
        const [a,b]=directions[e.dir];
        const x=p.x*1000-e.x,y=p.y*1000-e.y;
        const before=(prev.x*1000-e.x)*a+(prev.y*1000-e.y)*b;
        // A marble can still be descending through the one-layer step
        // immediately beyond the switch. All later gates retain their
        // ordinary tolerances, including the final goal.
        const dz=p.z*1000-e.z-diameter/2;
        return before<0 && x*a+y*b>=0 && Math.abs(x*b-y*a)<width &&
          dz>-tolerance&&dz<tolerance+(e.fromSwitch?rise:0) && vel.x*a+vel.y*b>0;
      };
      if(candidates){
        const match=candidates.filter(r=>r.gates[passed] && crosses(r.gates[passed],13,13));
        if(match.length){
          candidates=match;
          last=match[0].gates[passed++].index;
        }
      }
      motion.sample(i,p,last);
      outlet=exits.findIndex(e=>crosses(e));
      if(outlet>=0){
        status=!candidates||candidates.some(r=>r.goal===outlet&&r.gates.length===passed)?"exit":"offroute";
        break;
      }
      if(p.z<0 || p.x< -radius || p.y< -radius || p.x>dims[0]*mm+radius || p.y>dims[1]*mm+radius){
        status="lost";break;
      }
      quiet=final<.012?quiet+1:0;
      if(quiet*step>.45){status="stuck";break;}
      prev=p;
    }
    world.removeRigidBody(body);
    return {inlet,speed,offset,status,outlet,duration,peak,final,trace,last,passed,cm,motion:motion.report};
  }
  return {triangles:indices.length/3,run,free:()=>world.free(),entries,exits};
}

export function trial(solver,i) {
  // 20 speeds and five small lateral offsets per inlet.
  return solver.run(Math.floor(i/100),.2+(i%20)*.05,(Math.floor(i/20)%5-2)*.25);
}
