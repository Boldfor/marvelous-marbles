import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {generateAny,PRESETS} from "../src/engine.js";
import {importPart} from "../src/importPart.js";
import {trackModel,speeds} from "../src/physics/track.js";
import {makeSolver} from "../src/physics/solver.js";

const stock=PRESETS.maxi213.inv;
const plan=generateAny("mittel","gemischt",stock,"42");
const model=trackModel(plan);
const solver=await makeSolver(model);
assert.equal(solver.run(0,.2).status,"stuck");
const run=solver.run(0,.35,0,true);
assert.equal(run.status,"exit");
assert.equal(run.last,plan.pieces.length-1);
assert.equal(run.passed,plan.pieces.length-1);
assert.ok(run.trace.length>300);
model.routes[0][0].gates[0].x+=1000;
assert.equal(solver.run(0,.35).status,"offroute");
solver.free();
console.log("Gesamtbahn mit Ziel, Stillstand und verfehltem Übergang geprüft.");

if(process.argv[2]){
  const part=await importPart(new File([await readFile(process.argv[2])],"fixture.3mf"));
  const p=generateAny("mittel","gemischt",{...stock,[part.id]:1},"test",
    {parts:[part],limits:{[part.id]:{min:1}}});
  assert.ok(p.ok,p.error);
  const s=await makeSolver(trackModel(p));
  assert.equal(s.entries.length,4);
  assert.equal(s.exits.length,4);
  for(let i=0;i<4;i++){
    const runs=speeds.map(v=>s.run(i,v));
    console.log("S"+(i+1),runs.map(r=>r.status==="exit"?"Z"+(1+r.outlet):r.status).join(" "));
    for(const r of runs.filter(r=>r.status==="exit")){
      assert.equal(p.pieces[r.last].k,"end");
      assert.equal(p.pieces[r.last].outlet,r.outlet+1);
      assert.ok(r.passed>=3);
    }
    assert.ok(runs.some(r=>r.status==="exit"));
  }
  s.free();
}
