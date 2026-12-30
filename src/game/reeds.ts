// Reeds in the shallows and rough grass above the beach, all of it leaning with
// the wind. Two instanced draws at most.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { surfaceMaterial, sway } from './builder';
import { heightAt, JETTIES, LIGHTHOUSE, noise, shoreRadius, TAU, townAt, turnTo } from './map';
import { leafSurface, makeRng } from './textures';

/** A tuft one metre tall: narrow blades that bend outwards, dark at the foot. */
function tuftGeometry(blades: number): THREE.BufferGeometry {
  const rand = makeRng(303);
  const positions: number[] = [];
  const normals: number[] = [];
  const uvs: number[] = [];
  const colours: number[] = [];
  for (let i = 0; i < blades; i += 1) {
    const a = (i / blades) * TAU + rand();
    const out = 0.05 + rand() * 0.17;
    const h = 0.6 + rand() * 0.4;
    const bend = 0.1 + rand() * 0.3;
    const w = 0.028 + rand() * 0.02;
    const cx = Math.cos(a);
    const cz = Math.sin(a);
    const at = (t: number, s: number): [number, number, number] => {
      const far = out + bend * t * t;
      const half = w * (1 - t * 0.92) * s;
      return [cx * far - cz * half, h * t, cz * far + cx * half];
    };
    const quad = (t0: number, t1: number): void => {
      for (const [t, s] of [[t0, -1], [t0, 1], [t1, 1], [t0, -1], [t1, 1], [t1, -1]]) {
        positions.push(...at(t, s));
        normals.push(cx * 0.45, 0.9, cz * 0.45);
        uvs.push(0.3 + s * 0.1 + i * 0.13, t * 0.6);
        const k = 0.38 + t * 0.62;
        colours.push(k, k, k * 0.92);
      }
    };
    quad(0, 0.5);
    quad(0.5, 1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  g.setAttribute('color', new THREE.Float32BufferAttribute(colours, 3));
  return g;
}

export function buildReeds(kit: Kit, scene: THREE.Scene): void {
  const rand = makeRng(808);
  const most = kit.quality === 'low' ? 420 : 1300;
  const leaf = leafSurface(kit);
  const material = sway(surfaceMaterial({ map: leaf.map, bumpMap: leaf.bump, bumpScale: 0.6, roughness: 0.86, vertexColors: true, side: THREE.DoubleSide }), 0, 1, 0.16);
  const mesh = new THREE.InstancedMesh(tuftGeometry(9), material, most);
  const matrix = new THREE.Matrix4();
  const at = new THREE.Vector3();
  const turn = new THREE.Quaternion();
  const up = new THREE.Vector3(0, 1, 0);
  const size = new THREE.Vector3();
  const tint = new THREE.Color();
  const tones = [0x8f9c4a, 0x7c8f46, 0xb09a55, 0x6f8a4a, 0xa58c4c];
  let n = 0;
  for (let i = 0; i < 9000 && n < most; i += 1) {
    const angle = rand() * TAU;
    if (townAt(angle) > 0.05 || Math.abs(turnTo(angle, Math.PI)) < 0.42) continue;
    const reed = i % 5 < 2;
    const inland = reed ? -2.6 + rand() * 3.4 : 3.5 + Math.pow(rand(), 1.6) * 17;
    const r = shoreRadius(angle) + inland;
    const x = Math.cos(angle) * r;
    const z = Math.sin(angle) * r;
    // They grow in beds, with bare sand between, and leave the jetties clear.
    if (noise(x / 6 + 70, z / 6) < (reed ? 0.56 : 0.44)) continue;
    if (JETTIES.some((j) => Math.abs(turnTo(angle, j.angle)) * 78 < (reed ? 5 : 3.4)) || Math.hypot(x - LIGHTHOUSE.x, z - LIGHTHOUSE.z) < 8) continue;
    const tall = reed ? 1.35 + rand() * 0.95 : 0.4 + rand() * 0.45;
    const wide = reed ? 0.95 + rand() * 0.5 : 0.85 + rand() * 0.7;
    matrix.compose(at.set(x, heightAt(x, z) - 0.06, z), turn.setFromAxisAngle(up, rand() * TAU), size.set(wide, tall, wide));
    mesh.setMatrixAt(n, matrix);
    mesh.setColorAt(n, tint.setHex(tones[Math.floor(rand() * tones.length)]).multiplyScalar(reed ? 1.05 : 1.25));
    n += 1;
  }
  mesh.count = n;
  mesh.receiveShadow = true;
  mesh.computeBoundingSphere();
  scene.add(mesh);
}
