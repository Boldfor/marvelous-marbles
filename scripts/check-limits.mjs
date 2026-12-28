import assert from "node:assert/strict";
import { generateAny, PRESETS } from "../src/engine.js";
const run = (limits, seed = "test") => generateAny("mittel", "gemischt", PRESETS.maxi213.inv, seed, { limits });
const limits = { c2: { min: 2, max: 2 }, s2: { max: 0 }, tunnel: { min: 1, max: 1 } };
for (let i = 0; i < 10; i++) {
  const p = run(limits, String(i));
  assert.ok(p.ok, p.error);
  assert.equal(p.used.c2, 2);
  assert.equal(p.used.s2 || 0, 0);
  assert.equal(p.tun, 1);
}
assert.deepEqual(run(limits), run(limits));
for (const invalid of [{r8:{min:1}}, {s2:{min:2,max:1}}, {terminal:{max:1}}, {kugeln:{max:0}}, {r4:{min:6}}, {s2:{min:-1}}])
  assert.ok(run(invalid).error);
console.log("Mengengrenzen, Pflichtteile und Wiederholbarkeit geprüft.");
const id = "print_test";
for (const shape of ["straight","c2l","c2r","c4l","c4r","w6"]) {
  const parts = [{id,name:"Probe",shape,length:4,drop:2,extra:1}];
  const p = generateAny("gross","gemischt",{...PRESETS.maxi213.inv,[id]:2},"xyz",{parts,limits:{[id]:{min:1,max:1}}});
  assert.ok(p.ok,p.error);
  assert.equal(p.used[id],1);
  const i = p.pieces.findIndex(d=>d.k===id);
  assert.deepEqual(p.pieces[i].exitPt,p.pieces[i+1].entry);
  assert.equal(p.pieces[i].level-2,p.pieces[i+1].level);
}
console.log("Alle sechs Druckteilformen geprüft.");
