import assert from "node:assert/strict";
import {stock} from "../src/inventory.js";
import {generateAny} from "../src/engine.js";
import {brickStock,pack} from "../src/supports.js";
const counts={maxi213:1,mega585:1};
const combined=brickStock(counts);
assert.deepEqual(combined,{1:104,2:190,3:68,4:63,6:31,8:33,tiles:6});
assert.equal(brickStock({maxi213:2})[2],88);
assert.equal(brickStock({mega585:1})[6],23);
const pad=(x,y)=>({cell:[x,y],h:1});
assert.deepEqual(pack([pad(0,0),pad(0,2)],combined),[{x:0,y:0,z:0,w:2,h:4,n:4}]);
assert.equal(pack([pad(0,0),pad(0,4)],{6:1,tiles:3}),null);
assert.equal(pack([pad(0,0)],{tiles:1}),null);
assert.equal(pack([pad(0,0),pad(0,0)],combined),null);
assert.equal(pack([pad(0,0),pad(2,0)],combined,2).length,2);
assert.equal(pack([pad(0,0)],combined,0,0),null);
for(const sets of [{maxi213:1},{mega585:1},counts]){
  for(const size of ["klein","mittel","gross"]){
    const plan=generateAny(size,"gemischt",stock(sets),"42",{counts:sets});
    assert.ok(plan.ok,plan.error);
    const {used,stock:have,blocks}=plan.supports;
    assert.equal(plan.bricks,blocks.length);
    for(const n of Object.keys(used))assert.ok(used[n]<=have[n]);
    const cells=new Set();
    for(const {x,y,w,h,z} of blocks){
      for(let i=x;i<x+w;i++)for(let j=y;j<y+h;j++){
        assert.ok(!cells.has([i,j,z].join()));
        if(z)assert.ok(cells.has([i,j,z-1].join()));
        cells.add([i,j,z].join());
      }
    }
  }
}
console.log("Steinformate, Bestandsgrenzen und lückenlose Stützen geprüft.");
