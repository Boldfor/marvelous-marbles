import {readFile} from "node:fs/promises";
import assert from "node:assert/strict";
import {importPart} from "../src/importPart.js";
import {makeSolver,trial} from "../src/physics/solver.js";
import {printedModel} from "../src/physics/units.js";

if(process.argv[2]){
  const p=await importPart(new File([await readFile(process.argv[2])],"fixture.3mf"));
  const solver=await makeSolver(printedModel(p));
  assert.equal(solver.entries.length,4);
  assert.equal(solver.exits.length,4);
  console.log("Collider",solver.triangles);
  try{
    for(let i=0;i<solver.entries.length;i++){
      if(process.argv[3] && Number(process.argv[3])!==i+1)continue;
      const totals={};
      let speed=0,n=0;
      for(let j=0;j<100;j++){
        const r=trial(solver,i*100+j);
        const key=r.status==="exit"?"out"+(r.outlet+1):r.status;
        totals[key]=(totals[key]||0)+1;
        if(r.status==="exit"){speed+=r.final;n++;}
      }
      console.log(i+1,JSON.stringify(totals),speed/n);
      assert(n>0);
    }
  }finally{solver.free();}
}
import {standard,samples} from "../src/physics/standard.js";
for(const k of Object.keys(samples)){
  const model=standard(k);
  const solver=await makeSolver(model);
  const r=solver.run(0,.35,0,true);
  console.log(k,r.status,r.duration.toFixed(3),r.final.toFixed(3));
  assert.ok(r.trace.length && r.trace.every(Number.isFinite));
  assert.equal(r.status,"exit");
  if(k==="r4") assert(r.final>.35);
  solver.free();
}
const flat=await makeSolver(standard("s4"));
const rest=flat.run(0,0);
assert.equal(rest.status,"stuck");
const low=flat.run(0,.3,0,true),high=flat.run(0,.8,0,true);
assert.equal(high.status,"exit");
assert.ok(high.duration<low.duration);
assert.equal(high.trace.length,3*(1+Math.round(high.duration*240)));
flat.free();
console.log("Stillstand, Starttempo und Zeitbasis der Wiedergabe geprüft.");
