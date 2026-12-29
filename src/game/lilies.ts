// Lily pods and lily lights. Pods drift in on the tide and can be netted from
// the ferry. A pod and a candle, set down together, make a lily light: it
// spreads its leaves, opens as the evening comes on, and shines. People on the
// nearest jetty see it and come down to the water.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { Kit } from '../platform/kit/types';
import type { Materials } from './builder';
import type { Sparks } from './effects';
import { glowMaterial, paint } from './lanterns';
import { BUOYS, clamp, heightAt, JETTIES, mix, smooth, swell } from './map';
import { paperSurface } from './textures';

/** How near a pod must be for the net, and how far from a jetty a lily light can be seen. */
export const NET_REACH = 7.5;
export const SEEN_FROM = 40;
const GROW = 22;

const MOST = 42;
const OUTER = 7;
const INNER = 4;
const PETALS = OUTER + INNER;
const PADS = 4;

export interface Plant {
  lily: boolean;
  x: number; z: number;
  /** Where the ferry has pushed it to, from its own place. It drifts back. */
  ox: number; oz: number;
  /** 0 when set down, 1 when fully grown. */
  grown: number;
  shown: number;
  turn: number;
  tint: number;
  /** On its way to the basket, 0 to 1, or -1. */
  caught: number;
  opened: boolean;
  /** The jetty it can be seen from, or -1. */
  jetty: number;
  flare: number;
}

export interface LilySurroundings { rain: number; night: number; dusk: number; x: number; z: number; basket: THREE.Vector3; shine: boolean; more: boolean }

/** One petal, standing up from its base and curving out towards +z. */
function petalGeometry(): THREE.BufferGeometry {
  const rows = 6;
  const positions: number[] = [];
  const uvs: number[] = [];
  const colours: number[] = [];
  const index: number[] = [];
  const base = new THREE.Color(0xfff3dc);
  const tip = new THREE.Color(0xf39aa6);
  const mixed = new THREE.Color();
  for (let i = 0; i <= rows; i += 1) {
    const t = i / rows;
    const w = Math.sin(Math.PI * Math.pow(mix(0.09, 1, t), 0.85)) * 0.17;
    for (const s of [-1, 0, 1]) {
      positions.push(s * w, t * 0.62, 0.05 + 0.2 * t * t - (s === 0 ? 0 : 0.05 * Math.sin(Math.PI * t)));
      uvs.push(0.5 + s * 0.3, t);
      mixed.copy(base).lerp(tip, 0.12 + t * t * 0.88);
      colours.push(mixed.r, mixed.g, mixed.b);
    }
  }
  for (let i = 0; i < rows; i += 1) for (let j = 0; j < 2; j += 1) {
    const a = i * 3 + j;
    index.push(a, a + 1, a + 3, a + 1, a + 4, a + 3);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  g.setAttribute('color', new THREE.Float32BufferAttribute(colours, 3));
  g.setAttribute('aPaper', new THREE.Float32BufferAttribute(new Array<number>(positions.length / 3).fill(1), 1));
  g.setIndex(index);
  g.computeVertexNormals();
  return g;
}

const TINTS = [0xffffff, 0xffe2b8, 0xffc9d4, 0xf4d9ff];

export class Lilies {
  readonly plants: Plant[] = [];
  /** How many open lily lights can be seen from each jetty. */
  readonly seen = [0, 0, 0, 0];
  planted = 0;
  private petals: THREE.InstancedMesh;
  private petalGlow = new THREE.InstancedBufferAttribute(new Float32Array(MOST * PETALS * 3), 3);
  private pads: THREE.InstancedMesh;
  private cores: THREE.InstancedMesh;
  private coreGlow = new THREE.InstancedBufferAttribute(new Float32Array(MOST * 3), 3);
  private wait = 0;
  private washed = false;
  private matrix = new THREE.Matrix4();
  private at = new THREE.Vector3();
  private turn = new THREE.Quaternion();
  private lean = new THREE.Euler(0, 0, 0, 'YXZ');
  private size = new THREE.Vector3();
  private tint = new THREE.Color();

  constructor(kit: Kit, scene: THREE.Scene, materials: Materials, private sparks: Sparks, private onCaught: () => void, private onOpen: (p: Plant) => void) {
    const paper = paperSurface(kit);
    const petal = petalGeometry();
    petal.setAttribute('aGlow', this.petalGlow.setUsage(THREE.DynamicDrawUsage));
    this.petals = new THREE.InstancedMesh(petal, glowMaterial({ map: paper.map, bumpMap: paper.bump, bumpScale: 0.6, roughness: 0.7, vertexColors: true, side: THREE.DoubleSide }), MOST * PETALS);
    // A round leaf with a notch in it.
    const leaf = paint(new THREE.CircleGeometry(1, 20, 0.22, 5.84).rotateX(-Math.PI / 2), 0x5d8f4c, 0);
    this.pads = new THREE.InstancedMesh(leaf, materials.leaf, MOST * PADS);
    const core = mergeGeometries([
      paint(new THREE.CylinderGeometry(0.06, 0.065, 0.2, 8).translate(0, 0.14, 0), 0xf6ead2, 0.5),
      paint(new THREE.SphereGeometry(0.055, 8, 8).scale(1, 2.1, 1).translate(0, 0.36, 0), 0xfff0c0, 1.6),
    ], false);
    core.setAttribute('aGlow', this.coreGlow.setUsage(THREE.DynamicDrawUsage));
    this.cores = new THREE.InstancedMesh(core, glowMaterial({ map: paper.map, bumpMap: paper.bump, bumpScale: 0.2, roughness: 0.7, vertexColors: true }), MOST);
    for (const mesh of [this.petals, this.pads, this.cores]) { mesh.frustumCulled = false; mesh.castShadow = false; mesh.receiveShadow = true; scene.add(mesh); }
    this.wipe();
  }

  private wipe(): void {
    this.matrix.makeScale(0, 0, 0);
    for (let i = 0; i < MOST * PETALS; i += 1) { this.petals.setMatrixAt(i, this.matrix); this.petals.setColorAt(i, this.tint.setHex(0xffffff)); }
    for (let i = 0; i < MOST * PADS; i += 1) this.pads.setMatrixAt(i, this.matrix);
    for (let i = 0; i < MOST; i += 1) this.cores.setMatrixAt(i, this.matrix);
  }

  private make(x: number, z: number, lily: boolean): Plant {
    const p: Plant = { lily, x, z, ox: 0, oz: 0, grown: 0, shown: 0, turn: Math.random() * 6.28, tint: Math.floor(Math.random() * TINTS.length), caught: -1, opened: false, jetty: -1, flare: 0 };
    if (this.plants.length < MOST) this.plants.push(p);
    return p;
  }

  /** A new day: the bay is clear but for two pods on the way from the Ferry Steps to Market Quay, and a few further out. */
  reset(): void {
    this.plants.length = 0;
    this.seen.fill(0);
    this.planted = 0;
    this.wait = 0;
    this.washed = false;
    this.wipe();
    this.make(45, 25, false);
    this.make(22, 41, false);
    for (let i = 0; i < 5; i += 1) this.drop(false);
  }

  get pods(): Plant[] { return this.plants.filter((p) => !p.lily && p.caught < 0); }
  get lights(): Plant[] { return this.plants.filter((p) => p.lily); }
  get full(): boolean { return this.plants.length >= MOST; }

  /** The nearest pod to a place, and how far off it is. */
  nearest(x: number, z: number): { pod: Plant; away: number } | null {
    let best: { pod: Plant; away: number } | null = null;
    for (const p of this.plants) {
      if (p.lily || p.caught >= 0) continue;
      const away = Math.hypot(p.x - x, p.z - z);
      if (!best || away < best.away) best = { pod: p, away };
    }
    return best;
  }

  /** Takes the nearest pod in reach. It flies to the basket, and onCaught is called when it lands there. */
  net(x: number, z: number): Plant | null {
    const near = this.nearest(x, z);
    if (!near || near.away > NET_REACH) return null;
    near.pod.caught = 0;
    return near.pod;
  }

  /** Open water, clear of the jetties, the buoys and the other lily lights. */
  room(x: number, z: number): boolean {
    if (heightAt(x, z) > -1.1) return false;
    for (const j of JETTIES) if (Math.hypot(x - j.bx, z - j.bz) < 5) return false;
    for (const b of BUOYS) if (Math.hypot(x - b.x, z - b.z) < 2.6) return false;
    return this.plants.every((p) => !p.lily || Math.hypot(p.x - x, p.z - z) > 4);
  }

  plant(x: number, z: number): Plant {
    // The water is not endless: if it is full, a stray pod makes room.
    if (this.full) { const stray = this.plants.findIndex((p) => !p.lily); if (stray >= 0) this.plants.splice(stray, 1); }
    const p = this.make(x, z, true);
    p.shown = 0.35;
    p.flare = 1;
    let near = SEEN_FROM;
    JETTIES.forEach((j, i) => { const d = Math.hypot(x - j.x, z - j.z); if (d < near) { near = d; p.jetty = i; } });
    this.planted += 1;
    return p;
  }

  /** The bell carries over the water, and the lights near it leap up. */
  ring(x: number, z: number): void { for (const p of this.plants) if (Math.hypot(p.x - x, p.z - z) < 50) p.flare = 1; }

  /** A pod somewhere in the bay. After rain they come down from the hills in the north. */
  private drop(fromHills: boolean): void {
    if (this.plants.length >= MOST - 8) return;
    for (let i = 0; i < 24; i += 1) {
      const a = fromHills ? -0.35 - Math.random() * 2 : Math.random() * 6.28;
      const r = fromHills ? 42 + Math.random() * 14 : 14 + Math.random() * 40;
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r;
      if (!this.room(x, z) || this.pods.some((p) => Math.hypot(p.x - x, p.z - z) < 9)) continue;
      this.make(x, z, false);
      return;
    }
  }

  update(dt: number, time: number, s: LilySurroundings): void {
    if (s.rain > 0.6) this.washed = true;
    this.wait -= dt;
    if (s.more && this.wait <= 0) {
      this.wait = this.washed ? 2.5 : 4;
      if (this.pods.length < (this.washed ? 13 : 7)) this.drop(this.washed && Math.random() < 0.75);
    }
    this.seen.fill(0);
    for (let i = this.plants.length - 1; i >= 0; i -= 1) {
      const p = this.plants[i];
      p.shown += (1 - p.shown) * Math.min(1, dt * (p.lily ? 5 : 1.2));
      p.flare = Math.max(0, p.flare - dt * 0.55);
      if (p.lily) {
        // Rain does them good.
        p.grown = Math.min(1, p.grown + (dt / GROW) * (1 + s.rain));
        if (p.grown >= 1 && !p.opened) { p.opened = true; p.flare = 1; this.onOpen(p); }
        if (p.opened && p.jetty >= 0) this.seen[p.jetty] += 1;
      } else if (p.caught >= 0) {
        p.caught += dt / 0.6;
        if (p.caught >= 1) { this.plants.splice(i, 1); this.onCaught(); continue; }
      } else {
        const out = Math.hypot(p.x, p.z);
        p.x += (Math.sin(time * 0.07 + p.turn) * 0.22 - (out > 50 ? p.x / out : 0) * 0.3) * dt;
        p.z += (Math.cos(time * 0.06 + p.turn * 1.7) * 0.22 - (out > 50 ? p.z / out : 0) * 0.3) * dt;
      }
      // The ferry noses them gently aside.
      if (p.caught < 0) {
        const dx = p.x + p.ox - s.x;
        const dz = p.z + p.oz - s.z;
        const d = Math.hypot(dx, dz);
        const clear = p.lily ? 3 : 2.1;
        if (d < clear && d > 0.01) { p.ox += (dx / d) * (clear - d) * Math.min(1, dt * 6); p.oz += (dz / d) * (clear - d) * Math.min(1, dt * 6); }
        else { p.ox *= Math.exp(-dt * 0.25); p.oz *= Math.exp(-dt * 0.25); }
      }
      // Fireflies come to an open one after dark.
      if (p.opened && s.night > 0.35 && Math.random() < dt * 0.9) {
        this.sparks.emit({ x: p.x + (Math.random() - 0.5) * 2.4, y: 0.4 + Math.random() * 1.1, z: p.z + (Math.random() - 0.5) * 2.4, vx: (Math.random() - 0.5) * 0.5, vy: 0.16, vz: (Math.random() - 0.5) * 0.5, life: 3, size: 0.14, r: 1.2, g: 1.5, b: 0.45 });
      }
    }
    this.draw(time, s);
  }

  private draw(time: number, s: LilySurroundings): void {
    const { matrix, at, turn, lean, size } = this;
    for (let i = 0; i < MOST; i += 1) {
      const p = this.plants[i];
      const o = i * PETALS;
      if (!p) {
        matrix.makeScale(0, 0, 0);
        for (let k = 0; k < PETALS; k += 1) this.petals.setMatrixAt(o + k, matrix);
        for (let k = 0; k < PADS; k += 1) this.pads.setMatrixAt(i * PADS + k, matrix);
        this.cores.setMatrixAt(i, matrix);
        continue;
      }
      let x = p.x + p.ox;
      let z = p.z + p.oz;
      // The water is drawn flat, so a leaf rides only the top of the swell and never dips under.
      let y = 0.05 + Math.max(0, swell(x, z, time)) * 0.35;
      let scale = p.shown;
      if (p.caught >= 0) {
        const t = p.caught;
        x = mix(x, s.basket.x, t);
        z = mix(z, s.basket.z, t);
        y = mix(y, s.basket.y, t) + Math.sin(Math.PI * t) * 1.9;
        scale *= mix(1, 0.4, t);
      }
      const ease = smooth(0, 1, p.grown);
      const breathe = Math.sin(time * 0.8 + p.turn) * 0.03;
      const open = p.lily ? mix(0.14, mix(0.72, 1, s.dusk), ease) + breathe : 0.03;
      const big = p.lily ? mix(0.8, 1.75, ease) : 0.95;
      const shine = p.lily
        ? mix(0.35, 1.05, ease) * mix(0.3, 1, s.dusk) * mix(0.9, 1.25, s.night) * (0.93 + 0.07 * Math.sin(time * 5.7 + p.turn * 3)) + p.flare * 0.6
        : (s.shine ? 0.62 : 0.12) * (0.25 + 0.75 * s.dusk) * (0.8 + 0.2 * Math.sin(time * 1.6 + p.turn));
      this.tint.setHex(TINTS[p.tint]);
      for (let k = 0; k < PETALS; k += 1) {
        const outer = k < OUTER;
        const around = outer ? (k / OUTER) * 6.283 : ((k - OUTER) / INNER) * 6.283 + 0.5;
        lean.set((outer ? 1.22 : 0.7) * open, p.turn + around, 0);
        size.setScalar(scale * big * (outer ? 1 : 0.78));
        this.petals.setMatrixAt(o + k, matrix.compose(at.set(x, y, z), turn.setFromEuler(lean), size));
        this.petals.setColorAt(o + k, this.tint);
        const g = shine * (outer ? 0.85 : 1.15);
        this.petalGlow.setXYZ(o + k, g * 1.35, g * 0.66, g * 0.38);
      }
      const pads = p.lily ? PADS : 1;
      for (let k = 0; k < PADS; k += 1) {
        const a = p.turn + k * 1.9;
        const spread = p.lily ? smooth(k * 0.16, 0.4 + k * 0.2, p.grown + 0.12) : 1;
        const far = p.lily ? 1.15 * spread : 0.15;
        size.setScalar(k < pads && p.caught < 0 ? scale * (p.lily ? 0.75 + (k % 2) * 0.35 : 0.5) * spread : 0);
        this.pads.setMatrixAt(i * PADS + k, matrix.compose(at.set(x + Math.cos(a) * far, 0.035 + k * 0.008 + y * 0.3, z + Math.sin(a) * far), turn.setFromEuler(lean.set(0, a * 2.3, 0)), size));
      }
      size.setScalar(p.lily ? scale * 1.35 : 0);
      this.cores.setMatrixAt(i, matrix.compose(at.set(x, y + 0.02, z), turn.identity(), size));
      const flame = clamp(0.8 + p.flare, 0, 2) * (0.9 + 0.1 * Math.sin(time * 9 + p.turn));
      this.coreGlow.setXYZ(i, 2.6 * flame, 1.35 * flame, 0.45 * flame);
    }
    for (const mesh of [this.petals, this.pads, this.cores]) mesh.instanceMatrix.needsUpdate = true;
    if (this.petals.instanceColor) this.petals.instanceColor.needsUpdate = true;
    this.petalGlow.needsUpdate = true;
    this.coreGlow.needsUpdate = true;
  }
}
