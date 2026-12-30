// The ferry: the boat itself, and how it handles. It is slow to start and slow
// to stop, and it never comes to harm.
import * as THREE from 'three';
import { Builder, type Materials, place } from './builder';
import { glowMaterial, lanternGeometry } from './lanterns';
import { clamp, keepAfloat, swell, turnTo } from './map';
import { Person } from './people';

/** Half the width of a hull at t, from -1 at the stern to 1 at the bow. */
const halfWidth = (t: number, beam: number): number => beam * (t < 0 ? 1 - Math.pow(-t, 2.6) * 0.38 : Math.pow(1 - Math.pow(t, 2.3), 0.72));
const sheer = (t: number): number => 0.52 + Math.pow(Math.abs(t), 2.4) * (t > 0 ? 0.62 : 0.34);

/** A clinker hull. The waterline is at y 0 and the bow at +z. */
export function hullGeometry(length: number, beam: number): THREE.BufferGeometry {
  const along = 22;
  const around = 14;
  const positions: number[] = [];
  const index: number[] = [];
  for (let i = 0; i <= along; i += 1) {
    const t = (i / along) * 2 - 1;
    const w = Math.max(0.02, halfWidth(t, beam));
    const top = sheer(t);
    const keel = -0.42 + Math.pow(Math.abs(t), 4) * 0.34;
    for (let j = 0; j <= around; j += 1) {
      const s = (j / around) * 2 - 1;
      const u = Math.abs(s);
      const x = Math.sign(s) * w * Math.pow(Math.sin((u * Math.PI) / 2), 0.62);
      // A small step at each strake.
      const lap = (u * 5) % 1 * 0.018;
      positions.push(x + Math.sign(s) * lap, keel + (top - keel) * Math.pow(u, 1.9), (t * length) / 2 + (t > 0.9 ? (u - 0.5) * 0.3 : 0));
    }
  }
  for (let i = 0; i < along; i += 1) {
    for (let j = 0; j < around; j += 1) {
      const a = i * (around + 1) + j;
      index.push(a, a + around + 1, a + 1, a + 1, a + around + 1, a + around + 2);
    }
  }
  // The flat stern.
  const first = positions.length / 3;
  positions.push(0, 0.3, -length / 2);
  for (let j = 0; j < around; j += 1) index.push(first, j, j + 1);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  g.setIndex(index);
  g.computeVertexNormals();
  return g;
}

export function addHull(b: Builder, length: number, beam: number, colour: number, trim: number, where: THREE.Matrix4 = new THREE.Matrix4()): void {
  b.add('wood', hullGeometry(length, beam), colour, where);
  const deck = new THREE.Shape();
  const outline: THREE.Vector2[] = [];
  for (let i = 0; i <= 16; i += 1) { const t = (i / 16) * 1.9 - 0.95; outline.push(new THREE.Vector2(halfWidth(t, beam) * 0.93, (-t * length) / 2)); }
  for (let i = 16; i >= 0; i -= 1) outline.push(new THREE.Vector2(-outline[i].x, outline[i].y));
  deck.setFromPoints(outline);
  b.add('wood', new THREE.ShapeGeometry(deck).rotateX(-Math.PI / 2).translate(0, 0.16, 0), 0xb98a58, where);
  for (const side of [-1, 1]) {
    const points: THREE.Vector3[] = [];
    for (let i = 0; i <= 14; i += 1) { const t = (i / 14) * 2 - 1; points.push(new THREE.Vector3(side * (halfWidth(t, beam) + 0.03), sheer(t) + 0.02, (t * length) / 2 + (t > 0.9 ? 0.15 : 0))); }
    b.add('wood', new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), 26, 0.055, 6), trim, where);
  }
}

const LENGTH = 7.4;
const BEAM = 1.22;
/** Where passengers sit, in the boat's own measure, and which way they face. */
export const SEATS = [
  { x: -0.62, z: 0.75, turn: Math.PI / 2 }, { x: 0.62, z: 0.75, turn: -Math.PI / 2 },
  { x: -0.62, z: -0.35, turn: Math.PI / 2 }, { x: 0.62, z: -0.35, turn: -Math.PI / 2 },
];
export const DECK_Y = 0.2;
export const CRATE_PLACE = new THREE.Vector3(0, 0.36, 1.85);
export const BASKET_PLACE = new THREE.Vector3(0, 0.5, -0.9);
export const KETTLE_PLACE = new THREE.Vector3(0, 0.72, 0.5);
export const FERRY_RADIUS = 1.2;
export const TOP_SPEED = 8.4;

export class Ferry {
  readonly group = new THREE.Group();
  readonly lampAt = new THREE.Vector3();
  /** Where the hull last met a bank, a jetty or a buoy. */
  readonly touched = new THREE.Vector3();
  x = 0;
  z = 0;
  heading = 0;
  speed = 0;
  /** Set while the ferry is being brought in, or lies at a jetty. */
  berth: { x: number; z: number; heading: number } | null = null;
  settled = false;
  private turning = 0;
  private roll = 0;
  private pitch = 0;
  private effort = 0;
  private tilt = new THREE.Group();
  private oar = new THREE.Group();
  private bell = new THREE.Group();
  private bellSwing = 0;
  private bellSpeed = 0;
  private pilot: Person;
  private glow: THREE.InstancedBufferAttribute;
  private lampLevel = 0;
  /** The net on its pole. swing runs from 1 to 0 as it goes over the side and back. */
  private net = new THREE.Group();
  private swing = 0;
  private netSide = 1;
  private resting = 0;
  private flare = 0;
  private cargo: Array<{ group: THREE.Group; kind: 'pod' | 'candle' | 'tea'; place: number; size: number; speed: number }> = [];
  private aboard = { pods: 0, candles: 0, tea: false };

  constructor(materials: Materials) {
    const b = new Builder();
    addHull(b, LENGTH, BEAM, 0x8a5230, 0xd9b070);
    // Ribs, benches, and a chest at the stern.
    for (const z of [-2.2, -1.2, -0.2, 0.8, 1.8]) b.box('wood', 2.0, 0.07, 0.09, 0, 0.19, z, 0x7a4c2c);
    for (const side of [-1, 1]) {
      b.box('wood', 0.42, 0.07, 2.5, side * 0.72, 0.5, 0.2, 0xc99a63);
      for (const z of [-0.9, 0.2, 1.3]) b.box('wood', 0.3, 0.3, 0.08, side * 0.74, 0.32, z, 0x8b5c37);
    }
    b.box('wood', 1.3, 0.34, 0.5, 0, 0.36, -1.75, 0x6f452a);
    b.box('brass', 0.16, 0.12, 0.03, 0, 0.42, -1.49, 0xe0b45a);
    // Mast, bow post and stern post, for the lanterns.
    b.post('wood', 0.045, 0.07, 3.1, 0, 1.7, 1.25, 0x9a6b40);
    b.box('wood', 0.9, 0.06, 0.06, 0, 2.95, 1.25, 0x9a6b40);
    b.post('wood', 0.04, 0.05, 1.25, 0, 1.55, 3.42, 0x9a6b40);
    b.post('wood', 0.04, 0.05, 2.2, 0.5, 1.5, -3.2, 0x9a6b40);
    // The bell's arch, just forward of the mast.
    b.box('wood', 0.07, 0.9, 0.07, -0.3, 0.6, 2.62, 0x7a4c2c);
    b.box('wood', 0.07, 0.9, 0.07, 0.3, 0.6, 2.62, 0x7a4c2c);
    b.box('wood', 0.78, 0.08, 0.1, 0, 1.08, 2.62, 0x7a4c2c);
    // Coiled rope and a painted name board.
    b.add('cloth', new THREE.TorusGeometry(0.2, 0.045, 6, 14), 0xd8c39a, place(-0.55, 0.23, -2.35, 0, 1, 1, 1, Math.PI / 2));
    b.add('cloth', new THREE.TorusGeometry(0.16, 0.045, 6, 14), 0xd8c39a, place(-0.55, 0.3, -2.35, 0, 1, 1, 1, Math.PI / 2));
    b.box('plaster', 1.1, 0.2, 0.04, 0, 0.55, -3.74, 0x2f5a6a);
    const cord = (from: THREE.Vector3, to: THREE.Vector3, sag: number): THREE.Vector3[] => {
      const out: THREE.Vector3[] = [];
      for (let i = 0; i <= 8; i += 1) { const t = i / 8; out.push(new THREE.Vector3().lerpVectors(from, to, t).add(new THREE.Vector3(0, -sag * 4 * t * (1 - t), 0))); }
      for (let i = 0; i < 8; i += 1) b.bar('wood', out[i], out[i + 1], 0.012, 0x3b2b22, 3);
      return out;
    };
    const fore = cord(new THREE.Vector3(0, 3.2, 1.25), new THREE.Vector3(0, 2.15, 3.42), 0.14);
    const aft = cord(new THREE.Vector3(0, 3.2, 1.25), new THREE.Vector3(0.5, 2.55, -3.2), 0.32);
    b.build(materials, this.tilt);

    const small = [fore[3], fore[6], aft[2], aft[4], aft[6]];
    const geometry = lanternGeometry();
    this.glow = new THREE.InstancedBufferAttribute(new Float32Array((small.length + 1) * 3), 3);
    geometry.setAttribute('aGlow', this.glow);
    const lanterns = new THREE.InstancedMesh(geometry, glowMaterial({ roughness: 0.8, vertexColors: true }), small.length + 1);
    small.forEach((p, i) => lanterns.setMatrixAt(i, place(p.x, p.y, p.z, i, 0.5)));
    lanterns.setMatrixAt(small.length, place(0.42, 2.92, 1.25, 0, 0.85));
    for (let i = 0; i <= small.length; i += 1) lanterns.setColorAt(i, new THREE.Color(i % 2 ? 0xffc27a : 0xff9a55));
    lanterns.frustumCulled = false;
    this.tilt.add(lanterns);

    const bellMaker = new Builder();
    const profile = [[0.0, 0.0], [0.07, -0.01], [0.1, -0.06], [0.12, -0.18], [0.17, -0.27], [0.19, -0.3], [0.16, -0.3]].map(([r, y]) => new THREE.Vector2(r, y));
    bellMaker.add('brass', new THREE.LatheGeometry(profile, 18), 0xf0b94e);
    bellMaker.add('brass', new THREE.SphereGeometry(0.045, 8, 6), 0xb8862e, place(0, -0.32, 0));
    bellMaker.build(materials, this.bell);
    this.bell.position.set(0, 1.03, 2.62);
    this.tilt.add(this.bell);

    const oarMaker = new Builder();
    oarMaker.bar('wood', new THREE.Vector3(0, 0.75, 1.0), new THREE.Vector3(0, -0.75, -1.9), 0.04, 0xc99a63, 6);
    oarMaker.box('wood', 0.24, 0.05, 1.0, 0, -0.78, -1.95, 0xa8763f, 0, -0.48);
    oarMaker.build(materials, this.oar);
    this.oar.position.set(-0.25, 0.92, -3.35);
    this.tilt.add(this.oar);

    this.stow(materials);
    this.pilot = new Person(materials, { coat: 0x2f5a6a, hat: 0xd8c39a, hatKind: 'straw', size: 1 }, 1);
    this.pilot.group.position.set(-0.2, DECK_Y, -2.75);
    this.tilt.add(this.pilot.group);
    this.group.add(this.tilt);
  }

  /** The net, and the places where pods, candles and the teapot are kept. */
  private stow(materials: Materials): void {
    const n = new Builder();
    n.bar('wood', new THREE.Vector3(0, -0.4, 0), new THREE.Vector3(0, 2.3, 0), 0.028, 0xc99a63, 6);
    n.add('wood', new THREE.TorusGeometry(0.3, 0.022, 6, 18), 0x8b5c37, place(0, 2.6, 0));
    n.add('cloth', new THREE.ConeGeometry(0.29, 0.5, 12, 3, true), 0xe9dfc6, place(0, 2.6, -0.24, 0, 1, 1, 1, -Math.PI / 2));
    n.build(materials, this.net);
    this.net.position.set(0.78, 0.62, -2.35);
    this.tilt.add(this.net);
    const basket = new Builder();
    basket.add('wood', new THREE.CylinderGeometry(0.36, 0.28, 0.24, 14, 1, true), 0xb58a5c, place(0, 0.32, -0.9));
    basket.add('wood', new THREE.TorusGeometry(0.36, 0.03, 6, 16), 0x8b5c37, place(0, 0.44, -0.9, 0, 1, 1, 1, Math.PI / 2));
    basket.build(materials, this.tilt);
    const keep = (kind: 'pod' | 'candle' | 'tea', index: number, x: number, y: number, z: number, fill: (b: Builder) => void): void => {
      const b = new Builder();
      fill(b);
      const group = new THREE.Group();
      b.build(materials, group, false);
      group.position.set(x, y, z);
      group.visible = false;
      this.tilt.add(group);
      this.cargo.push({ group, kind, place: index, size: 0, speed: 0 });
    };
    for (let i = 0; i < 5; i += 1) {
      const a = i * 1.257;
      keep('pod', i, i === 4 ? 0 : Math.cos(a) * 0.19, i === 4 ? 0.52 : 0.42, -0.9 + (i === 4 ? 0 : Math.sin(a) * 0.19), (b) => {
        b.add('leaf', new THREE.SphereGeometry(0.1, 10, 8), 0x7fae62, place(0, 0, 0, 0, 1, 0.8, 1));
        b.add('leaf', new THREE.ConeGeometry(0.075, 0.2, 8), 0xffc9cf, place(0, 0.12, 0));
      });
    }
    for (let i = 0; i < 6; i += 1) keep('candle', i, -0.5 + i * 0.2, 0.54, -1.75, (b) => {
      b.post('plaster', 0.045, 0.05, 0.2, 0, 0.1, 0, 0xf6ead2, 9);
      b.post('plaster', 0.08, 0.08, 0.025, 0, 0.012, 0, 0xd9a94a, 10);
    });
    keep('tea', 0, 0, 0.22, 0.35, (b) => {
      b.box('wood', 0.5, 0.12, 0.4, 0, 0.06, 0, 0x8b5c37);
      b.add('stone', new THREE.SphereGeometry(0.15, 14, 10), 0x46606a, place(0, 0.26, 0, 0, 1, 0.85, 1));
      b.add('stone', new THREE.TorusGeometry(0.11, 0.016, 5, 12, Math.PI), 0x3a4a52, place(0, 0.34, 0));
      b.add('stone', new THREE.CylinderGeometry(0.02, 0.035, 0.16, 7), 0x46606a, place(0, 0.29, 0.17, 0, 1, 1, 1, 0.9));
      for (const s of [-1, 1]) b.post('plaster', 0.045, 0.035, 0.06, s * 0.19, 0.15, 0.1, 0xf4ead9, 9);
    });
  }

  /** What is aboard. New things pop into their places. */
  carry(pods: number, candles: number, tea: boolean): void { this.aboard = { pods, candles, tea }; }

  ring(): void { this.bellSpeed = 9; this.flare = 1; }

  /** The net goes over the side the given place is on. */
  dip(x: number, z: number): void {
    const across = (x - this.x) * Math.cos(this.heading) - (z - this.z) * Math.sin(this.heading);
    this.netSide = across >= 0 ? 1 : -1;
    this.swing = 1;
  }
  get dipping(): boolean { return this.swing > 0.3; }

  /** Holds the oar still in the water, which brings the ferry to a stop. */
  rest(): void { this.resting = 1.3; }

  /** A tug on the mooring rope. */
  tug(): void { this.roll += 0.09; }

  /** Puts the ferry down somewhere, at rest. */
  putAt(x: number, z: number, heading: number): void {
    this.x = x; this.z = z; this.heading = heading;
    this.speed = 0; this.turning = 0; this.roll = 0; this.pitch = 0; this.effort = 0;
    this.berth = null;
    this.settled = false;
  }

  /** Starts bringing the ferry alongside, whichever way round it is nearer to. */
  bringIn(x: number, z: number, heading: number): void {
    const other = heading + Math.PI;
    this.berth = { x, z, heading: Math.abs(turnTo(heading, this.heading)) < Math.abs(turnTo(other, this.heading)) ? heading : other };
    this.settled = false;
  }

  /** One step. ahead and turn are -1 to 1. Returns how hard the ferry nudged something, 0 for not at all. */
  steer(dt: number, ahead: number, turn: number): number {
    if (this.berth) {
      const pull = 1 - Math.exp(-dt * 1.7);
      const dx = this.berth.x - this.x;
      const dz = this.berth.z - this.z;
      this.x += dx * pull;
      this.z += dz * pull;
      this.heading += turnTo(this.berth.heading, this.heading) * pull;
      this.speed *= Math.exp(-dt * 2.4);
      this.turning *= Math.exp(-dt * 3);
      this.effort *= Math.exp(-dt * 3);
      this.settled = Math.hypot(dx, dz) < 0.45;
      return 0;
    }
    this.resting = Math.max(0, this.resting - dt);
    if (Math.abs(ahead) > 0.3 && this.resting < 0.8) this.resting = 0;
    const want = this.resting > 0 ? 0 : ahead > 0 ? ahead * TOP_SPEED : ahead * 3.2;
    const rate = this.resting > 0 ? 2.6 : Math.abs(ahead) > 0.05 ? 1.05 : 0.34;
    this.speed += (want - this.speed) * (1 - Math.exp(-dt * rate));
    // The oar can turn the ferry on the spot, but it answers better under way.
    const bite = 0.55 + 0.45 * clamp(Math.abs(this.speed) / 4, 0, 1);
    this.turning += (-turn * 1.08 * bite - this.turning) * (1 - Math.exp(-dt * 3.2));
    this.heading += this.turning * dt;
    this.effort += (Math.max(Math.abs(ahead), Math.abs(turn) * 0.6) - this.effort) * Math.min(1, dt * 4);
    this.x += Math.sin(this.heading) * this.speed * dt;
    this.z += Math.cos(this.heading) * this.speed * dt;
    let nudged = 0;
    let hardest = 0;
    for (const end of [1.7, -1.7]) {
      const p = { x: this.x + Math.sin(this.heading) * end, z: this.z + Math.cos(this.heading) * end };
      const px = p.x;
      const pz = p.z;
      const moved = keepAfloat(p, FERRY_RADIUS);
      if (moved > 0) {
        this.x += p.x - px;
        this.z += p.z - pz;
        nudged = Math.max(nudged, moved);
        // Where the planks touched: on the far side of the hull from the way it was pushed.
        const push = Math.hypot(p.x - px, p.z - pz);
        if (push > hardest) { hardest = push; this.touched.set(px - ((p.x - px) / push) * FERRY_RADIUS, 0, pz - ((p.z - pz) / push) * FERRY_RADIUS); }
      }
    }
    if (nudged > 0) this.speed *= Math.exp(-dt * 3.5);
    return nudged;
  }

  /** Moves the model: the swell, the lean into a turn, the oar, the bell, the lanterns. */
  animate(dt: number, time: number, dusk: number, steady: boolean): void {
    const calm = steady ? 0.35 : 1;
    const fx = Math.sin(this.heading);
    const fz = Math.cos(this.heading);
    const bow = swell(this.x + fx * 3, this.z + fz * 3, time);
    const stern = swell(this.x - fx * 3, this.z - fz * 3, time);
    const port = swell(this.x + fz, this.z - fx, time);
    const starboard = swell(this.x - fz, this.z + fx, time);
    const wantPitch = ((stern - bow) * 0.3 - clamp(this.speed, -3, 8) * 0.005) * calm;
    const wantRoll = ((port - starboard) * 0.55 - this.turning * this.speed * 0.014 + Math.sin(time * 2.6) * 0.018 * this.effort) * calm;
    this.pitch += (wantPitch - this.pitch) * Math.min(1, dt * 3);
    this.roll += (wantRoll - this.roll) * Math.min(1, dt * 3);
    this.group.position.set(this.x, (bow + stern) * 0.5 * calm, this.z);
    this.group.rotation.y = this.heading;
    this.tilt.rotation.set(this.pitch, 0, this.roll);

    this.oar.rotation.set(Math.cos(time * 5.2) * 0.05 * this.effort, Math.sin(time * 2.6) * 0.42 * this.effort + this.turning * 0.5, Math.cos(time * 2.6) * 0.4 * this.effort);
    this.pilot.pose(dt, time, false, 0, false);
    this.pilot.hold(time, this.effort);

    this.bellSpeed += (-this.bellSwing * 46 - this.bellSpeed * 1.5) * dt;
    this.bellSwing += this.bellSpeed * dt;
    this.bell.rotation.x = clamp(this.bellSwing, -0.8, 0.8);

    this.swing = Math.max(0, this.swing - dt / 0.85);
    const over = Math.sin(Math.PI * Math.min(1, 1 - this.swing)) * (this.swing > 0 ? 1 : 0);
    this.net.position.x += (this.netSide * 0.78 - this.net.position.x) * Math.min(1, dt * 16);
    this.net.rotation.set(-0.34 + over * 0.5, 0, -this.netSide * (0.06 + over * 1.85));
    for (const c of this.cargo) {
      const has = c.kind === 'tea' ? this.aboard.tea : c.place < (c.kind === 'pod' ? this.aboard.pods : this.aboard.candles);
      // A small spring, so each thing lands with a bounce.
      c.speed += ((has ? 1 : 0) - c.size) * 190 * dt - c.speed * Math.min(1, 13 * dt);
      c.size = clamp(c.size + c.speed * dt, 0, 1.5);
      c.group.visible = has || c.size > 0.04;
      c.group.scale.setScalar(Math.max(0.02, c.size));
    }
    this.flare = Math.max(0, this.flare - dt * 0.8);
    this.lampLevel += (dusk - this.lampLevel) * Math.min(1, dt * 1.5);
    for (let i = 0; i < this.glow.count; i += 1) {
      const g = (this.lampLevel * 1.7 + this.flare * (steady ? 0.3 : 1.1)) * (0.93 + 0.07 * Math.sin(time * 6 + i * 2));
      this.glow.setXYZ(i, g, g * 0.5, g * 0.17);
    }
    this.glow.needsUpdate = true;
    this.group.updateMatrixWorld(true);
    this.lampAt.set(0.42, 2.95, 1.0).applyMatrix4(this.tilt.matrixWorld);
  }

  /** A place in the boat, as a place in the world. */
  toWorld(p: THREE.Vector3): THREE.Vector3 { return p.applyMatrix4(this.tilt.matrixWorld); }
}
