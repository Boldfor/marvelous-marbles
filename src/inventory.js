import data from "./pieces.json" with {type:"json"};
const sets=data.presets;
export const ids=Object.keys(sets);
const keys=[...new Set(Object.values(sets).flatMap(s=>Object.keys(s.inv)))];

export function stock(counts,extras={}){
  const inv={...extras};
  for(const key of keys){
    const base=ids.reduce((sum,id)=>sum+(counts[id]||0)*(sets[id].inv[key]||0),0);
    inv[key]=Math.max(0,base+(extras[key]||0));
  }
  return inv;
}

// Keep signed corrections even when a smaller collection brings stock to zero.
export function corrections(counts,inv,previous={}){
  const base=stock(counts),current=stock(counts,previous);
  const next={...previous};
  for(const [key,n] of Object.entries(inv)){
    if(current[key]===n) continue;
    const diff=n-(base[key]||0);
    if(diff===0) delete next[key];
    else next[key]=diff;
  }
  return next;
}

export function restoreInventory(saved){
  const old=saved?.presetId ?? (saved?.inv?"custom":"maxi213");
  const counts=saved?.counts ?? (ids.includes(old)?{[old]:1}:{});
  return {counts,extras:saved?.extras ?? corrections(counts,saved?.inv||{})};
}

export const standardKeys=keys;
