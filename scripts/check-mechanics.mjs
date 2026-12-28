import assert from "node:assert/strict";
import {trackModel} from "../src/physics/track.js";
import {makeSolver} from "../src/physics/solver.js";
import {travel} from "../src/physics/mechanics.js";
import {segment} from "../src/segments.js";
import data from "../src/pieces.json" with {type:"json"};

// Simple distributor without a print. The second ball must take the
// opposite exit. A locked selector must retain the original direction.
const pieces=[];
function unit(k,pos,dir,z,a={},def=data.pieces[k]){
  const q=segment(k,def,pos,dir,z,a);
  q.def=def;pieces.push(q);return q;
}
unit("start",[4,7],2,1,{inlet:1});
unit("s4",[8,7],2,1,{inlet:1});
const q=unit("c2l",[8,7],0,1,{}, {...data.pieces.c2l,inv:"switch",shape:"c2l",drop:1});
Object.assign(q,{factory:true,k:"switch",goals:[1,2],fork:{def:{...q.def,shape:"c2r"}}});
for(const [outlet,y,dir,dy] of [[1,6,3,-2],[2,8,1,2]]){
  unit("s2",[9,y],dir,0,{outlet});
  unit("s2",[9,y+dy],dir,0,{outlet});
  unit("end",[9,y+dy*2],dir,0,{outlet});
}
const plan={pieces,bbox:[0,0,14,14],network:{plates:1,edges:[{inlet:1,outlet:1},{inlet:1,outlet:2}]}};
for(const auto of [true,false]){
  const solver=await makeSolver(trackModel(plan,false,auto));
  try{
    for(let i=0;i<(auto?36:2);i++){
      const r=solver.run(0,.2+Math.floor(i/2)*.05,0,true);
      assert.equal(r.status,"exit");
      assert.equal(r.outlet,auto?i%2:0);
      assert.equal(r.motion.changes.length,Number(auto));
    }
  }finally{solver.free();}
}
pieces.length=0;
let pos=[0,1],level=1;
for(const k of ["start","s2","rocker","s4","end"]){
  const def=k==="rocker"?{blk:[0,0,10,2],drop:1,len:10}:data.pieces[k];
  const p=unit(k,pos,0,level,{},def);
  pos=p.exitPt;level-=p.drop;
}
const solver=await makeSolver(trackModel({pieces,bbox:[0,0,20,2]}));
try{
  for(const v of [.2,.3,.4,.5,.6,.7,.8,.9,1,1.1]){
    const r=solver.run(0,v,0,true);
    assert.equal(r.status,"exit");
    const a=r.motion.angles[0];
    assert.equal(a.length,r.trace.length/3);
    assert.equal(a[0],0);
    assert.equal(Math.max(...a),travel);
    assert.ok(a.at(-1)<travel);
    assert.ok(r.cm>25);
  }
}finally{solver.free();}
console.log("Weichenfolge, feste Stellung, Wippenanschlag und Rückstellung geprüft.");
