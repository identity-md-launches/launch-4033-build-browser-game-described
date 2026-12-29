// The shape of the harbour: where the shore runs, how high the land is, and
// where the jetties, the buoys and the lighthouse stand. Numbers only; the
// models are in harbour.ts. The bay is round and opens to the sea in the west,
// where the sun goes down. x is east, z is south.

export const TAU = Math.PI * 2;

export const clamp = (v: number, lo: number, hi: number): number => Math.max(lo, Math.min(hi, v));
export const mix = (a: number, b: number, t: number): number => a + (b - a) * t;
export const smooth = (lo: number, hi: number, v: number): number => {
  const t = clamp((v - lo) / (hi - lo), 0, 1);
  return t * t * (3 - 2 * t);
};
/** The angle from b to a, between minus pi and pi. */
export const turnTo = (a: number, b: number): number => {
  let d = (a - b) % TAU;
  if (d > Math.PI) d -= TAU;
  if (d < -Math.PI) d += TAU;
  return d;
};

const hash = (x: number, z: number): number => {
  let h = Math.imul(x, 374761393) + Math.imul(z, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};

/** Smooth noise from 0 to 1. */
export function noise(x: number, z: number): number {
  const x0 = Math.floor(x);
  const z0 = Math.floor(z);
  const fx = x - x0;
  const fz = z - z0;
  const u = fx * fx * (3 - 2 * fx);
  const v = fz * fz * (3 - 2 * fz);
  return mix(mix(hash(x0, z0), hash(x0 + 1, z0), u), mix(hash(x0, z0 + 1), hash(x0 + 1, z0 + 1), u), v);
}

/** How far the water's edge is from the middle of the bay, by direction. */
export function shoreRadius(angle: number): number {
  return 74 + 4.5 * Math.sin(2 * angle + 0.7) + 2.6 * Math.sin(3 * angle + 2.1) + 0.9 * Math.sin(7 * angle + 0.4);
}

/** 1 where the shore is the town's stone quay, 0 where it is a beach. */
export function townAt(angle: number): number {
  const d = Math.abs(turnTo(angle, 0.92));
  return 1 - smooth(1.02, 1.14, d);
}

export const QUAY = 1.1;

/** The height of the ground, by direction and by distance inland of the water's edge. */
export function groundAt(angle: number, inland: number, x: number, z: number): number {
  const fromMouth = Math.abs(turnTo(angle, Math.PI));
  const sea = Math.max(-7, inland * 0.35 - 0.35);
  let h = sea;
  if (inland > 0) {
    const hills = smooth(12, 105, inland) * (13 + 30 * noise(x / 62 + 9, z / 62 + 4)) + (noise(x / 13, z / 13) - 0.3) * 1.5 * smooth(5, 18, inland);
    const beach = -0.35 + Math.min(inland, 14) * 0.17 + hills;
    const town = Math.min(QUAY, -0.35 + inland * 3) + Math.max(0, inland - 12.5) * 0.2 + hills * 0.7 * smooth(38, 80, inland);
    h = mix(beach, town, townAt(angle));
  }
  // Two arms of rock close the bay, with the open sea behind them and a gap between.
  const arm = 1 - smooth(0.62, 1.0, fromMouth);
  if (arm > 0) {
    const ridge = inland <= 0 ? sea : -0.35 + Math.sin(Math.PI * clamp(inland / 26, 0, 1)) * (4.4 + noise(x / 7, z / 7) * 1.6) - Math.max(0, inland - 24) * 0.4;
    h = mix(h, Math.max(-7, ridge), arm);
  }
  return mix(h, -7, 1 - smooth(0.24, 0.34, fromMouth));
}

export function heightAt(x: number, z: number): number {
  const angle = Math.atan2(z, x);
  return groundAt(angle, Math.hypot(x, z) - shoreRadius(angle), x, z);
}

export interface Jetty {
  /** As a label, and as it is said in a sentence. */
  name: string;
  called: string;
  /** Direction from the middle of the bay. */
  angle: number;
  /** Middle of the platform at the end of the jetty. */
  x: number; z: number;
  /** Unit vector from the platform out over the water. */
  ox: number; oz: number;
  /** Turn that takes a model's +z to that vector. */
  turn: number;
  /** Where the ferry lies when it is moored. */
  bx: number; bz: number;
  /** Length of the walkway from the platform to dry land. */
  walk: number;
}

export const DECK = 1.18;
export const PLATFORM = { halfWidth: 3.6, halfDepth: 1.7 };

function jetty(name: string, angle: number, walk: number): Jetty {
  const r = shoreRadius(angle) - 13;
  const ox = -Math.cos(angle);
  const oz = -Math.sin(angle);
  const x = -ox * r;
  const z = -oz * r;
  return { name, called: name.endsWith('Quay') ? name : `the ${name}`, angle, x, z, ox, oz, turn: Math.atan2(ox, oz), bx: x + ox * 3.25, bz: z + oz * 3.25, walk };
}

export const STEPS = 0;
export const MARKET = 1;
export const TEAHOUSE = 2;
export const BOATYARD = 3;
export const JETTIES: Jetty[] = [
  jetty('Ferry Steps', 0.28, 14.2),
  jetty('Market Quay', 1.42, 14.2),
  jetty('Teahouse', -0.74, 20),
  jetty('Boatyard', -1.8, 20),
];

/** A point on a jetty, given in its own measure: x along the platform, z towards the water. */
export function onJetty(j: Jetty, x: number, z: number): { x: number; z: number } {
  return { x: j.x + j.oz * x + j.ox * z, z: j.z - j.ox * x + j.oz * z };
}

const polar = (angle: number, r: number): { x: number; z: number } => ({ x: Math.cos(angle) * r, z: Math.sin(angle) * r });

export const BUOYS = [
  polar(0.86, 45), polar(1.98, 47), polar(2.62, 34), polar(-2.62, 42),
  polar(-1.26, 47), polar(-0.2, 43), polar(2.02, 22), polar(-0.95, 23),
];

const lightAngle = Math.PI - 0.5;
export const LIGHTHOUSE = { ...polar(lightAngle, shoreRadius(lightAngle) + 11), angle: lightAngle, hears: 42 };

/** The middle of the bay, where the fireworks are best watched from. */
export const MIDDLE = { x: -4, z: 0, radius: 20 };
/** The barge the fireworks go up from, out past the mouth of the bay. */
export const BARGE = { x: -104, z: -4 };

/** Pushes a round thing out of the jetties and off the shore. Returns how far it was moved. */
export function keepAfloat(p: { x: number; z: number }, radius: number): number {
  const fromX = p.x;
  const fromZ = p.z;
  for (const j of JETTIES) {
    pushOut(p, j.x, j.z, j.x - j.ox * j.walk, j.z - j.oz * j.walk, 1.2 + radius);
    pushOut(p, j.x + j.oz * 2, j.z - j.ox * 2, j.x - j.oz * 2, j.z + j.ox * 2, 1.65 + radius);
  }
  for (const b of BUOYS) pushOut(p, b.x, b.z, b.x, b.z, 0.5 + radius);
  const h = heightAt(p.x, p.z);
  if (h > -1) {
    const e = 0.6;
    const gx = heightAt(p.x + e, p.z) - heightAt(p.x - e, p.z);
    const gz = heightAt(p.x, p.z + e) - heightAt(p.x, p.z - e);
    const g = Math.hypot(gx, gz) || 1;
    const step = Math.min(0.6, (h + 1) * 1.2);
    p.x -= (gx / g) * step;
    p.z -= (gz / g) * step;
  }
  return Math.hypot(p.x - fromX, p.z - fromZ);
}

function pushOut(p: { x: number; z: number }, ax: number, az: number, bx: number, bz: number, reach: number): void {
  const dx = bx - ax;
  const dz = bz - az;
  const length = dx * dx + dz * dz;
  const t = length > 0 ? clamp(((p.x - ax) * dx + (p.z - az) * dz) / length, 0, 1) : 0;
  const nx = p.x - (ax + dx * t);
  const nz = p.z - (az + dz * t);
  const d = Math.hypot(nx, nz);
  if (d >= reach) return;
  if (d < 0.001) { p.x += reach; return; }
  p.x += (nx / d) * (reach - d);
  p.z += (nz / d) * (reach - d);
}

/** The swell. The water is drawn flat; whatever floats on it rides this. */
export function swell(x: number, z: number, time: number): number {
  return Math.sin(x * 0.23 + time * 0.9) * 0.055 + Math.sin(z * 0.31 - time * 0.72 + 1.3) * 0.045 + Math.sin((x + z) * 0.11 + time * 0.45) * 0.05;
}
