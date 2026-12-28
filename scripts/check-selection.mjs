import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {importPart} from "../src/importPart.js";
import {PRESETS} from "../src/engine.js";
import {candidates,choose,evaluate,optimize} from "../src/physics/selection.js";

const input={size:"mittel",style:"gemischt",inv:PRESETS.maxi213.inv,seed:"42",parts:[],limits:{}};
if(process.argv[2]){
  const part=await importPart(new File([await readFile(process.argv[2])],"fixture.3mf"));
  const plans=candidates({...input,seed:"test",inv:{...input.inv,[part.id]:1},parts:[part],limits:{[part.id]:{min:1}}});
  assert.equal(plans.length,3);
  const rows=await Promise.all(plans.map(async p=>{
    assert.equal(p.plan.used[part.id],1);
    const row=await evaluate(p);
    console.log(JSON.stringify(row));
    assert.equal(row.total,20);
    return row;
  }));
  assert.ok(choose(rows)?.passed>=rows[0].passed);
  console.log("Auswahl",choose(rows).code);
}

const progress=[];
const result=await optimize(input,p=>progress.push(p.done));
assert.equal(result.winner,"42-2");
assert.deepEqual(result.rows.map(r=>r.passed),[4,4,5]);
assert.equal(progress.at(-1),15);
assert.ok(progress.every((n,i)=>!i||n>=progress[i-1]));
const good={hits:[2,2],passed:4,failed:1,goals:2};
const dead={hits:[5,0],passed:5,failed:0,goals:2};
assert.equal(choose([dead]),undefined);
assert.equal(choose([dead,good]),good);
assert.equal(choose([good,{...good}]),good);
assert.equal(choose([{...good,hits:[3,1]},good]),good);
assert.equal(choose([{...good,failed:2},good]),good);
assert.equal(choose([{...good,goals:1},good]),good);
const limited=candidates({...input,limits:{c2:{min:2,max:2},s2:{max:0}}});
assert.equal(limited.length,3);
for(const {plan} of limited){
  assert.equal(plan.used.c2,2);
  assert.equal(plan.used.s2||0,0);
}
console.log("Auswahl, Gleichstand, unbrauchbare Starts und Pflichtmengen geprüft.");
