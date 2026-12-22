import type { Person } from "../data/types";

export interface Point {
  x: number;
  y: number;
}

export interface FanPoint extends Point {
  a: number;
  ring: number;
}

export interface TreeLayout {
  maxGen: number;
  fan: Map<string, FanPoint>;
  pedigree: Map<string, Point>;
  fanSize: { w: number; h: number };
  pedigreeSize: { w: number; h: number };
  cx: number;
  cy: number;
  ringR: (g: number) => number;
}

export function buildLayout(people: Person[], anchorIds: string[], childIds: string[]): TreeLayout {
  const byId = new Map(people.map((p) => [p.id, p]));
  const tree = people.filter((p) => p.tree);
  const maxGen = tree.length ? Math.max(...tree.map((p) => p.gen), 0) : 0;
  const parentsOf = (id: string) => (byId.get(id)?.parents ?? []).filter((x) => byId.get(x)?.tree);

  const weightMemo = new Map<string, number>();
  const weight = (id: string): number => {
    const cached = weightMemo.get(id);
    if (cached !== undefined) return cached;
    const ps = parentsOf(id);
    const w = ps.length ? ps.reduce((a, x) => a + weight(x), 0) : 1;
    weightMemo.set(id, w);
    return w;
  };

  const ringGap = 125;
  const ringR = (g: number) => (g <= 0 ? 0 : 240 + (g - 1) * ringGap);
  const rMax = ringR(Math.max(maxGen, 1));
  const cx = rMax + 80;
  const cy = rMax + 80;
  const fan = new Map<string, FanPoint>();

  const arc = (id: string, ring: number, a0: number, a1: number) => {
    const mid = (a0 + a1) / 2;
    const r = ringR(ring);
    const rad = (mid * Math.PI) / 180;
    fan.set(id, { x: cx + r * Math.cos(rad), y: cy - r * Math.sin(rad), a: mid, ring });
    const ps = parentsOf(id);
    if (ps.length === 2) {
      const split = a0 + (a1 - a0) * (weight(ps[0]) / (weight(ps[0]) + weight(ps[1])));
      arc(ps[0], ring + 1, a0, split);
      arc(ps[1], ring + 1, split, a1);
    } else if (ps.length === 1) {
      arc(ps[0], ring + 1, a0, a1);
    }
  };

  const half = (ids: string[], a0: number, a1: number) => {
    if (!ids.length) return;
    const tot = ids.reduce((a, x) => a + weight(x), 0) || 1;
    let cur = a0;
    ids.forEach((id) => {
      const span = (a1 - a0) * (weight(id) / tot);
      arc(id, 1, cur, cur + span);
      cur += span;
    });
  };

  if (anchorIds.length >= 2) {
    fan.set(anchorIds[0], { x: cx - 80, y: cy, a: 90, ring: 0 });
    fan.set(anchorIds[1], { x: cx + 80, y: cy, a: 90, ring: 0 });
    half(parentsOf(anchorIds[0]), 94, 176);
    half(parentsOf(anchorIds[1]), 4, 86);
  } else if (anchorIds.length === 1) {
    fan.set(anchorIds[0], { x: cx, y: cy, a: 90, ring: 0 });
    half(parentsOf(anchorIds[0]), 10, 170);
  }

  const byRing = new Map<number, string[]>();
  fan.forEach((v, id) => {
    if (v.ring >= 1) byRing.set(v.ring, [...(byRing.get(v.ring) ?? []), id]);
  });
  byRing.forEach((ids, ring) => {
    ids.sort((a, b) => fan.get(a)!.a - fan.get(b)!.a);
    const need = (33 / ringR(ring)) * (180 / Math.PI);
    const angles = ids.map((id) => fan.get(id)!.a);
    for (let it = 0; it < 200; it++) {
      let changed = false;
      for (let k = 0; k < angles.length - 1; k++) {
        const d = angles[k + 1] - angles[k];
        if (d < need - 1e-9) {
          const push = (need - d) / 2;
          angles[k] -= push;
          angles[k + 1] += push;
          changed = true;
        }
      }
      if (!changed) break;
    }
    ids.forEach((id, k) => {
      const r = ringR(ring);
      const rad = (angles[k] * Math.PI) / 180;
      fan.set(id, { x: cx + r * Math.cos(rad), y: cy - r * Math.sin(rad), a: angles[k], ring });
    });
  });

  childIds.forEach((k, i) => {
    fan.set(k, { x: cx + (i - 1) * 170, y: cy + 170, a: 270, ring: 0 });
  });

  const colW = 190;
  const rowH = 64;
  const pedigree = new Map<string, Point>();
  const leaves: string[] = [];
  const collect = (id: string) => {
    const ps = parentsOf(id);
    if (!ps.length) leaves.push(id);
    else ps.forEach(collect);
  };
  anchorIds.forEach(collect);
  const colX = (g: number) => 40 + (maxGen - g) * colW;
  leaves.forEach((id, i) => pedigree.set(id, { x: colX(byId.get(id)?.gen ?? maxGen), y: 50 + i * rowH }));
  const place = (id: string): number => {
    const known = pedigree.get(id);
    if (known) return known.y;
    const ps = parentsOf(id);
    const y = ps.length ? ps.map(place).reduce((a, b) => a + b, 0) / ps.length : 50;
    pedigree.set(id, { x: colX(byId.get(id)?.gen ?? 0), y });
    return y;
  };
  anchorIds.forEach(place);
  const ys = anchorIds.map((id) => pedigree.get(id)?.y ?? 50);
  const mid = ys.length ? ys.reduce((a, b) => a + b, 0) / ys.length : 50;
  childIds.forEach((k, i) => pedigree.set(k, { x: colX(-1), y: mid + (i - 1) * rowH }));

  return {
    maxGen,
    fan,
    pedigree,
    fanSize: { w: 2 * cx, h: cy + 240 },
    pedigreeSize: { w: colX(-1) + 190, h: 50 + Math.max(leaves.length, 1) * rowH },
    cx,
    cy,
    ringR,
  };
}

export function lineageIds(people: Person[], id: string): Set<string> {
  const byId = new Map(people.map((p) => [p.id, p]));
  const out = new Set<string>();
  const walk = (x: string) => {
    if (out.has(x)) return;
    out.add(x);
    (byId.get(x)?.parents ?? []).forEach(walk);
  };
  walk(id);
  return out;
}
