import {pitch,rise,diameter,floor,profile} from "./physics/units";
import * as THREE from "three";
import { COLORS, tp, DIRS, RGT } from "./engine";

/* ============================================================
   Detailgetreue 3D-Geometrie der Bahnelemente (Three.js).
   Koordinaten: Engine-Frame (x/y horizontal, z nach oben).
   Die fertige Gruppe wird in Scene3D nur um -90° um X gedreht,
   damit three.js Y nach oben hat.
   ============================================================ */

/* Maße in Noppen-Einheiten (1 Noppe = 1.0) */
export const LH = rise/pitch;          // Hoehe einer Ebene (= 1 Baustein)
/* Bahnelement: massiver Vollziegel, in dessen Oberseite die Laufrinne
   als halbrunde Mulde eingelassen ist (wie beim Original). Die
   Rollhoehe (Kanalsohle) liegt BODY_TOP ueber der Ziegelunterkante. */
const BODY_TOP = floor/pitch;         // Hoehe der Kanalsohle ueber Ziegelunterkante
const BODY_H = LH;           // Ziegelhoehe (wie 1 Baustein)
const STUD_R = 0.24;           // Noppen (Grundplatte, Tuerme)
const STUD_H = 0.17;
export const MARBLE_R = diameter/(2*pitch);
const TOWER_W = 0.9;
const BRICK_H = LH-.04;

const UP = new THREE.Vector3(0, 0, 1);

/* ---------- Hilfsfunktionen ---------- */

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

/* Kanal exakt aus dem Pfad-Datenmodell abtasten: Linien und echte
   Kreisboegen (90°-Kurven als Viertelkreis, 180°-Kehren als Halbkreis).
   z faellt bei Rutschen proportional zur zurueckgelegten Bogenlaenge. */
function samplePath(p) {
  const raw = [];
  const cum = [0];
  let total = 0;
  const push = (x, y) => {
    if (raw.length) {
      const l = raw[raw.length - 1];
      const d = Math.hypot(x - l[0], y - l[1]);
      if (d < 1e-6) return;
      total += d;
    }
    raw.push([x, y]);
    cum.push(total);
  };
  for (const s of (p.path || [])) {
    if (s.line) {
      const a = s.line[0], b = s.line[1];
      const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
      const n = Math.max(1, Math.ceil(L / 0.4));
      for (let i = raw.length ? 1 : 0; i <= n; i++) {
        push(a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n);
      }
    } else if (s.arc) {
      const { c, r, a0, a1 } = s.arc;
      const deg = Math.abs(a1 - a0);
      const n = Math.max(4, Math.ceil(deg / 5));
      const rad = Math.PI / 180;
      for (let i = raw.length ? 1 : 0; i <= n; i++) {
        const ang = (a0 + (a1 - a0) * i / n) * rad;
        push(c[0] + Math.cos(ang) * r, c[1] + Math.sin(ang) * r);
      }
    }
  }
  const z0 = p.level * LH + BODY_TOP;
  const pts = raw.map((q, i) => {
    const frac = total > 0 ? cum[i] / total : 0;
    return { p: new THREE.Vector3(q[0], q[1], z0 - (p.k==="rocker"?1.6*frac*(1-frac)*LH:p.drop*frac*LH)), t: null };
  });
  /* Tangenten (zentrale Differenzen) */
  for (let i = 0; i < pts.length; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
    pts[i].t = b.p.clone().sub(a.p).normalize();
  }
  return { pts, total };
}

/* Profil eines Bahnelements wie im Original: massiver Ziegelkoerper
   (Breite 2 Noppen, Hoehe BODY_H), in dessen Oberseite die Laufrinne
   als halbrunde Mulde eingelassen ist. Die Kanalsohle liegt bei v = 0
   (Rollhoehe), die Ziegelunterkante bei v = -BODY_TOP.
   Keine Noppen auf den Randwulsten – die Original-Bahnelemente haben
   glatte Oberseiten, Noppen nur auf Bausteinen und Grundplatten. */
function channelOutline() {
  return profile().map(([x,z])=>[x/pitch,z/pitch]);
}

/* Extrudiert einen Umriss [[l,v],...] entlang einer Abtastfolge.
   Liefert positions/indices fuer eine BufferGeometry. */
function extrudeAlong(samples, outline) {
  const positions = [];
  const indices = [];
  const ring = samples.length;
  const m = outline.length;
  for (let i = 0; i < ring; i++) {
    const s = samples[i];
    const L = new THREE.Vector3().crossVectors(UP, s.t).normalize();
    for (let j = 0; j < m; j++) {
      const v = s.p.clone()
        .addScaledVector(L, outline[j][0])
        .addScaledVector(UP, outline[j][1]);
      positions.push(v.x, v.y, v.z);
    }
  }
  for (let i = 0; i < ring - 1; i++) {
    for (let j = 0; j < m; j++) {
      const a = i * m + j;
      const b = i * m + (j + 1) % m;
      const c = (i + 1) * m + (j + 1) % m;
      const d = (i + 1) * m + j;
      indices.push(a, b, c, a, c, d);
    }
  }
  /* Endkappen (Polygon-Deckel) */
  const flat = outline.map((o) => new THREE.Vector2(o[0], o[1]));
  const tris = THREE.ShapeUtils.triangulateShape(flat, []);
  for (const t of tris) {
    indices.push(t[0], t[2], t[1]);                       // Startkappe
    indices.push((ring - 1) * m + t[0], (ring - 1) * m + t[1], (ring - 1) * m + t[2]); // Endkappe
  }
  return { positions, indices };
}

function geometryFrom(samples, outline, base) {
  const { positions, indices } = extrudeAlong(samples, outline);
  // Only the two bottom corners of each channel section rest on the bearing.
  if(base!=null)for(let i=0;i<positions.length;i+=outline.length*3){
    positions[i+2]=base;
    positions[i+5]=base;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/* Position + Tangente an Bogenlaenge d entlang der Abtastfolge */
function atDist(samples, total, d) {
  const frac = clamp(d / (total || 1), 0, 1);
  const idx = frac * (samples.length - 1);
  const i = Math.min(samples.length - 2, Math.floor(idx));
  const f = idx - i;
  const a = samples[i], b = samples[i + 1];
  return {
    p: a.p.clone().lerp(b.p, f),
    t: a.t.clone().lerp(b.t, f).normalize(),
  };
}

/* Noppe als Einheitsgeometrie (Achse = z) – nur fuer Grundplatte,
   Baustein-Tuerme und Terminal, nicht fuer Bahnelemente. */
function studGeometry() {
  const g = new THREE.CylinderGeometry(STUD_R, STUD_R, STUD_H, 14);
  g.translate(0, 0, STUD_H / 2);
  g.rotateX(Math.PI / 2); /* Achse auf z drehen */
  return g;
}
const STUD_GEO = studGeometry();

function addStud(group, x, y, z, mat) {
  const s = new THREE.Mesh(STUD_GEO, mat);
  s.position.set(x, y, z);
  s.castShadow = true;
  group.add(s);
}

/* Tunneldach wie das Original "6er Tunnel": massiver rechteckiger
   Ziegel (3x2 Noppen), der mit einer halbrunden Ausnehmung unten
   ueber das Bahnelement stuelpft; oben 6 Noppen. */
function tunnelMesh(p, samples, total, mat) {
  const g = new THREE.Group();
  const half = Math.min(1.5, total / 2);
  const center=total/2+(p.shift||0);
  const d0 = center - half, d1 = center + half;
  const n = 10;
  const sub = [];
  for (let i = 0; i <= n; i++) {
    const q = atDist(samples, total, d0 + (d1 - d0) * (i / n));
    sub.push({ p: q.p.clone().addScaledVector(UP, 0.1), t: q.t });
  }
  const base = BODY_H - BODY_TOP - 0.06;   // sitzt auf den Randwulsten auf
  const top = base + 1.18;                  // Ziegelhoehe
  const boreR = 14/pitch, boreH = 14/pitch;         // halbrunde Ausnehmung unten
  const outline = [
    [-1.0, top],
    [1.0, top],
    [1.0, base],
    [boreR, base],
  ];
  for (let i = 0; i <= 8; i++) {
    const t = (i / 8) * Math.PI;
    outline.push([Math.cos(t) * boreR, base + Math.sin(t) * boreH]);
  }
  outline.push([-1.0, base]);
  const geo = geometryFrom(sub, outline);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  g.add(mesh);
  /* 6 Noppen oben (2 Reihen quer, 3 entlang) */
  for (const f of [0.18, 0.5, 0.82]) {
    const q = atDist(samples, total, d0 + (d1 - d0) * f);
    const L = new THREE.Vector3().crossVectors(UP, q.t).normalize();
    for (const side of [-0.5, 0.5]) {
      addStud(g, q.p.x + L.x * side, q.p.y + L.y * side, q.p.z + 0.1 + top, mat);
    }
  }
  return g;
}

/* Kehre/Wenderutsche: wie im Original steht in der Mitte der 180°-
   Kehre ein kleines Podest (2x2) mit 4 Noppen. */
function addUTurnPad(group, p, mat) {
  const c = tp([3, 3], p.dir, [p.ox, p.oy]);
  const z0 = (p.level - p.drop) * LH;
  const pad = new THREE.Mesh(new THREE.BoxGeometry(1.8, 1.8, BODY_H), mat);
  pad.position.set(c[0], c[1], z0 + BODY_H / 2);
  pad.castShadow = true;
  pad.receiveShadow = true;
  group.add(pad);
  for (const dx of [-0.45, 0.45]) for (const dy of [-0.45, 0.45]) {
    addStud(group, c[0] + dx, c[1] + dy, z0 + BODY_H, mat);
  }
}

/* Terminal (Start/Ziel): massiver Sockel bis zur Rollhoehe, Start mit
   Trichter, Ziel mit Becher – wie das Original-Terminal ohne Noppengitter */
function buildTerminal(p, mat) {
  const g = new THREE.Group();
  const z0 = (p.k === "start" ? p.level : 0) * LH + BODY_TOP;
  const cx = p.bx + p.bw / 2, cy = p.by + p.bh / 2;
  const slab = new THREE.Mesh(new THREE.BoxGeometry(p.bw, p.bh, BODY_TOP), mat);
  slab.position.set(cx, cy, z0 - BODY_TOP / 2);
  slab.castShadow = true;
  slab.receiveShadow = true;
  g.add(slab);
  if (p.k === "start") {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.88, 0.13, 10, 24), mat);
    ring.rotation.x = Math.PI / 2;
    ring.position.set(cx, cy, z0 + 0.42);
    ring.castShadow = true;
    g.add(ring);
    const dip = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.44, 0.16, 20), mat);
    dip.position.set(cx, cy, z0 + 0.26);
    g.add(dip);
  } else {
    const wall = new THREE.Mesh(
      new THREE.CylinderGeometry(0.88, 0.88, 0.55, 24, 1, true), mat);
    wall.position.set(cx, cy, z0 + 0.28 + 0.275);
    wall.castShadow = true;
    g.add(wall);
    const bottom = new THREE.Mesh(new THREE.CylinderGeometry(0.88, 0.88, 0.1, 24), mat);
    bottom.position.set(cx, cy, z0 + 0.33);
    bottom.receiveShadow = true;
    g.add(bottom);
  }
  return g;
}

/* Stuetzturm: Baustein-Stapel mit Noppen auf dem obersten Stein */
function buildTower(t, mat) {
  const g = new THREE.Group();
  const width = t.width || 1;
  const cx = t.cell[0] + width/2, cy = t.cell[1] + width/2;
  for (let k = 0; k < t.h; k++) {
    const brick = new THREE.Mesh(
      new THREE.BoxGeometry(TOWER_W*width, TOWER_W*width, BRICK_H), mat);
    brick.position.set(cx, cy, k*LH + BRICK_H / 2);
    brick.castShadow = true;
    brick.receiveShadow = true;
    g.add(brick);
  }
  const zt = t.h*LH - (LH - BRICK_H);
  for (const dx of [-0.22, 0.22]) for (const dy of [-0.22, 0.22]) {
    addStud(g, cx + dx*width, cy + dy*width, zt, mat);
  }
  return g;
}

/* Grundplatte mit Noppengitter (frei von bebauten Zellen) */
function buildPlate(plan) {
  const g = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({ color: "#008D36", roughness: 0.85 });
  const m = plan.network?.plates ? 0 : 0.6;
  const [x0, y0, w, h] = plan.bbox;
  const pw = w + 2 * m, ph = h + 2 * m;
  const plate = new THREE.Mesh(new THREE.BoxGeometry(pw, ph, 0.35), mat);
  plate.position.set(x0 + w / 2, y0 + h / 2, -0.175);
  plate.receiveShadow = true;
  g.add(plate);
  if(plan.network?.plates){
    for(let i=1;i<plan.network.plates;i++){
      const seam=new THREE.Mesh(new THREE.BoxGeometry(.07,h,.02),
        new THREE.MeshStandardMaterial({color:"#064e3b"}));
      seam.position.set(20*i,h/2,0);
      g.add(seam);
    }
  }
  /* bebaute Zellen auf Ebene 0 */
  const occ = new Set();
  if(plan.supports||plan.network?.plates)for(const t of plan.towers)for(let x=0;x<t.width;x++)for(let y=0;y<t.width;y++)
    occ.add((t.cell[0]+x)+","+(t.cell[1]+y));
  for (const p of plan.pieces) {
    const bottom = p.level - p.drop;
    if (bottom > 0) continue;
    if(plan.network?.plates){
      for(let x=p.bx;x<p.bx+p.bw;x++)for(let y=p.by;y<p.by+p.bh;y++)occ.add(x+","+y);
      continue;
    }
    const bx = p.def.blk[0], by = p.def.blk[1], bw = p.def.blk[2], bh = p.def.blk[3];
    for (let lx = 0; lx < bw; lx++) for (let ly = 0; ly < bh; ly++) {
      const c = tp([bx + lx, by + ly], p.dir, [p.ox, p.oy]);
      occ.add(c[0] + "," + c[1]);
    }
  }
  const cells = [];
  for (let x = Math.floor(x0 - m); x < x0 + w + m; x++) {
    for (let y = Math.floor(y0 - m); y < y0 + h + m; y++) {
      if (!occ.has(x + "," + y)) cells.push([x + 0.5, y + 0.5]);
    }
  }
  const inst = new THREE.InstancedMesh(STUD_GEO, mat, cells.length);
  const mtx = new THREE.Matrix4();
  cells.forEach((c, i) => {
    mtx.makeTranslation(c[0], c[1], 0);
    inst.setMatrixAt(i, mtx);
  });
  inst.castShadow = true;
  inst.receiveShadow = true;
  g.add(inst);
  return g;
}

/* ============================================================
   Szenenaufbau: liefert Group + Kugelpfad (kumulative Distanz)
   ============================================================ */
export function buildTrack(plan, opts) {
  const o = opts || {};
  const root = new THREE.Group();
  const pieceGroups = [];
  const marblePts = [];   /* {x, y, z} */
  const marbleIdx = [];   /* Stueck-Index je Pfadpunkt */

  root.add(buildPlate(plan));

  if (o.showTowers !== false) {
    const towerMat = new THREE.MeshStandardMaterial({ color: "#F4F4F0", roughness: 0.7 });
    if(plan.supports){
      for(const b of plan.supports.blocks){
        const brick=new THREE.Mesh(new THREE.BoxGeometry(b.w-.04,b.h-.04,BRICK_H),towerMat);
        brick.position.set(b.x+b.w/2,b.y+b.h/2,b.z*LH+BRICK_H/2);
        brick.castShadow=true;
        brick.receiveShadow=true;
        root.add(brick);
      }
    }else for (const t of plan.towers) root.add(buildTower(t, towerMat));
  }

  plan.pieces.forEach((p, index) => {
    if(p.fork&&plan.network.edges[o.routeIndex]?.outlet===p.goals[1])p={...p,...p.fork};
    const color = p.k === "start" || p.k === "end" ? COLORS.start : p.def.color || COLORS[p.k];
    const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.45, metalness: 0.02 });
    const g = new THREE.Group();
    g.userData = { index, mat };

    if (p.k === "start" || p.k === "end") {
      g.add(buildTerminal(p, mat));
    } else if (p.def.shape === "network") {
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute("position", new THREE.BufferAttribute(p.def.mesh, 3));
      geometry.computeVertexNormals();
      const mesh = new THREE.Mesh(geometry, mat);
      mesh.scale.set(1/pitch,1/pitch,1/pitch);
      mesh.position.set(p.bx+p.def.offset[0],p.by+p.def.offset[1],(p.base||0)*LH);
      g.add(mesh);
    } else {
      const { pts, total } = samplePath(p);
      let geometry;
      if (p.def.mesh) {
        geometry = new THREE.BufferGeometry();
        geometry.setAttribute("position", new THREE.BufferAttribute(p.def.mesh.slice(), 3));
        if (p.def.offset) {
          geometry.scale(1/pitch,1/pitch,1/pitch);
          geometry.rotateZ(-p.def.forward*Math.PI/2);
          geometry.translate(p.def.offset[0],p.def.offset[1],-p.drop*LH);
        }
        if (!p.def.offset) geometry.scale(1,1,LH);
        geometry.rotateZ(p.dir * Math.PI / 2);
        geometry.translate(p.ox, p.oy, p.level * LH);
        geometry.computeVertexNormals();
      } else geometry = geometryFrom(pts, channelOutline(),plan.supports&&p.drop&&p.k!=="rocker" ? (p.level-p.drop)*LH : null);
      const mesh = new THREE.Mesh(geometry, mat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      g.add(mesh);
      if (!p.def.mesh && (p.k === "w6" || p.k === "wr6" || p.def.shape === "w6")) addUTurnPad(g, p, mat);
      if (p.def.cross) {
        /* Kreuzung: Querkanaele andeuten (Rillen quer zur Fahrbahn) */
        for (const qc of [[1, 0], [1, 2]]) {
          const a = tp(qc, p.dir, [p.ox, p.oy]);
          const z = p.level * LH + BODY_TOP;
          const groove = new THREE.Mesh(
            new THREE.BoxGeometry(1.55, 0.3, 0.05), mat);
          groove.position.set(a[0], a[1], z + 0.02);
          groove.rotation.z = Math.atan2(RGT[p.dir][1], RGT[p.dir][0]);
          g.add(groove);
        }
      }
      if (p.tunnel) {
        const tunMat = new THREE.MeshStandardMaterial({ color: "#607D8B", roughness: 0.55 });
        g.add(tunnelMesh(p, pts, total, tunMat));
      }
      /* Kugelpfad entlang des Kanals */
      const step = Math.max(1, Math.floor(pts.length / 24));
      for (let i = 0; i < pts.length; i += step) {
        const q = pts[i].p.clone().addScaledVector(UP, MARBLE_R);
        const last = marblePts[marblePts.length - 1];
        if (!last || last.x !== q.x || last.y !== q.y || last.z !== q.z) {
          marblePts.push(q);
          marbleIdx.push(index);
        }
      }
    }
    /* Terminals: Kugel startet im Startstueck-Center, endet im Becher */
    if (p.k === "start") {
      const q = new THREE.Vector3(p.bx + p.bw / 2, p.by + p.bh / 2, p.level * LH + BODY_TOP + MARBLE_R);
      marblePts.push(q, q.clone().add(new THREE.Vector3(0.9*DIRS[p.dir][0], 0.9*DIRS[p.dir][1], 0)));
      marbleIdx.push(index, index);
    }
    if (p.k === "end") {
      const q = new THREE.Vector3(p.bx + p.bw / 2, p.by + p.bh / 2, BODY_TOP + MARBLE_R);
      marblePts.push(q);
      marbleIdx.push(index);
    }
    root.add(g);
    pieceGroups.push(g);
  });

  if(plan.network) {
    const edge=plan.network.edges[o.routeIndex] || plan.network.edges[0];
    const hubIndex=plan.pieces.findIndex(p=>p.factory||p.def.shape==="network");
    const hub=plan.pieces[hubIndex];
    const points=[],indices=[];
    const append=select=>marbleIdx.forEach((index,j)=>{
      if(select(plan.pieces[index])) {points.push(marblePts[j]); indices.push(index);}
    });
    append(p=>p.inlet===edge.inlet);
    if(hub.factory)append(p=>p.factory);
    for(const [x,y,z] of edge.path) {
      points.push(new THREE.Vector3(x+hub.bx,y+hub.by,z/pitch+(hub.base||0)*LH));
      indices.push(hubIndex);
    }
    append(p=>!p.factory&&(p.outlet===edge.outlet||p.goals?.includes(edge.outlet)));
    return {root,pieceGroups,marblePts:points,marbleIdx:indices};
  }
  return { root, pieceGroups, marblePts, marbleIdx };
}

/* Kumulative Distanzen fuer eine Punktliste (fuer konstante Rollgeschwindigkeit) */
export function marbleTrack(points) {
  const cum = [0];
  for (let i = 1; i < points.length; i++) {
    cum.push(cum[i - 1] + points[i].distanceTo(points[i - 1]));
  }
  const total = cum[cum.length - 1] || 1;
  return {
    total, cum,
    posAt(d) {
      const dd = clamp(d, 0, this.total);
      let i = 1;
      while (i < cum.length - 1 && cum[i] < dd) i++;
      const seg = cum[i] - cum[i - 1] || 1;
      const f = (dd - cum[i - 1]) / seg;
      return new THREE.Vector3().lerpVectors(points[i - 1], points[i], f);
    },
  };
}
