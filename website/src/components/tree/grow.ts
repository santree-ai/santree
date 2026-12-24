/**
 * santree's tree, grown: a conifer from a seed, as numbers. A leaning leader,
 * whorls of branches turned a golden angle apart, and on each branch a flat
 * frond of twigs. A branch's length follows two stacked cones, the app icon's
 * two triangles, so the icon survives as the silhouette.
 *
 * Meters, y up. The same tree every time.
 */

export type V3 = [number, number, number];

const TAU = Math.PI * 2;
const deg = (d: number) => (d * Math.PI) / 180;
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

export function rand(i: number, salt = 0) {
  const x = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
  return x - Math.floor(x);
}

/** The mark's 256 units of height are 3.8 m of tree. */
const LS = 3.8 / 256;
export const TOP = 4.15;
interface Cone {
  apex: number;
  base: number;
  r: number;
}
const UPPER: Cone = { apex: TOP, base: TOP - 104 * LS, r: 83 * LS };
const LOWER: Cone = { apex: TOP - 120 * LS, base: TOP - 256 * LS, r: 108 * LS };
const coneR = (c: Cone, y: number) => Math.max(0, (c.r * (c.apex - y)) / (c.apex - c.base));

/** The trunk's axis at a height: a slow lean, never a ruler. */
function trunkAt(y: number): V3 {
  const k = Math.min(1, Math.max(0, y) / TOP);
  return [0.07 * Math.sin(1.1 * y + 0.4) * k, y, 0.05 * Math.sin(0.8 * y + 2.1) * k];
}

interface Limb {
  fork: V3;
  phi: number;
  len: number;
  sag: number;
  curl: number;
}

/** Out along a branch, s 0–1: up a little, a fir's sag, and a flick at the tip. */
function boughAt(b: Limb, s: number): V3 {
  const ph = b.phi + b.curl * s * s;
  const rho = b.len * s;
  const flick = 0.07 * clamp01((s - 0.8) / 0.2) ** 2;
  const y = b.fork[1] + b.len * (0.16 * s - (0.16 + b.sag) * s ** 1.7 + flick);
  return [b.fork[0] + rho * Math.cos(ph), y, b.fork[2] - rho * Math.sin(ph)];
}

function limbs(): Limb[] {
  const out: Limb[] = [];
  let az = deg(20);
  let i = 0;
  const tier = (c: Cone, y0: number, y1: number, gap: number, nTop: number, nBot: number) => {
    let y = y0;
    while (y < y1) {
      const k = clamp01((y - y0) / (y1 - y0));
      const n = Math.max(3, Math.round(nBot + (nTop - nBot) * k + (rand(i, 3) - 0.5) * 1.6));
      az += deg(137.5 + 24 * (rand(i, 4) - 0.5));
      for (let j = 0; j < n; j++) {
        const id = i * 7 + j;
        out.push({
          fork: trunkAt(y + 0.03 * (rand(id, 8) - 0.5)),
          phi: az + (j / n) * TAU + deg(30) * (rand(id, 5) - 0.5),
          len: Math.max(0.2, coneR(c, y) * (1.1 + 0.22 * rand(id, 6))),
          sag: (0.12 + 0.19 * (1 - k * 0.65)) * (0.8 + 0.4 * rand(id, 7)),
          curl: deg(34) * (rand(id, 9) - 0.5),
        });
      }
      i++;
      y += gap * (0.8 + 0.4 * rand(i, 10));
    }
  };
  tier(LOWER, 0.6, LOWER.apex - 0.04, 0.088, 5, 7);
  tier(UPPER, UPPER.base + 0.03, UPPER.apex - 0.1, 0.076, 4, 6);
  return out;
}

const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a: V3, b: V3): V3 => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];
const norm = (v: V3): V3 => {
  const l = Math.hypot(v[0], v[1], v[2]) || 1;
  return [v[0] / l, v[1] / l, v[2] / l];
};

export interface Tree {
  /** Segment ends, xyz, two per segment: branches and trunk, then twigs. */
  wood: Float32Array;
  twigs: Float32Array;
  /** Where the lights rest. */
  lights: V3[];
}

export function growTree(lightCount: number): Tree {
  const wood: number[] = [];
  const twigs: number[] = [];
  const tips: V3[] = [];
  let id = 0;

  for (let i = 0; i < 24; i++) {
    wood.push(...trunkAt((TOP * i) / 24), ...trunkAt((TOP * (i + 1)) / 24));
  }
  limbs().forEach((b, bi) => {
    for (let i = 0; i < 6; i++) wood.push(...boughAt(b, i / 6), ...boughAt(b, (i + 1) / 6));
    const n = Math.max(3, Math.round(b.len * 9));
    for (let i = 1; i <= n; i++) {
      const s = 0.1 + 0.88 * ((i - 0.5 + 0.4 * (rand(bi * 31 + i, 11) - 0.5)) / n);
      const p = boughAt(b, s);
      const T = norm(sub(boughAt(b, Math.min(1, s + 0.03)), p));
      const side = norm(cross([0, 1, 0], T));
      const up = norm(cross(T, side));
      for (const sg of [-1, 1]) {
        id++;
        const reach = 0.36 * b.len * (1 - 0.8 * s) * (0.82 + 0.36 * rand(id, 12));
        const l = Math.min(0.55, Math.max(0.07, reach));
        const a = deg(50 + 22 * rand(id, 13));
        const drop = 0.14 + 0.12 * rand(id, 14);
        const dir = norm([
          T[0] * Math.cos(a) + side[0] * sg * Math.sin(a) - up[0] * drop,
          T[1] * Math.cos(a) + side[1] * sg * Math.sin(a) - up[1] * drop,
          T[2] * Math.cos(a) + side[2] * sg * Math.sin(a) - up[2] * drop,
        ]);
        const at = (f: number): V3 => [
          p[0] + l * (dir[0] * f + T[0] * 0.3 * f * f),
          p[1] + l * (dir[1] * f + T[1] * 0.3 * f * f - 0.22 * f * f),
          p[2] + l * (dir[2] * f + T[2] * 0.3 * f * f),
        ];
        const mid = at(0.55);
        const tip = at(1);
        twigs.push(...p, ...mid, ...mid, ...tip);
        tips.push(tip);
      }
    }
  });

  // One light per band of height, off the trunk and apart from each other.
  const order = tips.map((p, i) => ({ p, r: rand(i, 21) })).sort((a, b) => a.r - b.r);
  const lights: V3[] = [];
  const band = 3.15 / lightCount;
  for (let n = 0; n < lightCount; n++) {
    const y0 = 0.8 + band * ((n * 7) % lightCount);
    const pick = order.find(
      ({ p }) =>
        p[1] >= y0 - band &&
        p[1] < y0 + 2 * band &&
        Math.hypot(p[0], p[2]) > 0.45 &&
        lights.every((q) => Math.hypot(...sub(p, q)) > 0.5),
    );
    if (pick) lights.push(pick.p);
  }
  return { wood: new Float32Array(wood), twigs: new Float32Array(twigs), lights };
}
