import assert from "node:assert/strict";
import {stock} from "../src/inventory.js";
import {generateAny} from "../src/engine.js";
import {trackModel} from "../src/physics/track.js";

// A synthetic splitter exercises layout and sensors without any user mesh.
const ports=[[0,2,2],[4,1,0],[4,3,0]].map(([x,y,dir],id)=>({
  id,dir,xy:[x,y],level:id?0:1,role:id?"out":"in"
}));
const mesh=new Float32Array([20,20,0,44,20,0,44,44,0,20,20,0,44,44,0,20,44,0]);
const part={id:"print_split",name:"Verteiler",drop:1,dims:[64,64,38],mesh,shape:"network",
  graph:{w:4,h:4,ports,routes:[{from:0,to:1},{from:0,to:2}]}};
const inv={...stock({mega585:1}),[part.id]:1};
for(const size of ["klein","mittel","gross"]){
  const options={counts:{mega585:1},multi:true,plates:2,parts:[part],limits:{[part.id]:{min:1},x2:{max:0},switch:{max:0}}};
  const p=generateAny(size,"gemischt",inv,"check",options);
  assert.ok(p.ok,p.error);
  assert.equal(p.bbox[2],size==="klein"?20:40);
  assert.equal(p.used.terminal,3);
  assert.ok(!p.used.x2);
  const model=trackModel(p);
  assert.ok(p.supports.blocks.length>0);
  assert.equal(model.routes.length,1);
  assert.equal(model.routes[0].length,2);
  assert.equal(model.sockets.length,3);
  assert.ok(model.routes[0].every(route=>route.gates.length>6));
}
console.log("Mehrstöckige Verzweigungen mit einem Start und zwei Zielen geprüft.");
for(const size of ["klein","mittel","gross"]){
  const counts={mega585:1};
  const p=generateAny(size,"gemischt",stock(counts),"43",{counts,plates:2,multi:true,limits:{switch:{min:1,max:1}}});
  assert.ok(p.ok,p.error);
  assert.equal(p.used.switch,1);
  assert.equal(p.network.outputs,2);
  assert.equal(p.pieces.filter(q=>q.fork).length,1);
  assert.equal(trackModel(p).routes[0].length,2);
  assert.ok(p.stats.min>8);
}

// A roof bears a column starting above the lower channel. Rolling back
// the upper deck must give the roof and the occupied volume back.
const {layers}=await import("../src/layers.js");
const grid=layers(10,10,{bx:20,by:20,bw:2,bh:2},()=>10);
const lane=(y,z)=>({bx:2,by:y,bw:4,bh:2,level:z,drop:0,def:{blk:[0,0,4,2],inv:"s4",tun:1},
  dir:0,next:0,entry:[2,y+1],exitPt:[6,y+1],k:"s4"});
const lower=lane(2,0);
assert.ok(grid.place(lower));
const checkpoint=grid.mark();
assert.ok(!grid.place(lane(2,1)));
assert.ok(grid.place(lane(2,3)));
assert.equal(grid.towers[0].base,2);
assert.ok(lower.tunnel);
assert.ok(grid.place(lane(2,6)));
assert.equal(grid.used.tunnel,2);
grid.rollback(checkpoint);
assert.equal(grid.towers.length,0);
assert.ok(!lower.tunnel);
assert.equal(grid.used.tunnel,0);
