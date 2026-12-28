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
  const options={counts:{mega585:1},multi:true,plates:2,parts:[part],limits:{[part.id]:{min:1},x2:{max:0}}};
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
