import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {importPart} from "../src/importPart.js";
import {generateAny} from "../src/engine.js";
import {stock} from "../src/inventory.js";
import {trackModel,speeds} from "../src/physics/track.js";
import {makeSolver} from "../src/physics/solver.js";

const part=await importPart(new File([await readFile(process.argv[2])],"fixture.3mf"));
const counts={maxi213:1,mega585:1};
const inv={...stock(counts),[part.id]:1};
const options={counts,parts:[part],multi:true,plates:3,limits:{[part.id]:{min:1}}};
const plan=generateAny("gross","gemischt",inv,"43",options);
assert.ok(plan.ok,plan.error);
console.log(plan.stats,plan.bricks,plan.tun,plan.startLevel,plan.used);
assert.equal(plan.pieces.length,117);
assert.equal(plan.used.terminal,8);
assert.equal(plan.network.feet,4);
assert.ok(plan.stats.crossings>0);
console.log(plan.supports.used);
assert.ok(plan.bricks<=inv.bricks && plan.bricks===plan.supports.blocks.length);
assert.equal(plan.towers.reduce((n,t)=>n+t.h,0),454);
for(const [id,n] of Object.entries(plan.used))assert.ok(n<=inv[id]);
for(const type of ["inlet","outlet"])for(let i=1;i<=4;i++){
  const path=plan.pieces.filter(q=>q[type]===i);
  assert.ok(path.length>10);
  for(let j=1;j<path.length;j++){
    const a=path[j-1],b=path[j];
    assert.deepEqual(a.exitPt,b.entry);
    assert.equal(a.next,b.dir);
    assert.equal(a.level-a.drop,b.level);
  }
  const input=type==="inlet";
  const socket=part.graph.ports.filter(q=>q.role===(input?"in":"out"))[i-1];
  const hub=plan.pieces.find(q=>q.k===part.id);
  assert.deepEqual(input?path.at(-1).exitPt:path[0].entry,[hub.bx+socket.xy[0],hub.by+socket.xy[1]]);
  assert.equal(input?path.at(-1).level:path[0].level,hub.base+socket.level);
}
const occupied=new Map(),supports=new Set();
for(const q of plan.pieces){
  if(q.k===part.id)continue;
  for(let x=q.bx;x<q.bx+q.bw;x++)for(let y=q.by;y<q.by+q.bh;y++){
    assert.ok(x>=0&&x<60&&y>=0&&y<28);
    const id=x+","+y,prev=occupied.get(id);
    if(prev)assert.ok(q.k==="s8"&&q.level-prev.level>=3);
    else occupied.set(id,q);
  }
}
for(const t of plan.towers){
  for(let x=t.cell[0];x<t.cell[0]+2;x++)for(let y=t.cell[1];y<t.cell[1]+2;y++){
    const id=x+","+y;
    assert.ok(!supports.has(id),id);
    assert.ok(!occupied.has(id)||occupied.get(id).level-occupied.get(id).drop>=t.h,id);
    supports.add(id);
  }
}
const required=new Set();
for(const {cell:[x,y],h} of plan.towers)for(let z=0;z<h;z++)
  for(let i=0;i<2;i++)for(let j=0;j<2;j++)required.add([x+i,y+j,z].join());
const used={};
for(const b of plan.supports.blocks){
  assert.ok(b.w===2||b.h===2);
  assert.equal(b.w*b.h,b.n*2);
  used[b.n]=(used[b.n]||0)+1;
  assert.ok(used[b.n]<=plan.supports.stock[b.n]);
  for(let i=0;i<b.w;i++)for(let j=0;j<b.h;j++)assert.ok(required.delete([b.x+i,b.y+j,b.z].join()));
}
assert.equal(required.size,0);
for(const style of ["kurvenreich","rasant"]){
  const variant=generateAny("gross",style,inv,"43",options);
  assert.ok(variant.ok,variant.error);
  assert.notDeepEqual(variant.used,plan.used);
}
assert.ok(!generateAny("gross","gemischt",inv,"43",{...options,plates:0}).ok);
assert.ok(!generateAny("gross","gemischt",inv,"43",{...options,limits:{...options.limits,terminal:{max:7}}}).ok);
const model=trackModel(plan);
assert.equal(model.supports.length,plan.bricks);
assert.equal(model.routes.length,4);
assert.ok(model.routes.every(r=>r.length===4 && r.every(e=>e.gates.length===29)));
const goals=new Set();
const s=await makeSolver(model);
for(let i=0;i<4;i++){
  for(const speed of speeds){
    const r=s.run(i,speed);
    console.log(i+1,speed,r.status,r.outlet+1,r.last,r.duration.toFixed(2));
    assert.equal(r.status,"exit");
    goals.add(r.outlet);
  }
}
s.free();
assert.equal(goals.size,4);
