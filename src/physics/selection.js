import {generateAny} from "../engine.js";
import {makeSolver} from "./solver.js";
import {trackModel,speeds} from "./track.js";

// Keep the same network and number of starts so a simple track cannot
// win by removing a difficult branch. Reproduce each plan by its code.
export function candidates({size,style,inv,seed,parts,limits,multi,plates,counts}){
  const found=[],seen=new Set();
  let hub;
  for(let i=0;i<24 && found.length<3;i++){
    const code=i?seed+"-"+i:seed;
    const plan=generateAny(size,style,inv,code,{parts,limits,multi,plates,counts});
    if(!plan.ok){
      if(!i) throw Error(plan.error);
      continue;
    }
    const key=plan.pieces.find(p=>p.def.shape==="network")?.k;
    if(!i) hub=key;
    if(key!==hub) continue;
    const hash=JSON.stringify(plan.pieces.map(p=>[p.k,p.ox-plan.bbox[0],p.oy-plan.bbox[1],p.dir,p.level,!!p.tunnel]));
    if(seen.has(hash)) continue;
    seen.add(hash);
    found.push({code,plan});
  }
  return found;
}

export async function evaluate({code,plan},tick=()=>{}){
  const solver=await makeSolver(trackModel(plan));
  const hits=solver.entries.map(()=>0),goals=new Set();
  let passed=0,open=0,total=0;
  try {
    for(let i=0;i<hits.length;i++) for(const speed of speeds){
      const r=solver.run(i,speed);
      if(r.status==="exit"){
        hits[i]++;
        passed++;
        goals.add(r.outlet);
      } else if(r.status==="timeout") open++;
      tick(++total);
    }
    return {code,hits,passed,open,total,goals:goals.size,failed:total-open-passed};
  } finally {solver.free();}
}

// At equal results keep the original (stable order).
export function choose(rows){
  return rows.filter(r=>r.hits.every(n=>n>0)).sort((a,b)=>
    b.passed-a.passed || Math.min(...b.hits)-Math.min(...a.hits) ||
    a.failed-b.failed || b.goals-a.goals)[0];
}

export async function optimize(input,progress){
  const plans=candidates(input);
  if(plans.length<2) throw Error("Keine weitere passende Variante gefunden. Die Bahn bleibt erhalten.");
  const rows=[];
  const perPlan=(plans[0].plan.network?.inputs||1)*speeds.length;
  for(const candidate of plans){
    const tick=n=>progress({rows:[...rows],code:candidate.code,done:rows.length*perPlan+n,total:plans.length*perPlan});
    tick(0);
    rows.push(await evaluate(candidate,tick));
  }
  return {rows,winner:choose(rows)?.code};
}
