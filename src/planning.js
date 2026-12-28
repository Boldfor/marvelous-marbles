import data from "./pieces.json" with { type: "json" };

// A shared inventory key counts both orientations of factory curves.
export function prepare(stock, { limits = {} }, level) {
  const defs = data.pieces;
  const inv = {}, min = {};
  let requiredDrop = 0, availableDrop = 0;
  for (const { inv: key, name } of data.partRows) {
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
  return { inv, min, availableDrop, requiredDrop,
    brickCap: limits.bricks?.max === undefined && !min.bricks ? Infinity : inv.bricks };
}

export function accepts(plan, { min, brickCap }) {
  const counts = { ...plan.used, tunnel: plan.tun, bricks: plan.bricks, kugeln: 1 };
  return plan.bricks <= brickCap && Object.entries(min).every(([k,n]) => (counts[k] || 0) >= n);
}
