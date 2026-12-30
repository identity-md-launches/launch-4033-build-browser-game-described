// The harbour's people: small figures in coats and hats. Everyone waiting on a
// jetty, riding the ferry, or keeping a light is one of these.
import * as THREE from 'three';
import { Builder, type Materials, place } from './builder';

export interface Looks { coat: number; hat: number; hatKind: 'straw' | 'cap' | 'scarf'; size: number }

const SKIN = [0xe0ac86, 0xc78a62, 0x8d5a3c, 0xf0c5a2, 0xa8704b];

export class Person {
  readonly group = new THREE.Group();
  private arm = new THREE.Group();
  private other = new THREE.Group();
  private body = new THREE.Group();
  private lifted = 0;
  private brolly = new THREE.Group();
  private sheltered = 0;

  constructor(materials: Materials, looks: Looks, seed: number) {
    const skin = SKIN[seed % SKIN.length];
    const b = new Builder();
    const coat = [[0.02, 0], [0.27, 0.02], [0.25, 0.3], [0.2, 0.62], [0.22, 0.9], [0.17, 1.06], [0.07, 1.13]].map(([r, y]) => new THREE.Vector2(r, y));
    b.add('cloth', new THREE.LatheGeometry(coat, 12), looks.coat, place(0, 0.12, 0, 0, 1, 1, 0.82));
    b.add('cloth', new THREE.TorusGeometry(0.12, 0.05, 6, 12), looks.hat, place(0, 1.24, 0, 0, 1, 1, 1, Math.PI / 2));
    b.box('wood', 0.12, 0.14, 0.24, -0.11, 0.07, 0.03, 0x3a2a20);
    b.box('wood', 0.12, 0.14, 0.24, 0.11, 0.07, 0.03, 0x3a2a20);
    b.add('plaster', new THREE.SphereGeometry(0.155, 14, 10), skin, place(0, 1.4, 0, 0, 1, 1.12, 1));
    b.add('plaster', new THREE.SphereGeometry(0.03, 6, 5), skin, place(0, 1.39, 0.155));
    b.add('wood', new THREE.SphereGeometry(0.02, 6, 5), 0x1d1512, place(-0.055, 1.43, 0.14));
    b.add('wood', new THREE.SphereGeometry(0.02, 6, 5), 0x1d1512, place(0.055, 1.43, 0.14));
    // Hair under the hat, a mouth, buttons down the coat and a belt.
    const hair = [0x2a1d16, 0x6b4a32, 0xb9b2a6, 0x3a2a20, 0x8a5a34][(seed * 3 + 1) % 5];
    if (looks.hatKind !== 'scarf') b.add('cloth', new THREE.SphereGeometry(0.165, 12, 8, 0, 6.29, 0, 1.9), hair, place(0, 1.42, -0.03, 0, 1, 1, 1, -0.35));
    b.box('cloth', 0.06, 0.012, 0.02, 0, 1.335, 0.142, 0x8a3f34);
    for (const y of [0.98, 0.84, 0.7]) b.add('brass', new THREE.SphereGeometry(0.017, 6, 5), 0xe0b45a, place(0, y, 0.182));
    b.add('wood', new THREE.TorusGeometry(0.208, 0.02, 5, 14), 0x4a3324, place(0, 0.68, 0, 0, 1, 1, 0.84, Math.PI / 2));
    if (looks.hatKind === 'straw') {
      b.add('wood', new THREE.ConeGeometry(0.36, 0.2, 16), 0xd9b56c, place(0, 1.6, 0));
    } else if (looks.hatKind === 'cap') {
      b.add('cloth', new THREE.SphereGeometry(0.17, 12, 8, 0, 6.29, 0, 1.6), looks.hat, place(0, 1.45, 0));
      b.box('cloth', 0.2, 0.025, 0.14, 0, 1.47, 0.19, looks.hat);
    } else {
      b.add('cloth', new THREE.SphereGeometry(0.18, 12, 8, 0, 6.29, 0, 2.0), looks.hat, place(0, 1.42, -0.025));
    }
    b.build(materials, this.body);
    for (const [arm, side] of [[this.arm, 1], [this.other, -1]] as Array<[THREE.Group, number]>) {
      const a = new Builder();
      a.add('cloth', new THREE.CylinderGeometry(0.055, 0.075, 0.46, 7), looks.coat, place(0, -0.21, 0));
      a.add('plaster', new THREE.SphereGeometry(0.06, 8, 6), skin, place(0, -0.47, 0));
      a.build(materials, arm);
      arm.position.set(side * 0.2, 1.08, 0);
      this.body.add(arm);
    }
    // An umbrella, for the shower.
    const cover = new Builder();
    cover.add('cloth', new THREE.ConeGeometry(0.78, 0.34, 9, 1, true), looks.hatKind === 'straw' ? 0xb5503c : looks.hat, place(0, 0.95, 0));
    cover.add('cloth', new THREE.CylinderGeometry(0.02, 0.02, 1.15, 5), 0x3a2a20, place(0, 0.5, 0));
    cover.build(materials, this.brolly);
    this.brolly.position.set(-0.24, 1.02, 0.14);
    this.brolly.visible = false;
    this.body.add(this.brolly);
    this.group.add(this.body);
    this.group.scale.setScalar(looks.size);
  }

  /** Puts the umbrella up or down. */
  shelter(dt: number, wet: boolean): void {
    this.sheltered += ((wet ? 1 : 0) - this.sheltered) * Math.min(1, dt * 4);
    this.brolly.visible = this.sheltered > 0.03;
    if (!this.brolly.visible) return;
    this.brolly.scale.set(this.sheltered, 1, this.sheltered);
    this.other.rotation.set(-1.5 * this.sheltered, 0, -0.1);
  }

  /** waving lifts an arm; pace swings both as the figure walks; seated folds it down a little. */
  pose(dt: number, time: number, waving: boolean, pace: number, seated: boolean): void {
    this.lifted += ((waving ? 1 : 0) - this.lifted) * Math.min(1, dt * 6);
    const swing = Math.sin(time * 8) * 0.6 * pace;
    this.arm.rotation.set(swing, 0, 0.16 + this.lifted * (2.5 + Math.sin(time * 7.5) * 0.34));
    this.other.rotation.set(-swing, 0, -0.16);
    this.body.position.y = (seated ? -0.3 : 0) + Math.abs(Math.sin(time * 8)) * 0.05 * pace + Math.sin(time * 1.7) * 0.006;
    this.body.rotation.z = Math.sin(time * 1.3) * 0.02 + this.lifted * Math.sin(time * 3.7) * 0.03;
  }

  /** Bends one arm forward to a tiller or an oar. */
  hold(time: number, effort: number): void {
    const pull = Math.sin(time * 2.6) * 0.35 * effort;
    this.arm.rotation.set(-1.1 + pull, 0, 0.1);
    this.other.rotation.set(-1.0 + pull, 0, -0.1);
    this.body.rotation.x = pull * 0.22;
  }
}
