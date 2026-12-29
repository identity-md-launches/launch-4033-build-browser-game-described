// Who else is about. A duck and her four ducklings paddle the bay, look in on
// the lily lights, and go to the reeds at dusk. Beyond the mouth of the bay,
// sails go by on their way home.
import * as THREE from 'three';
import { Builder, type Materials, place } from './builder';
import { addHull } from './ferry';
import { heightAt, smooth, swell, turnTo } from './map';

interface Bird { group: THREE.Group; x: number; z: number; heading: number; pace: number }

const ROOST = { x: 45, z: -23 };

export class Ducks {
  private birds: Bird[] = [];
  private goal = { x: 10, z: -10 };
  private until = 0;
  private startled = 0;

  constructor(scene: THREE.Scene, materials: Materials) {
    for (let i = 0; i < 5; i += 1) {
      const b = new Builder();
      const down = i === 0 ? 0x9a7a58 : 0xe8c65a;
      const dark = i === 0 ? 0x6d5138 : 0xc9a03e;
      b.add('plaster', new THREE.SphereGeometry(1, 14, 10), down, place(0, 0.13, 0, 0, 0.19, 0.16, 0.33));
      b.add('plaster', new THREE.SphereGeometry(1, 10, 8), dark, place(0, 0.19, -0.06, 0, 0.17, 0.12, 0.25));
      b.add('plaster', new THREE.ConeGeometry(0.09, 0.2, 7), dark, place(0, 0.22, -0.34, 0, 1, 1, 0.6, -1.0));
      b.add('plaster', new THREE.CylinderGeometry(0.06, 0.09, 0.22, 8), down, place(0, 0.29, 0.22, 0, 1, 1, 1, 0.2));
      b.add('plaster', new THREE.SphereGeometry(0.1, 10, 8), i === 0 ? 0x4f6b46 : down, place(0, 0.43, 0.26, 0, 0.92, 1, 1.1));
      b.box('plaster', 0.08, 0.03, 0.13, 0, 0.41, 0.41, 0xe08a35);
      for (const s of [-1, 1]) b.add('plaster', new THREE.SphereGeometry(0.018, 5, 4), 0x17120e, place(s * 0.08, 0.46, 0.32));
      const group = new THREE.Group();
      b.build(materials, group, false);
      group.scale.setScalar(i === 0 ? 1.7 : 0.85 + (i % 2) * 0.08);
      scene.add(group);
      this.birds.push({ group, x: 0, z: 0, heading: 0, pace: 0 });
    }
    this.reset();
  }

  reset(): void {
    this.birds.forEach((b, i) => { b.x = 30 - i * 1.2; b.z = 6; b.heading = Math.PI / 2; b.pace = 0; });
    this.goal = { x: 38, z: 14 };
    this.until = 20;
    this.startled = 0;
  }

  startle(): void { this.startled = 1; }

  update(dt: number, time: number, day: number, ferryX: number, ferryZ: number, lights: ReadonlyArray<{ x: number; z: number }>): void {
    this.until -= dt;
    this.startled = Math.max(0, this.startled - dt * 0.5);
    const lead = this.birds[0];
    const late = day > 238;
    if (late) this.goal = ROOST;
    else if (this.until <= 0 || Math.hypot(this.goal.x - lead.x, this.goal.z - lead.z) < 1.8) {
      this.until = 16 + Math.random() * 12;
      const a = Math.random() * 6.28;
      const light = lights.length > 0 && Math.random() < 0.7 ? lights[Math.floor(Math.random() * lights.length)] : null;
      const r = light ? 2.7 : 10 + Math.random() * 32;
      this.goal = { x: (light ? light.x : 0) + Math.cos(a) * r, z: (light ? light.z : 0) + Math.sin(a) * r };
    }
    this.birds.forEach((b, i) => {
      const ahead = i === 0 ? this.goal : this.birds[i - 1];
      let dx = ahead.x - b.x;
      let dz = ahead.z - b.z;
      const far = Math.hypot(dx, dz);
      let want = i === 0 ? (far > 1 ? 0.85 : 0) : far > 1 ? Math.min(2.6, 0.5 + (far - 0.8) * 0.9) : 0;
      const fx = b.x - ferryX;
      const fz = b.z - ferryZ;
      const close = Math.hypot(fx, fz);
      if (close < 6.5) { const k = (6.5 - close) * 1.6; dx = dx / (far || 1) + (fx / (close || 1)) * k; dz = dz / (far || 1) + (fz / (close || 1)) * k; want = Math.max(want, 2.4); }
      want += this.startled * 1.2;
      if (want > 0.05) b.heading += turnTo(Math.atan2(dx, dz), b.heading) * Math.min(1, dt * 2.6);
      b.pace += (want - b.pace) * Math.min(1, dt * 2.5);
      const nx = b.x + Math.sin(b.heading) * b.pace * dt;
      const nz = b.z + Math.cos(b.heading) * b.pace * dt;
      if (heightAt(nx, nz) < -0.35) { b.x = nx; b.z = nz; }
      else if (i === 0) this.until = 0;
      b.group.position.set(b.x, Math.max(-0.02, swell(b.x, b.z, time) * 0.5), b.z);
      b.group.rotation.set(Math.sin(time * 1.9 + i) * 0.03 - this.startled * 0.2, b.heading, Math.sin(time * 4 + i * 2) * 0.05 * Math.min(1, b.pace));
    });
  }
}

export class Sails {
  private boats: Array<{ group: THREE.Group; x: number; from: number; speed: number }> = [];

  constructor(scene: THREE.Scene, materials: Materials) {
    [[-138, -150, 1.5, 0xf3e3c4], [-165, -235, 1.35, 0xb5583f], [-150, 170, -1.4, 0xe9cfa0], [-190, 60, -0.9, 0xd9d6c8]].forEach(([x, from, speed, colour], i) => {
      const b = new Builder();
      addHull(b, 9, 1.5, i % 2 ? 0x36506e : 0x6b3f2a, 0xd9b070);
      b.post('wood', 0.07, 0.11, 9.6, 0, 4.8, 0.6, 0x7d5a3c, 7);
      const sail = new THREE.BufferGeometry();
      // A tall sail and a jib, bellied a little to leeward.
      sail.setAttribute('position', new THREE.Float32BufferAttribute([
        0, 1.3, 0.4, 0.6, 1.4, -3.9, 0.7, 5.2, -1.6, 0, 1.3, 0.4, 0.7, 5.2, -1.6, 0, 9.3, 0.5,
        0, 1.2, 4.2, 0.4, 1.5, 1.0, 0.4, 5, 1.7, 0, 1.2, 4.2, 0.4, 5, 1.7, 0, 8.2, 0.8,
      ], 3));
      sail.computeVertexNormals();
      b.add('cloth', sail, colour);
      const group = new THREE.Group();
      b.build(materials, group, false);
      group.rotation.y = speed > 0 ? 0 : Math.PI;
      scene.add(group);
      this.boats.push({ group, x, from, speed });
    });
  }

  update(time: number, day: number): void {
    const leaving = smooth(262, 290, day);
    for (const b of this.boats) {
      b.group.visible = leaving < 1;
      if (!b.group.visible) continue;
      const z = b.from + day * b.speed;
      b.group.position.set(b.x - leaving * 70, swell(b.x, z, time) * 1.5, z);
      b.group.rotation.z = -0.09 + Math.sin(time * 0.6 + b.x) * 0.03;
    }
  }
}
