import assert from "node:assert/strict";
import { importPart, downloadPart } from "../src/importPart.js";

function sample(groove) {
  const vertices=[];
  for (const [a,b] of [[0,8],[8,16],[16,24],[24,32]]) {
    const pt=(x,y)=>[x,y,groove && y===16 ? 0 : 6];
    vertices.push(pt(0,a),pt(64,a),pt(64,b),pt(0,a),pt(64,b),pt(0,b));
  }
  vertices.push([0,0,0],[64,0,0],[64,32,0]);
  const bytes=new DataView(new ArrayBuffer(84+50*vertices.length/3));
  bytes.setUint32(80,vertices.length/3,true);
  vertices.flat().forEach((v,i)=>bytes.setFloat32(96+50*Math.floor(i/9)+4*(i%9),v,true));
  return new File([bytes.buffer],"Probe.STL");
}
const part=await importPart(sample(true));
assert.equal(part.name,"Probe");
assert.equal(part.pending,false);
assert.equal(part.length,4);
assert.equal((await importPart(sample(false))).pending,true);
await assert.rejects(downloadPart("http://example.org/a.stl"));
globalThis.fetch=async()=>new Response(sample(true));
assert.equal((await importPart(await downloadPart("https://example.org/Test%20Teil.stl?key=a"))).name,"Test Teil");
globalThis.fetch=async()=>new Response("<html>",{headers:{"Content-Type":"text/html"}});
await assert.rejects(downloadPart("https://example.org/"));
console.log("Datei, Rinnenerkennung, unbekannte Form und Linkimport geprüft.");
