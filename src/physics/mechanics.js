import R from "@dimforge/rapier3d-compat";
import {step,rise,pitch,diameter,floor} from "./units.js";

const identity={x:0,y:0,z:0,w:1};
const mm=.001;
export const travel=Math.asin(rise/(5*pitch));

// Collision group 1 interacts with the marble (2), never with adjacent
// fixed geometry. A moving tray needs a small gap at each end.
export function mechanisms(world,devices,material){
  const switches=[],trays=[];
  for(const d of devices){
    if(d.kind==="switch"){
      const sides=d.sides.map((raw,i)=>{
        const c=world.createCollider(material(raw).setCollisionGroups(0x00010002));
        c.setEnabled(Boolean(i)===d.right);
        return c;
      });
      switches.push({...d,sides});
    }else{
      const [x,y,z]=d.pivot.map(n=>n*mm);
      const body=world.createRigidBody(R.RigidBodyDesc.kinematicPositionBased().setTranslation(x,y,z));
      const local=d.mesh.map((v,i)=>v-d.pivot[i%3]);
      world.createCollider(material(local).setDensity(0).setCollisionGroups(0x00010002),body);
      trays.push({...d,body});
    }
  }
  function begin(record){
    const changes=[],angles=trays.map(()=>[]),peak=trays.map(()=>0);
    const final=Object.fromEntries(switches.map(s=>[s.index,s.right]));
    const initial=switches.map(s=>s.right);
    for(const s of switches)s.pending=false;
    for(const t of trays){
      t.angle=0;t.velocity=0;
      t.body.setTranslation({x:t.pivot[0]*mm,y:t.pivot[1]*mm,z:t.pivot[2]*mm},true);
      t.body.setRotation(identity,true);
      t.body.setNextKinematicRotation(identity);
    }
    function sample(frame,p,last){
      trays.forEach((t,i)=>{
        const {axis,angle}=t;
        if(record)angles[i].push(angle);
        peak[i]=Math.max(peak[i],angle);
        // Project the sphere into tray coordinates. Only a ball close to
        // the rolling surface loads the axle, never an overpassing lane.
        const x=p.x*1000-t.pivot[0],y=p.y*1000-t.pivot[1],z=p.z*1000-t.pivot[2];
        const along=x*axis.y-y*axis.x;
        const u=along*Math.cos(angle)-z*Math.sin(angle);
        const normal=along*Math.sin(angle)+z*Math.cos(angle);
        const half=5*pitch;
        const surface=floor+rise*.4*(u/half)**2;
        const loaded=Math.abs(u)<half&&Math.abs(x*axis.x+y*axis.y)<13&&
          Math.abs(normal-surface-diameter/2)<3;
        // Homogeneous beam, linear return spring and viscous axle.
        const inertia=.008*(2*half*mm)**2/12;
        const ballMass=1050*Math.PI*(diameter*mm)**3/6;
        const torque=loaded?ballMass*9.81*along*mm:0;
        t.velocity+=step*(torque/inertia-18*angle-5*t.velocity);
        t.angle=Math.max(0,Math.min(travel,angle+t.velocity*step));
        if(t.angle===0||t.angle===travel)t.velocity=0;
        const sin=Math.sin(t.angle/2);
        t.body.setNextKinematicRotation({x:axis.x*sin,y:axis.y*sin,z:0,w:Math.cos(t.angle/2)});
      });
      for(const [i,s] of switches.entries()){
        // An exit gate arms the latch. Change only after the rear of
        // the ball has cleared the switch, independently for each unit.
        if(last===s.after[Number(s.right)]&&!s.pending)s.pending=true;
        if(!s.pending)continue;
        const sign=s.right?1:-1;
        const lateral=(p.x*1000-s.x)*(-s.b)+(p.y*1000-s.y)*s.a;
        if(sign*lateral<31)continue;
        s.pending=false;
        if(s.auto){
          s.sides[Number(s.right)].setEnabled(false);
          s.right=!s.right;
          s.sides[Number(s.right)].setEnabled(true);
          final[s.index]=s.right;
          changes.push({index:s.index,frame,time:frame*step,right:s.right});
        }
      }
    }
    return {sample,report:{initial,final,changes,angles,peak}};
  }
  return {begin};
}
