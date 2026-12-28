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
