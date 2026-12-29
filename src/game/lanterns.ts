// Paper lanterns: hundreds of them, drawn in one call, each with its own glow.
// They hang in groups. Lighting a group sends the light along it one lantern
// at a time.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { type Builder, steadyNormals } from './builder';
import { makeRng, paperSurface } from './textures';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const COLOURS = [0xffa24a, 0xff7a3a, 0xffc873, 0xf2543a, 0xffb15c, 0xf98f7d];

/** Lit by its own light: aGlow is the colour each instance gives off, aPaper marks the parts that glow. */
export function glowMaterial(params: THREE.MeshStandardMaterialParameters): THREE.MeshStandardMaterial {
  const material = new THREE.MeshStandardMaterial(params);
  material.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec3 aGlow;\nattribute float aPaper;\nvarying vec3 vLamp;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvLamp = aGlow * aPaper;');
    shader.fragmentShader = steadyNormals(shader.fragmentShader)
      .replace('#include <common>', '#include <common>\nvarying vec3 vLamp;')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\nvec3 facing = normalize(vViewPosition);\ntotalEmissiveRadiance += vLamp * (0.42 + 0.58 * pow(abs(dot(normal, facing)), 1.4)) * diffuseColor.g;');
  };
  return material;
}

export function paint(g: THREE.BufferGeometry, colour: number, paper: number): THREE.BufferGeometry {
  const flat = g.index ? g.toNonIndexed() : g;
  const count = flat.attributes.position.count;
  const c = new THREE.Color(colour);
  const colours = new Float32Array(count * 3);
  for (let i = 0; i < count; i += 1) { colours[i * 3] = c.r; colours[i * 3 + 1] = c.g; colours[i * 3 + 2] = c.b; }
  flat.setAttribute('color', new THREE.BufferAttribute(colours, 3));
  flat.setAttribute('aPaper', new THREE.BufferAttribute(new Float32Array(count).fill(paper), 1));
  return flat;
}

/** One lantern, hung from its top, about 0.8 tall. */
export function lanternGeometry(): THREE.BufferGeometry {
  const profile = [[0.12, -0.72], [0.22, -0.66], [0.29, -0.54], [0.31, -0.42], [0.29, -0.3], [0.22, -0.18], [0.12, -0.12]].map(([r, y]) => new THREE.Vector2(r, y));
  const body = paint(new THREE.LatheGeometry(profile, 12), 0xffffff, 1);
  const cap = paint(new THREE.CylinderGeometry(0.12, 0.13, 0.05, 10).translate(0, -0.1, 0), 0x3a2016, 0);
  const foot = paint(new THREE.CylinderGeometry(0.13, 0.11, 0.05, 10).translate(0, -0.74, 0), 0x3a2016, 0);
  const cord = paint(new THREE.CylinderGeometry(0.012, 0.012, 0.12, 4).translate(0, -0.03, 0), 0x3a2016, 0);
  const tassel = paint(new THREE.ConeGeometry(0.045, 0.2, 6).translate(0, -0.86, 0), 0xa8372a, 0.25);
  return mergeGeometries([body, cap, foot, cord, tassel], false);
}

interface Hung { x: number; y: number; z: number; size: number; colour: number; group: number; order: number; sway: number }

export class Lanterns {
  private hung: Hung[] = [];
  private counts = new Map<number, number>();
  private litAt = new Map<number, number>();
  private level = new Float32Array(0);
  private glow = new THREE.InstancedBufferAttribute(new Float32Array(3), 3);
  private mesh: THREE.InstancedMesh | null = null;
  private rand = makeRng(77);
  private tints: THREE.Color[] = [];

  hang(x: number, y: number, z: number, size: number, group: number, colour = COLOURS[Math.floor(this.rand() * COLOURS.length)]): void {
    const order = this.counts.get(group) ?? 0;
    this.counts.set(group, order + 1);
    this.hung.push({ x, y, z, size, colour, group, order, sway: this.rand() * 6.28 });
  }

  /** A sagging cord between two points with lanterns along it. */
  string(builder: Builder, a: THREE.Vector3, b: THREE.Vector3, count: number, sag: number, group: number, size = 0.8): void {
    const at = (t: number): THREE.Vector3 => new THREE.Vector3().lerpVectors(a, b, t).add(new THREE.Vector3(0, -sag * 4 * t * (1 - t), 0));
    const steps = Math.max(4, count + 1);
    for (let i = 0; i < steps; i += 1) builder.bar('wood', at(i / steps), at((i + 1) / steps), 0.018, 0x3b2b22, 3);
    for (let i = 1; i <= count; i += 1) {
      const p = at(i / (count + 1));
      this.hang(p.x, p.y, p.z, size, group);
    }
  }

  build(kit: Kit, scene: THREE.Object3D): void {
    const paper = paperSurface(kit);
    const geometry = lanternGeometry();
    const n = this.hung.length;
    this.level = new Float32Array(n);
    this.glow = new THREE.InstancedBufferAttribute(new Float32Array(n * 3), 3);
    this.glow.setUsage(THREE.DynamicDrawUsage);
    geometry.setAttribute('aGlow', this.glow);
    const mesh = new THREE.InstancedMesh(geometry, glowMaterial({ map: paper.map, bumpMap: paper.bump, bumpScale: 1.4, roughness: 0.8, vertexColors: true }), n);
    this.tints = this.hung.map((h) => new THREE.Color(h.colour));
    this.hung.forEach((h, i) => mesh.setColorAt(i, new THREE.Color(h.colour).lerp(new THREE.Color(0xffffff), 0.25)));
    mesh.frustumCulled = false;
    this.mesh = mesh;
    scene.add(mesh);
    this.update(0, 0, 0);
  }

  isLit(group: number): boolean { return this.litAt.has(group); }

  /** Lights a group. The light runs along it from the first lantern hung. */
  light(group: number, time: number): void { if (!this.litAt.has(group)) this.litAt.set(group, time); }

  dark(): void { this.litAt.clear(); this.level.fill(0); }

  private static matrix = new THREE.Matrix4();
  private static turn = new THREE.Quaternion();
  private static lean = new THREE.Euler();
  private static at = new THREE.Vector3();
  private static size = new THREE.Vector3();

  update(dt: number, time: number, night: number): void {
    const mesh = this.mesh;
    if (!mesh) return;
    const { matrix, turn, lean, at, size } = Lanterns;
    const power = 1.05 + night * 1.15;
    const values = this.glow.array;
    for (let i = 0; i < this.hung.length; i += 1) {
      const h = this.hung[i];
      const lit = this.litAt.get(h.group);
      const want = lit !== undefined && time >= lit + h.order * 0.09 ? 1 : 0;
      this.level[i] += (want - this.level[i]) * Math.min(1, dt * 2.4);
      const g = this.level[i] * power * (0.94 + 0.06 * Math.sin(time * 5.3 + h.sway * 7));
      const tint = this.tints[i];
      values[i * 3] = tint.r * g;
      values[i * 3 + 1] = tint.g * g;
      values[i * 3 + 2] = tint.b * g;
      const swing = Math.sin(time * 1.1 + h.sway) * 0.07;
      matrix.compose(at.set(h.x, h.y, h.z), turn.setFromEuler(lean.set(swing, h.sway, swing * 0.7)), size.setScalar(h.size));
      mesh.setMatrixAt(i, matrix);
    }
    this.glow.needsUpdate = true;
    mesh.instanceMatrix.needsUpdate = true;
  }
}
