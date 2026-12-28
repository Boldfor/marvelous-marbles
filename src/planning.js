import data from "./pieces.json" with { type: "json" };

export const shapes = {
  straight: "Gerade", c2l: "Links 2×2", c2r: "Rechts 2×2",
  c4l: "Links 4×4", c4r: "Rechts 4×4", w6: "Kehre 6×6"
};

export function printedPart({ id, name, shape, length, drop, extra, mesh, channel }) {
  if(channel) return {...channel, inv:id, name, color:"#9333ea", shape, mesh,
    size:channel.blk.slice(2).join("×"), w:1.6, tun:false, drop, extra};
  if (!/^print_[a-z0-9_-]+$/i.test(id) || !name.trim() || !Object.hasOwn(shapes, shape))
    throw Error("Druckteil braucht eine Kennung, einen Namen und eine gültige Form.");
  const within = (n, low, high) => Number.isInteger(n) && n >= low && n <= high;
  if (!within(length, 2, 24) || !within(drop, 0, 3) || !within(extra, 0, 6))
    throw Error("Länge 2–24 Noppen, Gefälle 0–3 und Freiraum 0–6 Ebenen wählen.");
  const base = shape === "straight" ? {
    blk: [0, 0, length, 2], exit: [length, 0, 0], len: length,
    path: [{ line: [[0, 0.5], [length, 0.5]] }]
  } : data.pieces[shape];
  return { ...base, inv: id, name: name.trim(), color: "#9333ea", shape, mesh,
    size: base.blk.slice(2).join("×") + (drop ? " ↓" + drop : ""),
    w: 1.6, tun: false, drop, extra };
}

// A shared inventory key counts both orientations of factory curves.
export function prepare(stock, { parts = [], limits = {} }, level) {
  const custom = parts.map(printedPart);
  const defs = { ...data.pieces };
  for (const d of custom) {
    if (defs[d.inv]) throw Error("Doppelte Druckteil-Kennung.");
    defs[d.inv] = d;
  }
  for(const key of Object.keys(defs)) defs[key]=centered(key,defs[key]);
  const inv = {}, min = {};
  let requiredDrop = 0, availableDrop = 0;
  for (const { inv: key, name } of [...data.partRows, ...custom]) {
    const have = stock[key] ?? 0;
    const { min: low = 0, max: high = have } = limits[key] || {};
    if (![have, low, high].every(x => Number.isSafeInteger(x) && x >= 0))
      throw Error(name + " braucht ganze Stückzahlen ab null.");
    inv[key] = Math.min(have, high);
    if (low > inv[key]) throw Error(name + " benötigt mindestens " + low + ". Verfügbar und erlaubt sind " + inv[key] + ".");
    if (low) min[key] = low;
    const drop = Object.values(defs).find(d => d.inv === key)?.drop || 0;
    requiredDrop += low * drop;
    availableDrop += inv[key] * drop;
  }
  if (inv.terminal < 2 || min.terminal > 2) throw Error("Genau zwei Start-/Zielstücke müssen erlaubt sein.");
  if (!inv.kugeln || min.kugeln > 1) throw Error("Die Planung verwendet genau eine Kugel.");
  if (requiredDrop > level) throw Error("Die Pflichtteile brauchen " + requiredDrop + " Ebenen. Wähle eine größere Bahn oder weniger Gefälle.");
  if (min.tunnel > Object.values(defs).filter(d => d.tun).reduce((n,d) => n + inv[d.inv], 0))
    throw Error("Zu wenige passende Bahnteile für die Tunneldächer.");
  return { defs, custom, inv, min, availableDrop, requiredDrop,
    brickCap: limits.bricks?.max === undefined && !min.bricks ? Infinity : inv.bricks };
}

export function accepts(plan, { min, brickCap }) {
  const counts = { ...plan.used, tunnel: plan.tun, bricks: plan.bricks, kugeln: 1 };
  return plan.bricks <= brickCap && Object.entries(min).every(([k,n]) => (counts[k] || 0) >= n);
}

// Generated layouts use the middle of a two-stud lane. Keep the legacy
// catalogue coordinates for fixed instructions that reference them.
function centered(key,d) {
  const n=d.blk[2], turn=d.exit?.[2];
  const base={...d,centered:true};
  if(d.offset){
    const path=structuredClone(d.path);
    path[0].line[0]=[0,1];
    const [x,y]=d.exit;
    path.at(-1).line[1]=[x+[0,-1,0,1][turn],y+[1,0,-1,0][turn]];
    return {...base,path};
  }
  if(turn===1||turn===3){
    const left=turn===3;
    return {...base,blk:[0,left?2-n:0,n,n],exit:left?[n-2,2-n,3]:[n,n,1],
      path:[{arc:{c:[0,left?2-n:n],r:n-1,a0:left?90:-90,a1:0}}]};
  }
  if(turn===2) return {...base,path:[{line:[[0,1],[3,1]]},
    {arc:{c:[3,3],r:2,a0:-90,a1:90}},{line:[[3,5],[0,5]]}]};
  return {...base,path:[{line:[[key==="start"?1:0,1],[key==="end"?1:n,1]]}]};
}
