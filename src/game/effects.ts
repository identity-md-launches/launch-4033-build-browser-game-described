// Small bright things: sparks, embers, fireflies and the fireworks, in one
// pool of points and one draw call. Also the gulls.
import * as THREE from 'three';
import { BARGE } from './map';

const VERTEX = `
attribute float aSize;
attribute vec4 aColor;
uniform float uScale;
varying vec4 vColor;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vColor = aColor;
  gl_PointSize = clamp(aSize * uScale / max(0.1, -mv.z), 1.5, uScale * 0.05);
  gl_Position = projectionMatrix * mv;
}`;

const FRAGMENT = `
varying vec4 vColor;
void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  float a = smoothstep(1.0, 0.0, d);
  gl_FragColor = vec4(vColor.rgb * a * a * vColor.a, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

export interface Spark {
  x: number; y: number; z: number; vx: number; vy: number; vz: number;
  life: number; size: number; r: number; g: number; b: number;
  /** Upward pull per second (negative falls). */
  lift?: number;
  /** Share of its speed lost each second. */
  drag?: number;
  /** 1 leaves a short trail of dimmer sparks. */
  trail?: number;
}

const STRIDE = 15;

export class Sparks {
  readonly points: THREE.Points;
  private count = 0;
  private data: Float32Array;
  private positions: THREE.BufferAttribute;
  private colours: THREE.BufferAttribute;
  private sizes: THREE.BufferAttribute;
  private geometry = new THREE.BufferGeometry();
  private uniforms = { uScale: { value: 600 } };

  constructor(private capacity: number) {
    this.data = new Float32Array(capacity * STRIDE);
    this.positions = new THREE.BufferAttribute(new Float32Array(capacity * 3), 3).setUsage(THREE.DynamicDrawUsage);
    this.colours = new THREE.BufferAttribute(new Float32Array(capacity * 4), 4).setUsage(THREE.DynamicDrawUsage);
    this.sizes = new THREE.BufferAttribute(new Float32Array(capacity), 1).setUsage(THREE.DynamicDrawUsage);
    this.geometry.setAttribute('position', this.positions);
    this.geometry.setAttribute('aColor', this.colours);
    this.geometry.setAttribute('aSize', this.sizes);
    this.points = new THREE.Points(this.geometry, new THREE.ShaderMaterial({
      uniforms: this.uniforms, vertexShader: VERTEX, fragmentShader: FRAGMENT,
      blending: THREE.AdditiveBlending, depthWrite: false, transparent: true,
    }));
    this.points.frustumCulled = false;
    this.points.renderOrder = 5;
  }

  emit(s: Spark): void {
    if (this.count >= this.capacity) return;
    const o = this.count * STRIDE;
    const d = this.data;
    d[o] = s.x; d[o + 1] = s.y; d[o + 2] = s.z;
    d[o + 3] = s.vx; d[o + 4] = s.vy; d[o + 5] = s.vz;
    d[o + 6] = s.life; d[o + 7] = s.life; d[o + 8] = s.size;
    d[o + 9] = s.r; d[o + 10] = s.g; d[o + 11] = s.b;
    d[o + 12] = s.lift ?? 0; d[o + 13] = s.drag ?? 0; d[o + 14] = s.trail ?? 0;
    this.count += 1;
  }

  /** The little shower when a lantern takes the flame. */
  kindle(x: number, y: number, z: number, amount = 16): void {
    for (let i = 0; i < amount; i += 1) {
      const a = Math.random() * 6.28;
      const v = 0.3 + Math.random() * 1.1;
      this.emit({ x, y, z, vx: Math.cos(a) * v, vy: 0.3 + Math.random() * 1.3, vz: Math.sin(a) * v, life: 0.8 + Math.random() * 1.1, size: 0.09 + Math.random() * 0.07, r: 2.2, g: 1.1, b: 0.35, lift: -0.4, drag: 1.1 });
    }
  }

  clear(): void { this.count = 0; }

  update(dt: number, viewHeight: number, fov: number): void {
    const d = this.data;
    const alive = this.count;
    let i = 0;
    while (i < this.count) {
      const o = i * STRIDE;
      d[o + 6] -= dt;
      if (d[o + 6] <= 0) {
        this.count -= 1;
        const last = this.count * STRIDE;
        if (last !== o) d.copyWithin(o, last, last + STRIDE);
        continue;
      }
      const drag = Math.exp(-d[o + 13] * dt);
      d[o + 3] *= drag;
      d[o + 4] = d[o + 4] * drag + d[o + 12] * dt;
      d[o + 5] *= drag;
      d[o] += d[o + 3] * dt;
      d[o + 1] += d[o + 4] * dt;
      d[o + 2] += d[o + 5] * dt;
      const t = d[o + 6] / d[o + 7];
      if (d[o + 14] > 0 && t > 0.25 && i < alive && Math.random() < dt * 14) {
        this.emit({ x: d[o], y: d[o + 1], z: d[o + 2], vx: 0, vy: 0, vz: 0, life: 0.5, size: d[o + 8] * 0.6, r: d[o + 9] * 0.4, g: d[o + 10] * 0.4, b: d[o + 11] * 0.4, lift: -1 });
      }
      this.positions.setXYZ(i, d[o], Math.max(0.05, d[o + 1]), d[o + 2]);
      this.colours.setXYZW(i, d[o + 9], d[o + 10], d[o + 11], Math.min(1, t * 2.2) * Math.min(1, (1 - t) * 12));
      this.sizes.setX(i, d[o + 8] * (0.5 + 0.5 * t));
      i += 1;
    }
    this.geometry.setDrawRange(0, this.count);
    this.positions.needsUpdate = true;
    this.colours.needsUpdate = true;
    this.sizes.needsUpdate = true;
    this.uniforms.uScale.value = viewHeight / (2 * Math.tan((fov * Math.PI) / 360));
  }
}

const SHOWS: Array<[number, number, number]> = [[2.6, 1.15, 0.35], [2.4, 0.5, 0.42], [0.7, 1.5, 2.6], [2.3, 1.9, 1.1], [0.8, 2.2, 1.2], [2.0, 0.7, 2.3]];

/** Fireworks from the barge. light is how bright the last burst still is, 0 to 1, and colour is its colour. */
export class Fireworks {
  light = 0;
  readonly colour = new THREE.Color();
  private shells: Array<{ x: number; y: number; z: number; rise: number; top: number; kind: number }> = [];

  constructor(private sparks: Sparks, private amount: number, private burstSound: (size: number, x: number, z: number) => void, private riseSound: (x: number, z: number) => void) {}

  /** spread is how far along the barge the shells go up, in metres. */
  launch(spread: number): void {
    this.shells.push({ x: BARGE.x + (Math.random() - 0.5) * 8, y: 1, z: BARGE.z + (Math.random() - 0.5) * spread, rise: 27, top: 32 + Math.random() * 20, kind: Math.floor(Math.random() * SHOWS.length) });
    const s = this.shells[this.shells.length - 1];
    this.riseSound(s.x, s.z);
  }

  clear(): void { this.shells = []; this.light = 0; }

  update(dt: number): void {
    this.light *= Math.exp(-dt * 2.6);
    for (let i = this.shells.length - 1; i >= 0; i -= 1) {
      const s = this.shells[i];
      s.rise = Math.max(7, s.rise - dt * 7);
      s.y += s.rise * dt;
      this.sparks.emit({ x: s.x, y: s.y, z: s.z, vx: (Math.random() - 0.5) * 0.6, vy: -1.5, vz: (Math.random() - 0.5) * 0.6, life: 0.8, size: 0.9, r: 1.6, g: 1, b: 0.5, lift: -2 });
      if (s.y < s.top) continue;
      this.shells.splice(i, 1);
      this.burst(s.x, s.y, s.z, s.kind);
    }
  }

  private burst(x: number, y: number, z: number, kind: number): void {
    const [r, g, b] = SHOWS[kind];
    const [r2, g2, b2] = SHOWS[(kind + 2) % SHOWS.length];
    const wide = 23 + Math.random() * 13;
    const willow = kind % 3 === 0;
    const ringed = kind % 3 === 1;
    for (let i = 0; i < this.amount; i += 1) {
      // Evenly over a ball, so the burst is round from every side.
      const up = 1 - (2 * (i + 0.5)) / this.amount;
      const a = i * 2.39996;
      const flat = Math.sqrt(1 - up * up);
      const inner = ringed && i % 3 === 0;
      const v = wide * (inner ? 0.55 : 0.94 + Math.random() * 0.12);
      this.sparks.emit({
        x, y, z, vx: Math.cos(a) * flat * v, vy: up * v, vz: Math.sin(a) * flat * v,
        life: (willow ? 3.4 : 2.4) * (0.8 + Math.random() * 0.4), size: willow ? 1.5 : 1.8, r: inner ? r2 : r, g: inner ? g2 : g, b: inner ? b2 : b,
        lift: willow ? -4.6 : -3, drag: willow ? 1.05 : 1.25, trail: willow || i % 4 === 0 ? 1 : 0,
      });
    }
    this.light = 1;
    this.colour.setRGB(r / 2.6, g / 2.6, b / 2.6);
    // A white flash at the heart of it.
    for (let i = 0; i < 5; i += 1) this.sparks.emit({ x, y, z, vx: 0, vy: 0, vz: 0, life: 0.22 + i * 0.05, size: 5 + i * 1.6, r: r + 0.6, g: g + 0.6, b: b + 0.6 });
    this.burstSound(wide / 36, x, z);
  }
}

/** Gulls: a few wheel over the bay by day and are gone by night. */
export class Gulls {
  private mesh: THREE.InstancedMesh;
  private birds: Array<{ radius: number; height: number; speed: number; from: number; x: number; z: number }> = [];
  private startle = 0;
  private matrix = new THREE.Matrix4();
  private turn = new THREE.Quaternion();
  private lean = new THREE.Euler();
  private at = new THREE.Vector3();
  private size = new THREE.Vector3();

  constructor(scene: THREE.Scene, material: THREE.Material) {
    const g = new THREE.BufferGeometry();
    // Two wings and a body, the wing tips moved up and down each frame.
    g.setAttribute('position', new THREE.Float32BufferAttribute([
      0, 0, 0.18, 0, 0, -0.14, -0.62, 0, -0.06, -0.62, 0, -0.06, 0, 0, -0.14, -0.6, 0, -0.14,
      0, 0, 0.18, 0.62, 0, -0.06, 0, 0, -0.14, 0.62, 0, -0.06, 0.6, 0, -0.14, 0, 0, -0.14,
      0, 0.05, 0.3, -0.07, 0, -0.05, 0.07, 0, -0.05, -0.07, 0, -0.05, 0, 0.02, -0.42, 0.07, 0, -0.05,
    ], 3));
    const count = g.attributes.position.count;
    g.setAttribute('normal', new THREE.Float32BufferAttribute(new Array<number>(count * 3).fill(0).map((_, i) => (i % 3 === 1 ? 1 : 0)), 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(new Array<number>(count * 2).fill(0.4), 2));
    g.setAttribute('color', new THREE.Float32BufferAttribute(new Array<number>(count * 3).fill(0.94), 3));
    this.mesh = new THREE.InstancedMesh(g, material, 9);
    this.mesh.frustumCulled = false;
    for (let i = 0; i < 9; i += 1) this.birds.push({ radius: 8 + i * 3.4, height: 9 + (i * 5) % 11, speed: (0.32 + (i % 4) * 0.06) * (i % 2 ? 1 : -1), from: i * 1.9, x: i % 3 === 0 ? -48 : i % 3 === 1 ? 14 : 26, z: i % 3 === 0 ? 30 : i % 3 === 1 ? 42 : -34 });
    scene.add(this.mesh);
  }

  scatter(): void { this.startle = 1; }

  update(dt: number, time: number, night: number): void {
    this.mesh.visible = night < 0.6;
    if (!this.mesh.visible) return;
    this.startle = Math.max(0, this.startle - dt * 0.25);
    const position = this.mesh.geometry.attributes.position;
    const beat = Math.sin(time * 7.5) * (0.12 + this.startle * 0.2) + 0.1;
    for (let i = 0; i < 12; i += 1) if (Math.abs(position.getX(i)) > 0.5) position.setY(i, beat);
    position.needsUpdate = true;
    this.birds.forEach((b, i) => {
      const a = b.from + time * b.speed;
      const r = b.radius + this.startle * 6;
      const away = night * 60;
      this.at.set(b.x + Math.cos(a) * r - away, b.height + Math.sin(time * 0.4 + i) * 1.4 + this.startle * 4 + night * 20, b.z + Math.sin(a) * r);
      this.turn.setFromEuler(this.lean.set(0, b.speed > 0 ? -a : -a + Math.PI, b.speed > 0 ? 0.3 : -0.3, 'YXZ'));
      this.mesh.setMatrixAt(i, this.matrix.compose(this.at, this.turn, this.size.setScalar(1.25)));
    });
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}
