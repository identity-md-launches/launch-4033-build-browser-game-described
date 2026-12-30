// The place itself: the land around the bay, the town on its quay, the four
// jetties, the teahouse, the boatyard, the lighthouse, and the boats at rest.
// Built once, when the game starts.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { Builder, lumpGeometry, type Materials, place, roofGeometry, steadyNormals, surfaceMaterial } from './builder';
import { addHull } from './ferry';
import { glowMaterial, Lanterns } from './lanterns';
import {
  BUOYS, BARGE, BOATYARD, DECK, JETTIES, type Jetty, LIGHTHOUSE, MARKET, PLATFORM, QUAY, STEPS, TAU, TEAHOUSE,
  clamp, groundAt, heightAt, mix, noise, onJetty, shoreRadius, smooth, swell, townAt, turnTo,
} from './map';
import { Person } from './people';
import { Shade, SHADE_REACH } from './shade';
import { groundSurface, makeRng, plasterSurface } from './textures';

/** Groups of lanterns. 0 to 3 are the jetties, in the order of JETTIES. */
export const GROUP = { stalls: 4, beacon: 5, town: 6, last: 7, buoys: 10 };

export interface Harbour {
  materials: Materials;
  lanterns: Lanterns;
  /** Where the lantern of each jetty stands, for sparks and markers. */
  crateAt: THREE.Vector3;
  lastAt: THREE.Vector3;
  lampAt: THREE.Vector3;
  buoyAt: THREE.Vector3[];
  /** Where smoke rises from. */
  chimneys: THREE.Vector3[];
  /** What stands where, seen from above, for the ground and the water to darken under it. */
  shade: THREE.Texture;
  /** Turn the lighthouse on or off, or let its lamp blink. */
  beacon: { lit: boolean; blinking: boolean };
  reset(): void;
  update(dt: number, time: number, hour: number, night: number): void;
}

const WALLS = [0xf3e6cf, 0xe9cfa8, 0xdfe3df, 0xe8b99a, 0xf0dcb8, 0xcfdbe0, 0xe2a98a, 0xf4ead9];
const ROOFS = [0xa8563a, 0x8c4a38, 0x5c6770, 0xb5643f, 0x71564a];
const TIMBER = 0x6a4a34;
const POST = 0x7d5a3c;

interface Pane { matrix: THREE.Matrix4; from: number; warm: number; big: boolean }

export function buildHarbour(kit: Kit, scene: THREE.Scene, materials: Materials): Harbour {
  const rand = makeRng(2024);
  const b = new Builder();
  const lanterns = new Lanterns();
  const panes: Pane[] = [];
  const v = (x: number, y: number, z: number): THREE.Vector3 => new THREE.Vector3(x, y, z);
  const shade = new Shade(kit);
  const chimneys: THREE.Vector3[] = [];

  // ---- the land ------------------------------------------------------------
  const rings = [-18, -11, -7, -4, -2.4, -1.2, -0.3, 0.12, 0.5, 1.1, 2, 3.4, 5, 7.5, 10, 12.6, 15.5, 19, 23, 28, 34, 41, 49, 58, 69, 83, 100, 122, 150, 190, 250];
  const around = 256;
  const positions: number[] = [];
  const uvs: number[] = [];
  const colours: number[] = [];
  const index: number[] = [];
  const grass = new THREE.Color(0x7f9a4e);
  const dry = new THREE.Color(0xb7a65e);
  const sand = new THREE.Color(0xdcc391);
  const stone = new THREE.Color(0x9a9489);
  const paving = new THREE.Color(0xb5a88f);
  const wood = new THREE.Color(0x4f6d3d);
  const mixed = new THREE.Color();
  for (let i = 0; i <= around; i += 1) {
    const angle = (i / around) * TAU - Math.PI;
    for (const inland of rings) {
      const r = shoreRadius(angle) + inland;
      const x = Math.cos(angle) * r;
      const z = Math.sin(angle) * r;
      const h = groundAt(angle, inland, x, z);
      positions.push(x, h, z);
      uvs.push(x / 9, z / 9);
      const town = townAt(angle);
      const arm = 1 - smooth(0.62, 0.95, Math.abs(turnTo(angle, Math.PI)));
      mixed.copy(grass).lerp(dry, clamp(noise(x / 11 + 40, z / 11) * 1.5 - 0.35, 0, 1));
      mixed.lerp(wood, smooth(22, 70, inland) * clamp(noise(x / 24, z / 24 + 8) * 1.6 - 0.2, 0, 1));
      mixed.lerp(sand, 1 - smooth(4, 8.5, inland + noise(x / 4, z / 4) * 3));
      mixed.lerp(paving, town * (1 - smooth(13, 17, inland)));
      mixed.lerp(stone, arm * clamp(noise(x / 6, z / 6) * 1.7 - 0.25, 0, 0.95));
      colours.push(mixed.r, mixed.g, mixed.b);
    }
  }
  const row = rings.length;
  for (let i = 0; i < around; i += 1) for (let j = 0; j < row - 1; j += 1) {
    const a = i * row + j;
    index.push(a, a + row, a + 1, a + 1, a + row, a + row + 1);
  }
  const land = new THREE.BufferGeometry();
  land.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  land.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  land.setAttribute('color', new THREE.Float32BufferAttribute(colours, 3));
  land.setIndex(index);
  land.computeVertexNormals();
  const soil = groundSurface(kit);
  const earth = surfaceMaterial({ map: soil.map, bumpMap: soil.bump, bumpScale: 1.5, roughness: 0.97, vertexColors: true, side: THREE.DoubleSide });
  earth.onBeforeCompile = (shader) => {
    shader.uniforms.uShade = { value: shade.texture };
    shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vStood;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvStood = position.xz;');
    shader.fragmentShader = steadyNormals(shader.fragmentShader)
      .replace('#include <common>', '#include <common>\nuniform sampler2D uShade;\nvarying vec2 vStood;')
      // The same ground seen large as well as small, so its pattern does not repeat across a hill.
      .replace('#include <map_fragment>', `#include <map_fragment>\ndiffuseColor.rgb *= 0.72 + 0.56 * texture2D(map, vMapUv * 0.137 + 0.31).g;\ndiffuseColor.rgb *= texture2D(uShade, vStood / ${(SHADE_REACH * 2).toFixed(1)} + 0.5).r;`);
  };
  earth.customProgramCacheKey = () => 'earth';
  const ground = new THREE.Mesh(land, earth);
  ground.receiveShadow = true;
  scene.add(ground);

  const spot = (angle: number, inland: number): { x: number; z: number; y: number } => {
    const r = shoreRadius(angle) + inland;
    const x = Math.cos(angle) * r;
    const z = Math.sin(angle) * r;
    return { x, z, y: heightAt(x, z) };
  };
  const clearOfJetties = (angle: number, metres: number): boolean => JETTIES.every((j) => Math.abs(turnTo(angle, j.angle)) * 78 > metres);

  // ---- the quay wall, its bollards and its lantern posts -------------------
  const postTops: THREE.Vector3[] = [];
  for (let i = 0; i < 60; i += 1) {
    const angle = 0.92 - 1.06 + (i / 59) * 2.12;
    const p = spot(angle, 0.3);
    const next = spot(angle + 0.018, 0.3);
    const ry = Math.atan2(-(next.z - p.z), next.x - p.x);
    b.box('stone', 3.1, 2.3, 0.9, p.x, QUAY - 1.12, p.z, 0xa79f91, ry);
    b.box('stone', 3.1, 0.16, 1.15, p.x, QUAY + 0.06, p.z, 0xc4baa6, ry);
    if (i % 3 === 1 && clearOfJetties(angle, 4)) {
      const q = spot(angle, 1.5);
      b.post('wood', 0.06, 0.09, 3.5, q.x, QUAY + 1.7, q.z, POST, 6);
      postTops.push(v(q.x, QUAY + 3.35, q.z));
    } else if (i % 3 === 0 && clearOfJetties(angle, 4)) {
      const q = spot(angle, 0.75);
      b.post('stone', 0.17, 0.2, 0.5, q.x, QUAY + 0.38, q.z, 0x54524f);
      b.post('stone', 0.23, 0.2, 0.1, q.x, QUAY + 0.64, q.z, 0x54524f);
    }
  }
  for (let i = 0; i < postTops.length - 1; i += 1) {
    if (postTops[i].distanceTo(postTops[i + 1]) < 13) lanterns.string(b, postTops[i], postTops[i + 1], 4, 0.55, GROUP.town, 0.85);
  }

  // ---- houses --------------------------------------------------------------
  const house = (x: number, y: number, z: number, turn: number, w: number, d: number, floors: number, wall: number, roof: number, awning: number | null): void => {
    const h = floors * 2.65;
    b.frame.copy(place(x, y, z, turn));
    b.box('stone', w + 0.25, 4, d + 0.25, 0, -1.65, 0, 0x8f887c);
    b.box('plaster', w, h, d, 0, h / 2 + 0.3, 0, wall);
    b.add('tile', roofGeometry(w + 0.9, d * 0.42, d + 1.1), roof, place(0, h + 0.28, 0));
    b.add('plaster', roofGeometry(w - 0.02, d * 0.36, d - 0.02), wall, place(0, h + 0.3, 0));
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) b.box('wood', 0.2, h, 0.2, sx * (w / 2 - 0.04), h / 2 + 0.3, sz * (d / 2 - 0.04), TIMBER);
    for (let f = 0; f <= floors; f += 1) b.box('wood', w + 0.12, 0.17, 0.12, 0, f * 2.65 + 0.3, d / 2 + 0.03, TIMBER);
    shade.slab(x, z, w + 0.5, d + 0.7, turn, 0.62, 1.7);
    if (rand() < 0.7) {
      if (rand() < 0.36) chimneys.push(v(w * 0.28, h + d * 0.36 + 1, -d * 0.12).applyMatrix4(b.frame));
      b.box('stone', 0.6, 1.7, 0.6, w * 0.28, h + d * 0.36, -d * 0.12, 0x9a7a68);
      b.box('stone', 0.75, 0.14, 0.75, w * 0.28, h + d * 0.36 + 0.86, -d * 0.12, 0x7b6256);
    }
    const across = Math.max(2, Math.floor(w / 1.75));
    const door = Math.floor(rand() * across);
    for (let f = 0; f < floors; f += 1) {
      for (let i = 0; i < across; i += 1) {
        const px = (i - (across - 1) / 2) * (w / across);
        const py = f * 2.65 + 1.72;
        if (f === 0 && i === door) {
          b.box('wood', 1.0, 2.0, 0.1, px, 1.3, d / 2 + 0.04, [0x3f6b6a, 0x8c3f34, 0x4d5b39, 0x36506e][Math.floor(rand() * 4)]);
          b.box('stone', 1.3, 0.2, 0.7, px, 0.26, d / 2 + 0.3, 0xa79f91);
          continue;
        }
        b.box('wood', 1.02, 1.3, 0.1, px, py, d / 2 + 0.02, 0xefe4cd);
        b.box('wood', 1.2, 0.09, 0.26, px, py - 0.68, d / 2 + 0.1, TIMBER);
        if (f > 0 && rand() < 0.5) for (const s of [-1, 1]) b.box('wood', 0.36, 1.25, 0.06, px + s * 0.7, py, d / 2 + 0.06, 0x4e7371);
        if (f > 0 && rand() < 0.35) b.add('leaf', lumpGeometry(1, 0.2, i + f, false), rand() < 0.5 ? 0xc96f6a : 0x7d9a55, place(px, py - 0.52, d / 2 + 0.26, 0, 0.5, 0.2, 0.18));
        panes.push({ matrix: b.frame.clone().multiply(place(px, py, d / 2 + 0.09)), from: 88 + rand() * 120, warm: rand(), big: false });
      }
    }
    for (const s of [-1, 1]) if (rand() < 0.75) {
      const py = (floors - 1) * 2.65 + 1.72;
      b.box('wood', 0.1, 1.3, 1.02, s * (w / 2 + 0.02), py, 0, 0xefe4cd);
      panes.push({ matrix: b.frame.clone().multiply(place(s * (w / 2 + 0.09), py, 0, s * Math.PI / 2)), from: 95 + rand() * 120, warm: rand(), big: false });
    }
    if (awning !== null) {
      for (let i = 0; i < 8; i += 1) b.box('cloth', (w - 0.4) / 8, 0.05, 1.7, (i - 3.5) * ((w - 0.4) / 8), 2.72, d / 2 + 0.85, i % 2 ? 0xf3e8d2 : awning, 0, 0.3);
    }
    b.frame.identity();
  };
  const awnings: Array<number | null> = [0xb5503c, null, 0x3f7f7a, null, 0xd79a3e, null];
  const rowsOf: Array<[number, number, number]> = [[8.6, 8.4, 0], [19, 9.4, 0.05], [30.5, 10.6, 0.0], [43, 13, 0.07]];
  rowsOf.forEach(([inland, gap, shift], level) => {
    let angle = 0.92 - 0.98 + shift;
    let n = level;
    while (angle < 0.92 + 1.0) {
      const p = spot(angle, inland);
      const floors = level === 0 ? 2 + (n % 3 === 0 ? 1 : 0) : 1 + Math.floor(rand() * 2.4);
      if (level > 0 || clearOfJetties(angle, 6.2)) {
        house(p.x, p.y, p.z, Math.atan2(-Math.cos(angle), -Math.sin(angle)) + (rand() - 0.5) * 0.12 * level, 5.4 + rand() * 1.7, 5.2 + rand() * 0.9, floors, WALLS[Math.floor(rand() * WALLS.length)], ROOFS[Math.floor(rand() * ROOFS.length)], level === 0 ? awnings[n % awnings.length] : null);
      }
      angle += gap / (78 + inland);
      n += 1;
    }
  });
  // A few farmhouses in the hills across the water.
  for (let i = 0; i < 11; i += 1) {
    const angle = -2.25 + i * 0.19 + rand() * 0.08;
    const p = spot(angle, 26 + rand() * 38);
    if (clearOfJetties(angle, 7)) house(p.x, p.y, p.z, Math.atan2(-Math.cos(angle), -Math.sin(angle)) + (rand() - 0.5) * 0.7, 5.5 + rand() * 1.5, 5, 1 + (i % 2), WALLS[i % WALLS.length], ROOFS[(i + 1) % ROOFS.length], null);
  }

  // ---- jetties -------------------------------------------------------------
  const buildJetty = (j: Jetty, which: number): void => {
    b.frame.copy(place(j.x, 0, j.z, j.turn));
    shade.slab(j.x, j.z, PLATFORM.halfWidth * 2, PLATFORM.halfDepth * 2, j.turn, 0.5, 0.9);
    const mid = onJetty(j, 0, -PLATFORM.halfDepth - j.walk / 2);
    shade.slab(mid.x, mid.z, 2.3, j.walk, j.turn, 0.45, 0.8);
    const { halfWidth, halfDepth } = PLATFORM;
    for (let i = 0; i < 12; i += 1) b.box('wood', halfWidth * 2, 0.12, 0.27, 0, DECK - 0.06, -halfDepth + 0.15 + i * 0.283, i % 3 ? 0xb58a5c : 0xa67b4f);
    const planks = Math.round(j.walk / 0.46);
    for (let i = 0; i < planks; i += 1) b.box('wood', 2.3 + ((i * 7) % 3) * 0.04, 0.11, 0.42, 0, DECK - 0.06, -halfDepth - 0.24 - i * 0.46, i % 4 ? 0xb58a5c : 0x9d7449);
    for (const s of [-1, 1]) {
      b.box('wood', 0.16, 0.26, j.walk, s * 0.95, DECK - 0.24, -halfDepth - j.walk / 2, 0x7a5a3e);
      b.box('wood', halfWidth * 2, 0.26, 0.16, 0, DECK - 0.24, s * (halfDepth - 0.2), 0x7a5a3e);
      for (const z of [halfDepth - 0.2, -halfDepth + 0.2]) b.post('wood', 0.15, 0.17, 5, s * (halfWidth - 0.25), DECK - 2.0, z, 0x6b4f38);
    }
    // Lantern posts in pairs along the walkway, with strings between them.
    const pairs = Math.floor(j.walk / 4.4);
    const left: THREE.Vector3[] = [];
    const right: THREE.Vector3[] = [];
    const top = DECK + 2.75;
    for (let i = 0; i <= pairs; i += 1) {
      const z = i === 0 ? -halfDepth + 0.12 : -halfDepth - 0.3 - i * 4.2;
      const x = i === 0 ? halfWidth - 0.15 : 1.22;
      for (const s of [-1, 1]) {
        b.post('wood', 0.055, 0.085, 5, s * x, top - 2.5, z, POST, 6);
        (s < 0 ? left : right).push(onDeck(j, s * x, top - 0.05, z));
      }
      if (i > 0 && i % 2 === 0) b.box('wood', 2.6, 0.08, 0.08, 0, top - 0.02, z, POST);
    }
    // Rails along the walkway.
    for (const s of [-1, 1]) b.box('wood', 0.07, 0.07, pairs * 4.2, s * 1.22, DECK + 0.95, -halfDepth - 0.3 - (pairs * 4.2) / 2, 0x9a7550);
    b.frame.identity();
    // Hung from the water inwards, so the light runs ashore.
    if (which !== STEPS) lanterns.string(b, left[0], right[0], 5, 0.4, which, 0.9);
    for (let i = 0; i < pairs; i += 1) {
      lanterns.string(b, left[i], left[i + 1], 3, 0.36, which, 0.8);
      lanterns.string(b, right[i], right[i + 1], 3, 0.36, which, 0.8);
    }
  };
  const onDeck = (j: Jetty, x: number, y: number, z: number): THREE.Vector3 => { const p = onJetty(j, x, z); return v(p.x, y, p.z); };
  JETTIES.forEach(buildJetty);

  // Ferry Steps: an arch over the platform, where the last lantern hangs.
  const steps = JETTIES[STEPS];
  b.frame.copy(place(steps.x, 0, steps.z, steps.turn));
  for (const s of [-1, 1]) b.post('wood', 0.12, 0.17, 5.6, s * 2.1, DECK + 2.4, -1.25, 0x8d3f2e, 10);
  b.box('wood', 5.6, 0.22, 0.3, 0, DECK + 5.05, -1.25, 0x8d3f2e);
  b.box('wood', 6.2, 0.12, 0.44, 0, DECK + 5.24, -1.25, 0x4a3a34);
  b.box('wood', 4.4, 0.16, 0.2, 0, DECK + 4.4, -1.25, 0x8d3f2e);
  b.box('wood', 1.3, 0.34, 0.12, 0, DECK + 4.72, -1.12, 0xe2c48a);
  b.frame.identity();
  const lastAt = onDeck(steps, 0, DECK + 4.3, -1.25);
  lanterns.hang(lastAt.x, lastAt.y, lastAt.z, 2.5, GROUP.last, 0xff9a4e);

  // Market Quay: stalls under striped awnings, crates and barrels.
  const market = JETTIES[MARKET];
  for (let i = 0; i < 6; i += 1) {
    const side = i < 3 ? -1 : 1;
    const angle = market.angle + side * (0.075 + (i % 3) * 0.058);
    const p = spot(angle, 4.2);
    b.frame.copy(place(p.x, QUAY, p.z, Math.atan2(-Math.cos(angle), -Math.sin(angle))));
    shade.slab(p.x, p.z, 3.4, 2, Math.atan2(-Math.cos(angle), -Math.sin(angle)), 0.55);
    const stripe = [0xc85a3c, 0x3f7f7a, 0xd79a3e][i % 3];
    for (const sx of [-1, 1]) { b.post('wood', 0.05, 0.06, 2.5, sx * 1.55, 1.25, 0.75, POST, 6); b.post('wood', 0.05, 0.06, 2.9, sx * 1.55, 1.45, -0.75, POST, 6); }
    for (let k = 0; k < 8; k += 1) b.box('cloth', 0.44, 0.04, 2.1, (k - 3.5) * 0.44, 2.72, 0, k % 2 ? 0xf3e8d2 : stripe, 0, 0.2);
    b.box('wood', 3.0, 0.1, 1.0, 0, 0.92, 0.35, 0xb58a5c);
    b.box('wood', 2.9, 0.86, 0.08, 0, 0.45, 0.8, 0x9d7449);
    for (let k = 0; k < 14; k += 1) {
      const fruit = [0xf08c28, 0xd9483a, 0x9fb04a, 0xf2b632][(i + Math.floor(k / 7)) % 4];
      b.add('leaf', new THREE.SphereGeometry(0.11, 7, 5), fruit, place(-1.25 + (k % 7) * 0.4 + rand() * 0.08, 1.06, 0.2 + Math.floor(k / 7) * 0.32));
    }
    b.frame.identity();
    const out = (x: number, y: number, z: number): THREE.Vector3 => { const t = Math.atan2(-Math.cos(angle), -Math.sin(angle)); return v(p.x + Math.cos(t) * x + Math.sin(t) * z, QUAY + y, p.z - Math.sin(t) * x + Math.cos(t) * z); };
    lanterns.string(b, out(-1.55, 2.5, 0.95), out(1.55, 2.5, 0.95), 3, 0.12, GROUP.stalls, 0.75);
  }
  for (let i = 0; i < 9; i += 1) {
    const p = spot(market.angle + (i % 2 ? 1 : -1) * (0.045 + rand() * 0.02), 2.2 + i * 0.8);
    shade.disc(p.x, p.z, 0.95, 0.6);
    if (i % 3 === 0) { b.post('wood', 0.3, 0.3, 0.85, p.x, QUAY + 0.42, p.z, 0x8b5c37, 12); b.post('stone', 0.315, 0.315, 0.06, p.x, QUAY + 0.6, p.z, 0x4a4a4a, 12); }
    else b.box('wood', 0.8, 0.55, 0.6, p.x, QUAY + 0.28, p.z, 0xc09258, rand() * 3);
  }

  // The teahouse: a deep veranda over the water and tall paper screens.
  const tea = JETTIES[TEAHOUSE];
  const teaAt = spot(tea.angle + 0.15, 9);
  const teaTurn = Math.atan2(-Math.cos(tea.angle + 0.15), -Math.sin(tea.angle + 0.15));
  b.frame.copy(place(teaAt.x, teaAt.y + 0.4, teaAt.z, teaTurn));
  shade.slab(teaAt.x, teaAt.z, 13.6, 9.8, teaTurn, 0.65, 2);
  chimneys.push(v(-1.2, 8.2, 0).applyMatrix4(b.frame), v(3.4, 5.6, -1).applyMatrix4(b.frame));
  b.box('stone', 0.7, 1.6, 0.7, 3.4, 4.9, -1, 0x8f887c);
  b.box('stone', 13.4, 5, 9.4, 0, -2.45, 0, 0x8f887c);
  b.box('wood', 13, 0.2, 9, 0, 0.1, 0, 0xa67b4f);
  b.box('plaster', 10, 3, 6, 0, 1.6, -0.9, 0xf4ead9);
  b.add('tile', roofGeometry(14.6, 2.7, 11.2), 0x46606a, place(0, 3.1, 0));
  b.box('plaster', 5.4, 1.9, 3.2, 0, 5.4, 0, 0xf4ead9);
  b.add('tile', roofGeometry(7.6, 1.7, 5.4), 0x46606a, place(0, 6.3, 0));
  for (let i = 0; i < 7; i += 1) {
    b.post('wood', 0.1, 0.12, 3.1, -6 + i * 2, 1.65, 4.1, 0x8d3f2e);
    if (i < 6) {
      b.box('wood', 2, 0.07, 0.07, -5 + i * 2, 0.95, 4.1, 0x8d3f2e);
      if (i > 0 && i < 5) {
        b.box('wood', 1.66, 2.2, 0.08, -5 + i * 2, 1.5, 2.1, TIMBER);
        for (const s of [-0.4, 0.4]) panes.push({ matrix: b.frame.clone().multiply(place(-5 + i * 2 + s, 1.5, 2.17, 0, 1.0, 1.7, 1)), from: 60 + i * 9, warm: 0.7, big: true });
      }
    }
  }
  for (const s of [-1.4, 0, 1.4]) panes.push({ matrix: b.frame.clone().multiply(place(s, 5.35, 1.63)), from: 110 + s * 8, warm: 0.6, big: false });
  b.frame.identity();
  const teaOut = (x: number, y: number, z: number): THREE.Vector3 => v(teaAt.x + Math.cos(teaTurn) * x + Math.sin(teaTurn) * z, teaAt.y + 0.4 + y, teaAt.z - Math.sin(teaTurn) * x + Math.cos(teaTurn) * z);
  lanterns.string(b, teaOut(-6.4, 3.0, 4.6), teaOut(6.4, 3.0, 4.6), 11, 0.12, TEAHOUSE, 0.95);

  // The boatyard: an open shed, a hull on the slip, timber in stacks.
  const yard = JETTIES[BOATYARD];
  const yardAt = spot(yard.angle - 0.15, 9);
  const yardTurn = Math.atan2(-Math.cos(yard.angle - 0.15), -Math.sin(yard.angle - 0.15));
  b.frame.copy(place(yardAt.x, yardAt.y, yardAt.z, yardTurn));
  shade.slab(yardAt.x, yardAt.z, 10.4, 9.6, yardTurn, 0.6, 2);
  b.box('stone', 10, 4, 9, 0, -1.8, 0, 0x8f887c);
  for (const sx of [-1, 1]) for (const z of [-3.8, 0, 3.8]) b.box('wood', 0.28, 4.4, 0.28, sx * 4.4, 2.2, z, TIMBER);
  b.box('wood', 9, 4.2, 0.14, 0, 2.2, -3.9, 0x9d7449);
  for (const z of [-3.8, 0, 3.8]) b.box('wood', 9.2, 0.26, 0.26, 0, 4.4, z, TIMBER);
  b.add('tile', roofGeometry(9.6, 2.3, 10.4), 0x71564a, place(0, 4.5, 0));
  addHull(b, 6, 1.15, 0xc99a63, 0x8b5c37, place(0, 0.95, 0.4));
  for (const z of [-1.4, 1.6]) b.box('wood', 2.3, 0.3, 0.3, 0, 0.4, z, TIMBER);
  for (let i = 0; i < 9; i += 1) b.box('wood', 3.6, 0.13, 0.3, -7, 0.1 + Math.floor(i / 3) * 0.14, -1 + (i % 3) * 0.34, i % 2 ? 0xd2a870 : 0xc09258, 0.06 * (i % 3));
  b.frame.identity();
  const yardOut = (x: number, y: number, z: number): THREE.Vector3 => v(yardAt.x + Math.cos(yardTurn) * x + Math.sin(yardTurn) * z, yardAt.y + y, yardAt.z - Math.sin(yardTurn) * x + Math.cos(yardTurn) * z);
  lanterns.string(b, yardOut(-4.4, 4.2, 4.5), yardOut(4.4, 4.2, 4.5), 7, 0.3, BOATYARD, 0.95);

  // ---- the lighthouse ------------------------------------------------------
  const lightY = heightAt(LIGHTHOUSE.x, LIGHTHOUSE.z) - 0.4;
  const toBay = Math.atan2(-LIGHTHOUSE.x, -LIGHTHOUSE.z);
  b.frame.copy(place(LIGHTHOUSE.x, lightY, LIGHTHOUSE.z, toBay));
  shade.disc(LIGHTHOUSE.x, LIGHTHOUSE.z, 6.6, 0.75);
  b.post('stone', 3.3, 3.8, 2.4, 0, 0.6, 0, 0x9a9489, 14);
  b.add('plaster', new THREE.CylinderGeometry(1.5, 2.35, 10.5, 24), 0xf6efe2, place(0, 6.9, 0));
  b.add('plaster', new THREE.CylinderGeometry(1.79, 2.0, 2.4, 24), 0xb4523d, place(0, 8.0, 0));
  b.post('stone', 2.25, 1.7, 0.5, 0, 12.3, 0, 0x6a655d, 20);
  for (let i = 0; i < 14; i += 1) b.post('brass', 0.03, 0.03, 0.9, Math.cos((i / 14) * TAU) * 2.1, 13, Math.sin((i / 14) * TAU) * 2.1, 0x4a4a4a, 5);
  b.add('brass', new THREE.TorusGeometry(2.1, 0.04, 6, 32), 0x4a4a4a, place(0, 13.45, 0, 0, 1, 1, 1, Math.PI / 2));
  for (let i = 0; i < 8; i += 1) b.box('brass', 0.08, 1.9, 0.08, Math.cos((i / 8) * TAU) * 1.12, 13.5, Math.sin((i / 8) * TAU) * 1.12, 0x3a3a3a);
  b.add('tile', new THREE.ConeGeometry(1.65, 1.3, 20), 0xb4523d, place(0, 15.1, 0));
  b.add('brass', new THREE.SphereGeometry(0.16, 8, 6), 0xf0b94e, place(0, 15.85, 0));
  b.box('wood', 1.1, 2.1, 0.2, 0, 2.9, 2.28, 0x3f6b6a);
  for (const y of [5.4, 8, 10.4]) panes.push({ matrix: b.frame.clone().multiply(place(0, y, 2.36 - (y - 1.65) * 0.081 + 0.06, 0, 0.62)), from: 120 + y * 4, warm: 0.8, big: false });
  b.frame.identity();
  house(LIGHTHOUSE.x + 5.4, heightAt(LIGHTHOUSE.x + 5.4, LIGHTHOUSE.z + 3.4) - 0.2, LIGHTHOUSE.z + 3.4, toBay + 0.3, 4.6, 4, 1, 0xf6efe2, 0xb4523d, null);
  const lampAt = v(LIGHTHOUSE.x, lightY + 13.5, LIGHTHOUSE.z);

  // ---- rocks, trees and grass ----------------------------------------------
  for (let i = 0; i < 130; i += 1) {
    const near = i < 74;
    const angle = near ? Math.PI + (i % 2 ? 1 : -1) * (0.3 + rand() * 0.62) : rand() * TAU;
    if (!near && (townAt(angle) > 0.1 || !clearOfJetties(angle, 5))) continue;
    const p = spot(angle, near ? -2.5 + rand() * 25 : -2 + rand() * 5);
    if (Math.hypot(p.x - LIGHTHOUSE.x, p.z - LIGHTHOUSE.z) < 9) continue;
    const s = near ? 0.6 + rand() * 2.1 : 0.3 + rand() * 0.8;
    shade.disc(p.x, p.z, s * 1.75, 0.55);
    b.add('rock', lumpGeometry(s > 1.2 ? 2 : 1, 0.13, rand() * 90, true), [0x8b857a, 0x9d968a, 0x7a776f][i % 3], place(p.x, p.y + s * 0.15, p.z, rand() * 6, s * (1 + rand() * 0.5), s * 0.75, s, rand() * 0.4));
  }
  const crowns = [0x6d8b45, 0x86994a, 0x57773f, 0xc08a3e, 0x4c6b45, 0xb7683c];
  let planted = 0;
  for (let i = 0; i < 900 && planted < (kit.quality === 'low' ? 110 : 190); i += 1) {
    const angle = rand() * TAU;
    const town = townAt(angle);
    const inland = town > 0.5 ? 36 + rand() * 60 : 8 + Math.pow(rand(), 1.4) * 85;
    if (Math.abs(turnTo(angle, Math.PI)) < 0.85 || !clearOfJetties(angle, inland < 20 ? 14 : 3)) continue;
    const p = spot(angle, inland);
    if (noise(p.x / 17 + 3, p.z / 17) < 0.42) continue;
    planted += 1;
    const s = 0.8 + rand() * 0.7;
    shade.disc(p.x, p.z, (planted % 4 === 0 ? 1.9 : 3.3) * s, 0.55);
    if (planted % 4 === 0) {
      // A tall dark cypress.
      b.post('wood', 0.12, 0.17, 1.4, p.x, p.y + 0.5, p.z, 0x5a4030, 6);
      b.add('leaf', lumpGeometry(2, 0.1, i, false), 0x466244, place(p.x, p.y + 3.7 * s, p.z, rand() * 6, 0.85 * s, 3.4 * s, 0.85 * s));
      continue;
    }
    const colour = crowns[Math.floor(rand() * crowns.length)];
    b.post('wood', 0.13 * s, 0.22 * s, 2.6 * s, p.x, p.y + 1.1 * s, p.z, 0x5f4634, 6);
    for (let k = 0; k < 3; k += 1) {
      const a = k * 2.1 + i;
      const far = k === 0 ? 0 : 0.95 * s;
      b.add('leaf', lumpGeometry(k === 0 ? 2 : 1, 0.12, i + k * 7, false), colour, place(p.x + Math.cos(a) * far, p.y + (3.3 - k * 0.5) * s, p.z + Math.sin(a) * far, a, (1.65 - k * 0.3) * s, (1.35 - k * 0.2) * s, (1.65 - k * 0.3) * s));
    }
  }

  // The barge the fireworks go up from, out past the mouth.
  addHull(b, 11, 2.6, 0x4d3a30, 0x6b4f38, place(BARGE.x, 0, BARGE.z, 0.2));
  shade.slab(BARGE.x, BARGE.z, 4.4, 9.6, 0.2, 0.6);
  b.build(materials, scene);

  // ---- windows -------------------------------------------------------------
  const paneShape = new THREE.PlaneGeometry(0.78, 1.06, 1, 1);
  paneShape.setAttribute('aPaper', new THREE.BufferAttribute(new Float32Array(4).fill(1), 1));
  const paneGlow = new THREE.InstancedBufferAttribute(new Float32Array(panes.length * 3), 3);
  paneShape.setAttribute('aGlow', paneGlow);
  const glassSurface = plasterSurface(kit);
  const glass = new THREE.InstancedMesh(paneShape, glowMaterial({ color: 0x54636b, map: glassSurface.map, bumpMap: glassSurface.bump, bumpScale: 0.3, roughness: 0.22, metalness: 0.1 }), panes.length);
  panes.forEach((p, i) => glass.setMatrixAt(i, p.matrix));
  glass.frustumCulled = false;
  scene.add(glass);
  let panesAt = -99;

  // ---- lanterns on buoys, and boats at rest, which ride the swell -----------
  const riders: Array<{ group: THREE.Group; x: number; z: number; turn: number }> = [];
  const buoyAt: THREE.Vector3[] = [];
  BUOYS.forEach((at, i) => {
    const m = new Builder();
    m.post('wood', 0.5, 0.42, 0.42, 0, 0.08, 0, i % 2 ? 0xc85a3c : 0x3f7f7a, 14);
    m.post('stone', 0.52, 0.52, 0.08, 0, 0.2, 0, 0x4a4a4a, 14);
    m.post('wood', 0.045, 0.06, 1.9, 0, 1.2, 0, POST, 6);
    m.box('wood', 0.5, 0.05, 0.05, 0.22, 2.1, 0, POST);
    const group = new THREE.Group();
    m.build(materials, group);
    group.position.set(at.x, 0, at.z);
    shade.disc(at.x, at.z, 1.1, 0.6);
    scene.add(group);
    riders.push({ group, x: at.x, z: at.z, turn: 0 });
    buoyAt.push(v(at.x + 0.4, 1.7, at.z));
    lanterns.hang(at.x + 0.4, 2.12, at.z, 1.15, GROUP.buoys + i, i % 2 ? 0xffb35c : 0xff7f45);
  });
  const moorings: Array<[number, number, number, number]> = [[0.62, -7, 0.5, 0xb5503c], [0.86, -6, 1.1, 0x3f7f7a], [1.1, -8, 0.2, 0xe2c48a], [1.72, -6, 2.0, 0x4d6f8f], [-1.45, -8, 0.4, 0x9d7449], [-2.05, -7, 2.4, 0xb5503c], [-0.4, -9, 1.2, 0xf3e8d2]];
  moorings.forEach(([angle, inland, turn, colour], i) => {
    const p = spot(angle, inland);
    const m = new Builder();
    addHull(m, i % 3 === 2 ? 6.4 : 4.4, i % 3 === 2 ? 1.05 : 0.8, colour, 0xe2c48a);
    if (i % 3 === 2) {
      m.post('wood', 0.05, 0.08, 6, 0, 3, 0.5, POST, 7);
      m.bar('cloth', v(0, 1.35, 0.4), v(0, 1.45, -2.7), 0.15, 0xf0e2c6, 8);
      m.bar('wood', v(0, 1.2, 0.5), v(0, 1.3, -2.9), 0.045, POST);
    } else {
      m.box('wood', 1.2, 0.07, 0.3, 0, 0.42, 0.2, 0xc99a63);
      m.bar('wood', v(-0.3, 0.45, -1.4), v(-0.25, 0.5, 1.4), 0.03, 0xd2a870);
    }
    const group = new THREE.Group();
    m.build(materials, group);
    group.position.set(p.x, 0, p.z);
    group.rotation.y = turn;
    shade.slab(p.x, p.z, i % 3 === 2 ? 1.8 : 1.3, i % 3 === 2 ? 5.6 : 3.8, turn, 0.6, 0.8);
    scene.add(group);
    riders.push({ group, x: p.x, z: p.z, turn });
  });
  lanterns.build(kit, scene);

  // ---- the lamp of the lighthouse, its beam, and its keeper ----------------
  const lampShape = new THREE.SphereGeometry(0.62, 18, 12);
  lampShape.setAttribute('aPaper', new THREE.BufferAttribute(new Float32Array(lampShape.attributes.position.count).fill(1), 1));
  const lampGlow = new THREE.InstancedBufferAttribute(new Float32Array(3), 3);
  lampShape.setAttribute('aGlow', lampGlow);
  const lamp = new THREE.InstancedMesh(lampShape, glowMaterial({ color: 0xf6ecd6, map: glassSurface.map, bumpMap: glassSurface.bump, bumpScale: 0.2, roughness: 0.2 }), 1);
  lamp.setMatrixAt(0, place(lampAt.x, lampAt.y, lampAt.z));
  lamp.frustumCulled = false;
  scene.add(lamp);
  const beamUniforms = { uPower: { value: 0 }, uColor: { value: new THREE.Color(1.0, 0.82, 0.5) } };
  const beam = new THREE.Mesh(
    new THREE.CylinderGeometry(0.5, 7, 90, 24, 1, true).translate(0, -45, 0).rotateX(-Math.PI / 2),
    new THREE.ShaderMaterial({
      uniforms: beamUniforms, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
      vertexShader: 'varying float vFar; varying vec3 vN; varying vec3 vV; void main() { vFar = position.z / 90.0; vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalMatrix * normal; vV = -vec3(mv); gl_Position = projectionMatrix * mv; }',
      fragmentShader: 'uniform float uPower; uniform vec3 uColor; varying float vFar; varying vec3 vN; varying vec3 vV; void main() { float edge = pow(abs(dot(normalize(vN), normalize(vV))), 2.2); float near = 1.0 - vFar; gl_FragColor = vec4(uColor * edge * near * near * uPower * 0.42, 1.0);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}',
    }),
  );
  beam.position.copy(lampAt);
  beam.rotation.order = 'YXZ';
  beam.frustumCulled = false;
  scene.add(beam);
  const keeper = new Person(materials, { coat: 0x36506e, hat: 0x26313f, hatKind: 'cap', size: 1.05 }, 3);
  // To one side of the gallery, so as not to stand in the light.
  const keeperAt = { x: LIGHTHOUSE.x + Math.sin(toBay + 1.15) * 1.85, z: LIGHTHOUSE.z + Math.cos(toBay + 1.15) * 1.85 };
  keeper.group.position.set(keeperAt.x, lightY + 12.55, keeperAt.z);
  keeper.group.rotation.y = toBay;
  scene.add(keeper.group);

  // ---- light that falls on the jetties --------------------------------------
  const pools = JETTIES.map((j, i) => {
    const light = new THREE.PointLight(0xffb070, 0, 24, 1.6);
    const p = onJetty(j, 0, -2);
    light.position.set(p.x, DECK + 2.6, p.z);
    scene.add(light);
    return { light, group: i };
  });
  const stallSpot = spot(market.angle, 4);
  const stallLight = new THREE.PointLight(0xffb070, 0, 26, 1.6);
  stallLight.position.set(stallSpot.x, QUAY + 3.4, stallSpot.z);
  scene.add(stallLight);
  pools.push({ light: stallLight, group: GROUP.stalls });
  const lastLight = new THREE.PointLight(0xffb06a, 0, 32, 1.4);
  // Clear of the lantern's own paper, which it would burn out.
  lastLight.position.set(lastAt.x + steps.ox * 1.7, lastAt.y - 1.5, lastAt.z + steps.oz * 1.7);
  scene.add(lastLight);
  pools.push({ light: lastLight, group: GROUP.last });

  const beacon = { lit: false, blinking: false };
  let lampLevel = 0;
  const crate = onJetty(market, 2.5, -0.5);

  return {
    materials, lanterns, lastAt, lampAt, buoyAt, beacon, chimneys, shade: shade.texture,
    crateAt: v(crate.x, DECK + 0.02, crate.z),
    reset() {
      lanterns.dark();
      beacon.lit = false;
      beacon.blinking = false;
      lampLevel = 0;
      panesAt = -99;
      for (const p of pools) p.light.intensity = 0;
    },
    update(dt, time, hour, night) {
      lanterns.update(dt, time, night);
      for (const p of pools) {
        const want = lanterns.isLit(p.group) ? mix(6, p.group === GROUP.last ? 30 : 24, night) : 0;
        p.light.intensity += (want - p.light.intensity) * Math.min(1, dt * 1.2);
      }
      if (Math.abs(hour - panesAt) > 0.5) {
        panesAt = hour;
        panes.forEach((p, i) => {
          const on = smooth(p.from, p.from + 5, hour) * (p.big ? 1 : p.warm < 0.14 ? 0 : 1) * mix(0.55, 1.25, night) * (p.big ? 0.85 : 0.65 + p.warm * 0.5);
          paneGlow.setXYZ(i, on * 3, on * (1.55 + p.warm * 0.3), on * (0.55 + p.warm * 0.3));
        });
        paneGlow.needsUpdate = true;
      }
      for (const r of riders) {
        const y = swell(r.x, r.z, time);
        r.group.position.y = y;
        r.group.rotation.set((swell(r.x, r.z + 1.5, time) - y) * 0.5, r.turn + Math.sin(time * 0.13 + r.x) * 0.06, (swell(r.x + 1.5, r.z, time) - y) * 0.5);
      }
      const blink = Math.max(0, Math.sin(time * 3.4)) * (Math.sin(time * 0.85) > -0.3 ? 1 : 0);
      const want = beacon.lit ? 1 : beacon.blinking ? blink * 0.75 : 0;
      lampLevel += (want - lampLevel) * Math.min(1, dt * (beacon.lit ? 1.6 : 9));
      const g = lampLevel * 3.4;
      lampGlow.setXYZ(0, g, g * 0.82, g * 0.5);
      lampGlow.needsUpdate = true;
      beam.visible = beacon.lit;
      beamUniforms.uPower.value = beacon.lit ? lampLevel * mix(0.25, 1, night) : 0;
      beam.rotation.set(0.03, time * 0.32, 0);
      keeper.pose(dt, time, beacon.blinking || (beacon.lit && Math.sin(time * 0.35) > 0.6), 0, false);
    },
  };
}
