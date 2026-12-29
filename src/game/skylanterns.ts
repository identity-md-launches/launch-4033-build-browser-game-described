// Late in the evening paper lanterns go up into the sky: a few from the town,
// and one from everyone the ferry carried, at the jetty where they stepped off.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { glowMaterial, lanternGeometry } from './lanterns';
import { paperSurface } from './textures';

const MOST = 36;
const TINTS = [[2.5, 1.2, 0.42], [2.5, 0.85, 0.36], [2.4, 1.5, 0.75]];

export class SkyLanterns {
  private mesh: THREE.InstancedMesh;
  private glow = new THREE.InstancedBufferAttribute(new Float32Array(MOST * 3), 3);
  private up: Array<{ x: number; y: number; z: number; age: number; sway: number }> = [];
  private matrix = new THREE.Matrix4();
  private at = new THREE.Vector3();
  private turn = new THREE.Quaternion();
  private lean = new THREE.Euler();
  private size = new THREE.Vector3();

  constructor(kit: Kit, scene: THREE.Scene) {
    const paper = paperSurface(kit);
    const g = lanternGeometry();
    g.setAttribute('aGlow', this.glow.setUsage(THREE.DynamicDrawUsage));
    this.mesh = new THREE.InstancedMesh(g, glowMaterial({ map: paper.map, bumpMap: paper.bump, bumpScale: 1, roughness: 0.8, vertexColors: true }), MOST);
    this.mesh.count = 0;
    this.mesh.frustumCulled = false;
    scene.add(this.mesh);
  }

  clear(): void { this.up = []; this.mesh.count = 0; }

  release(x: number, y: number, z: number): void { if (this.up.length < MOST) this.up.push({ x, y, z, age: 0, sway: Math.random() * 6.28 }); }

  update(dt: number, time: number): void {
    this.mesh.count = this.up.length;
    if (this.up.length === 0) return;
    this.up.forEach((l, i) => {
      l.age += dt;
      const rise = Math.min(1, l.age / 4);
      l.y += dt * 1.55 * rise;
      l.x += dt * (Math.sin(time * 0.3 + l.sway) * 0.3 - 0.35) * rise;
      l.z += dt * Math.cos(time * 0.27 + l.sway) * 0.3 * rise;
      const [r, g, b] = TINTS[i % TINTS.length];
      const k = Math.min(1, l.age * 0.8) * (0.9 + 0.1 * Math.sin(time * 6 + l.sway)) * (1 - Math.max(0, Math.min(1, (l.y - 70) / 40)));
      this.glow.setXYZ(i, r * k, g * k, b * k);
      this.mesh.setMatrixAt(i, this.matrix.compose(this.at.set(l.x, l.y, l.z), this.turn.setFromEuler(this.lean.set(Math.sin(time * 0.8 + l.sway) * 0.08, l.sway, 0)), this.size.setScalar(1.7 * Math.min(1, 0.4 + l.age))));
    });
    this.mesh.instanceMatrix.needsUpdate = true;
    this.glow.needsUpdate = true;
  }
}
