import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { importPart } from "../src/importPart.js";
import { recognizeSwirl } from "../src/swirl.js";
import { generateAny, PRESETS } from "../src/engine.js";

const stub={name:"Swirl",id:"print_test",mesh:new Float32Array(9),pending:true};
assert.equal((await recognizeSwirl(stub)).pending,true);
let part={...stub,shape:"swirl",pending:false};
if (process.argv[2]) {
  const file=new File([await readFile(process.argv[2])],"renamed.3mf");
  part=await importPart(file);
  assert.equal(part.shape,"swirl");
  const restored=await recognizeSwirl({...stub,mesh:structuredClone(part.mesh)});
  assert.equal(restored.shape,"swirl");
}
const options={parts:[part],limits:{[part.id]:{min:1,max:1}}};
for (const set of ["maxi213","mega585"]) {
  const stock={...PRESETS[set].inv,[part.id]:1};
  for (const size of ["klein","mittel","gross"]) for (let i=0;i<20;i++) {
    const p=generateAny(size,"gemischt",stock,String(i),options);
    assert.ok(p.swirl,p.error);
    assert.equal(p.pieces.length,13);
    assert.equal(p.used[part.id],1);
    assert.equal(p.used.terminal,4);
    for (const [k,v] of Object.entries(p.used)) assert.ok(v<=stock[k]);
    for (const q of p.pieces) {
      assert.ok(q.bx>=0 && q.by>=0 && q.bx+q.bw<=p.bbox[2] && q.by+q.bh<=p.bbox[3]);
    }
    for (let j=0;j<4;j++) {
      const out=p.pieces[j*2], ramp=p.pieces[j+9];
      assert.deepEqual(out.exitPt,p.pieces[j*2+1].entry);
      const c=p.bbox[2]/2;
      assert.equal(Math.hypot(out.entry[0]-c,out.entry[1]-c),4);
      assert.deepEqual(ramp.exitPt.map(v=>Math.abs(v-c)).sort(),[4,5]);
    }
  }
  assert.ok(generateAny("gross","gemischt",{...stock,terminal:3},"1",options).error);
  assert.ok(!generateAny("gross","gemischt",stock,"1",{parts:[part]}).swirl);
}
console.log("120 Swirl-Testpläne und Bestandsgrenzen geprüft.");
