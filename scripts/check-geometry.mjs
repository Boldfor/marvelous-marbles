import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { importPart,restorePart } from "../src/importPart.js";
import { classify,assign } from "../src/geometry.js";
import { generateAny,PRESETS } from "../src/engine.js";

function surface(z,roof=false) {
  const values=[];
  for(let x=0;x<64;x+=2) for(let y=0;y<64;y+=2) {
    for(const f of roof?[z,()=>36]:[z]){
      const a=[x,y,f(x,y)],b=[x+2,y,f(x+2,y)],c=[x+2,y+2,f(x+2,y+2)],d=[x,y+2,f(x,y+2)];
      values.push(...a,...b,...c,...a,...c,...d);
    }
  }
  return classify({id:"print_test",name:"Unbekannt",mesh:new Float32Array(values),dims:[64,64,roof?36:19]});
}
const trough=d=>Math.min(18,6+d*d/14);
const straight=surface((x,y)=>trough(Math.abs(y-32)),true);
const bend=surface((x,y)=>trough(Math.abs(Math.hypot(x,y)-32)));
const split=surface((x,y)=>trough(Math.min(Math.abs(y-32),Math.hypot(x-32,Math.max(0,32-y)))));
const ramp=surface((x,y)=>trough(Math.abs(y-32))+19.2*(1-x/64));
const blocked=surface((x,y)=>Math.abs(x-32)<6?30:trough(Math.abs(y-32)));
assert.equal(straight.channel.exit[2],0);
assert.equal(bend.channel.exit[2],3);
assert.equal(split.graph.ports.length,3);
assert.equal(ramp.drop,1);
assert.ok(blocked.pending);
const merge=assign(split,split.graph.ports.map(p=>({...p,role:p.role==="in"?"out":"in"})));
const run=(part,size="mittel",set="maxi213",seed=0,overrides={})=>generateAny(size,"gemischt",
  {...PRESETS[set].inv,[part.id]:1,...overrides},String(seed),{parts:[part],limits:{[part.id]:{min:1,max:1}}});
for(const p of [straight,bend,ramp]){
  const plan=run(p);
  assert.ok(plan.ok,plan.error);
  const i=plan.pieces.findIndex(q=>q.k===p.id);
  assert.ok(i>0);
  assert.deepEqual(plan.pieces[i-1].exitPt,plan.pieces[i].entry);
  assert.deepEqual(plan.pieces[i].exitPt,plan.pieces[i+1].entry);
}
assert.equal(run(split).network.outputs,2);
assert.equal(run(merge).network.inputs,2);
assert.equal(run(merge).network.outputs,1);
assert.ok(run(split,"mittel","maxi213",0,{terminal:1}).error);
console.log("Tunnel, Kurve, Rampe, Verzweigung, Zusammenführung und Blockade geprüft.");

// Optional local integration fixture. No third-party mesh in the repository.
if(process.argv[2]){
  const part=await importPart(new File([await readFile(process.argv[2])],"unbekannt.3mf"));
  assert.equal(part.graph.ports.length,8);
  assert.equal(part.drop,3);
  const mesh=part.mesh.slice();
  for(let i=0;i<mesh.length;i+=3) {
    const x=mesh[i];
    mesh[i]=159-mesh[i+1]; mesh[i+1]=x;
  }
  const rotated=restorePart({id:"print_rotated",name:"Anderes Teil",dims:part.dims,pending:true},mesh);
  assert.equal(rotated.graph.ports.length,8);
  const variants=new Set();
  for(const size of ["klein","mittel","gross"]) for(const set of ["maxi213","mega585"]) for(let seed=0;seed<20;seed++){
    const p=seed%2?rotated:part;
    const plan=run(p,size,set,seed);
    assert.ok(plan.ok,plan.error);
    assert.equal(plan.network.inputs,4);
    assert.equal(plan.network.outputs,4);
    assert.equal(plan.network.edges.length,16);
    assert.equal(plan.used.terminal,4);
    variants.add(JSON.stringify(plan.used));
    const cells=new Set();
    for(const q of plan.pieces) {
      if(q.k===p.id) continue;
      assert.ok(q.bx>=0&&q.by>=0&&q.bx+q.bw<=plan.bbox[2]&&q.by+q.bh<=plan.bbox[3]);
      for(let x=q.bx;x<q.bx+q.bw;x++) for(let y=q.by;y<q.by+q.bh;y++){
        assert.ok(!cells.has(x+","+y)); cells.add(x+","+y);
      }
    }
    for(const [k,v] of Object.entries(plan.used)) assert.ok(v<=(PRESETS[set].inv[k]??1));
  }
  assert.ok(variants.size>5);
  console.log("120 Pläne für Original und gedrehtes Netz geprüft.");
}
