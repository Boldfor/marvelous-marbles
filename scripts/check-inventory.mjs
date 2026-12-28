import assert from "node:assert/strict";
import {stock,corrections,restoreInventory,ids} from "../src/inventory.js";
import {PRESETS,generateAny} from "../src/engine.js";
const counts={maxi213:1,mega585:1};
const inv=stock(counts);
assert.equal(inv.bricks,495);
assert.equal(inv.kugeln,30);
assert.equal(inv.terminal,8);
for(const id of ids){
  const {inv}=PRESETS[id];
  assert.deepEqual(stock({[id]:1}),inv);
  assert.deepEqual(restoreInventory({presetId:id,inv}),{counts:{[id]:1},extras:{}});
  for(const [key,n] of Object.entries(inv))assert.equal(stock({[id]:2})[key],2*n);
}
const extras=corrections(counts,{...inv,print_test:2,c2:inv.c2-3});
assert.deepEqual(extras,{print_test:2,c2:-3});
assert.equal(stock({},extras).c2,0);
assert.equal(stock({mega585:1},extras).c2,23);
assert.equal(stock(counts,extras).print_test,2);
assert.deepEqual(restoreInventory({counts,extras}),{counts,extras});
const old=restoreInventory({presetId:"custom",inv});
assert.deepEqual(stock(old.counts,old.extras),inv);
const plan=generateAny("mittel","gemischt",inv,"42",{limits:{s2:{min:2}}});
assert.ok(plan.ok,plan.error);
assert.ok(plan.used.s2>=2);
console.log("Setkombinationen, Mehrfachmengen, Korrekturen und alte Speicherstände geprüft.");
