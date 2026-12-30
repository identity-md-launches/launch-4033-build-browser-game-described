// The people who take the ferry. Someone walks out along a jetty, waves,
// steps aboard when the ferry lies alongside, rides, and steps off where they
// were going. Nobody leaves for being kept waiting. More people come down to
// a jetty from which open lily lights can be seen, and the bell calls them too.
import * as THREE from 'three';
import type { Materials } from './builder';
import { DECK_Y, type Ferry, SEATS } from './ferry';
import { DECK, JETTIES, mix, onJetty, turnTo } from './map';
import { type Looks, Person } from './people';

type Where = 'away' | 'arriving' | 'waiting' | 'boarding' | 'aboard' | 'landing' | 'leaving';

interface Trait { name: string; looks: Looks; hello: string; thanks: string }

const TRAITS: Trait[] = [
  { name: 'Ines', looks: { coat: 0xc8563f, hat: 0xf0dcb8, hatKind: 'scarf', size: 1 }, hello: 'No hurry. I like the long way round.', thanks: 'Smoothest crossing all week.' },
  { name: 'Old Tomas', looks: { coat: 0x4d5b6a, hat: 0x2c3440, hatKind: 'cap', size: 1.04 }, hello: 'I fished this bay for forty years.', thanks: 'Mind the swell, pilot. Good evening.' },
  { name: 'Wren', looks: { coat: 0xe2a63a, hat: 0xb5503c, hatKind: 'cap', size: 0.76 }, hello: 'Will you ring the bell? Please?', thanks: 'I counted nine gulls!' },
  { name: 'Mrs. Okafor', looks: { coat: 0x5d7f56, hat: 0xd79a3e, hatKind: 'scarf', size: 0.98 }, hello: 'I have a lantern to hang before dark.', thanks: 'There. Now the jetty looks awake.' },
  { name: 'Bashir', looks: { coat: 0x3f6b8a, hat: 0xd9b56c, hatKind: 'straw', size: 1.06 }, hello: 'My sister is saving me a cup of tea.', thanks: 'I needed that. The water, I mean.' },
  { name: 'Lotte', looks: { coat: 0x9a5b83, hat: 0xf3e8d2, hatKind: 'cap', size: 0.94 }, hello: 'Look at the colour of the water.', thanks: 'I will draw this when I am home.' },
  { name: 'Captain Reyes', looks: { coat: 0x26313f, hat: 0xf3e8d2, hatKind: 'cap', size: 1.08 }, hello: 'Retired. I only ride now.', thanks: 'Fine handling. I would have hired you.' },
  { name: 'June', looks: { coat: 0x6fa3a0, hat: 0xc8563f, hatKind: 'scarf', size: 0.8 }, hello: 'The fireworks are tonight, you know.', thanks: 'See you at the fireworks!' },
  { name: 'Piet', looks: { coat: 0x8a6a48, hat: 0xd9b56c, hatKind: 'straw', size: 1.1 }, hello: 'I can hear your bell from my bench.', thanks: 'That was the best part of my day.' },
];

export interface Rider {
  trait: Trait;
  person: Person;
  where: Where;
  from: number;
  to: number;
  seat: number;
  /** Seconds in this state, or the distance walked. */
  t: number;
  stand: number;
  start: THREE.Vector3;
  /** Came down because of the lily lights. */
  drawn: boolean;
}

/** What the riders need to know of the evening around them. */
export interface Evening { more: boolean; near: number; rain: number; lights: readonly number[] }

const UP = new THREE.Vector3(0, 1, 0);

export class Passengers {
  readonly riders: Rider[];
  /** Who is waiting beside the ferry when the day begins. */
  first: Rider | null = null;
  private next = 0;
  private wait = 0;
  private lastTo = -1;
  private spot = new THREE.Vector3();
  private seat = new THREE.Vector3();
  private turn = new THREE.Quaternion();
  private gap = 0;

  constructor(scene: THREE.Scene, materials: Materials, private onBoard: (r: Rider) => void, private onLand: (r: Rider) => void, private onDrawn: (r: Rider) => void) {
    this.riders = TRAITS.map((trait, i) => {
      const person = new Person(materials, trait.looks, i * 2 + 1);
      person.group.visible = false;
      scene.add(person.group);
      return { trait, person, where: 'away', from: 0, to: 0, seat: -1, t: 0, stand: 0, start: new THREE.Vector3(), drawn: false };
    });
  }

  reset(): void {
    for (const r of this.riders) { r.where = 'away'; r.person.group.visible = false; r.seat = -1; }
    this.next = 0;
    this.wait = 14;
    this.gap = 0;
    // The first is already on the Ferry Steps, bound for the market.
    // They have been there a while, and step over almost at once.
    this.first = this.bring(0, 1, true);
    if (this.first) this.first.t = 0.8;
  }

  /** The bell: someone sets out at once for a jetty where nobody is waiting. Returns whether anyone does. */
  call(jetty: number): boolean {
    if (this.riders.some((r) => r.from === jetty && (r.where === 'waiting' || r.where === 'arriving')) || this.waiting.length > 3) return false;
    const others = [0, 1, 2, 3].filter((j) => j !== jetty && j !== this.lastTo);
    this.wait = Math.max(this.wait, 7);
    return this.bring(jetty, others[Math.floor(Math.random() * others.length)], false) !== null;
  }

  get aboard(): Rider[] { return this.riders.filter((r) => r.where === 'aboard' || r.where === 'boarding'); }
  get waiting(): Rider[] { return this.riders.filter((r) => r.where === 'waiting' || r.where === 'arriving'); }
  /** Everyone walking on the planks just now. */
  get walking(): Rider[] { return this.riders.filter((r) => r.where === 'arriving' || r.where === 'leaving'); }
  /** True while someone is stepping over the ferry's side. */
  get crossing(): boolean { return this.riders.some((r) => r.where === 'boarding' || r.where === 'landing'); }

  hasBusiness(jetty: number): boolean {
    return this.riders.some((r) => (r.where === 'waiting' && r.from === jetty && this.freeSeat() >= 0) || (r.where === 'aboard' && r.to === jetty));
  }

  private freeSeat(): number {
    for (let i = 0; i < SEATS.length; i += 1) if (!this.riders.some((r) => r.seat === i)) return i;
    return -1;
  }

  private bring(from: number, to: number, already: boolean): Rider | null {
    for (let k = 0; k < this.riders.length; k += 1) {
      const r = this.riders[(this.next + k) % this.riders.length];
      if (r.where !== 'away') continue;
      this.next = (this.next + k + 1) % this.riders.length;
      r.from = from;
      r.to = to;
      this.lastTo = to;
      r.where = already ? 'waiting' : 'arriving';
      r.t = already ? 0 : -(JETTIES[from].walk + 1);
      r.stand = (Math.random() - 0.5) * 3.4;
      r.person.group.visible = true;
      r.drawn = false;
      return r;
    }
    return null;
  }

  /** moored is the jetty the ferry lies at, or -1. evening.more is false once no one else sets out. */
  update(dt: number, time: number, ferry: Ferry, moored: number, evening: Evening): void {
    const { more, near, lights } = evening;
    const lure = [0, 1, 2, 3].filter((j) => lights[j] > 0);
    this.wait -= dt;
    this.gap -= dt;
    if (more && this.wait <= 0 && this.waiting.length < (lure.length > 0 ? 3 : 2)) {
      this.wait = lure.length > 0 ? 5 : 9;
      const open = [0, 1, 2, 3].filter((j) => j !== near && !this.riders.some((r) => (r.from === j && (r.where === 'waiting' || r.where === 'arriving')) || (r.to === j && r.where === 'leaving')));
      if (open.length > 0) {
        // Most of the time, to where there are lily lights to see.
        const bright = open.filter((j) => lure.includes(j));
        const drawn = bright.length > 0 && Math.random() < 0.75;
        const from = drawn ? bright[Math.floor(Math.random() * bright.length)] : open[Math.floor(Math.random() * open.length)];
        // Not where the last one was going, so the evening visits every shore.
        const others = [0, 1, 2, 3].filter((j) => j !== from && j !== this.lastTo);
        const r = this.bring(from, others[Math.floor(Math.random() * others.length)], false);
        if (r && drawn) { r.drawn = true; this.onDrawn(r); }
      }
    }
    for (const r of this.riders) { this.step(r, dt, time, ferry, moored); if (r.where !== 'away') r.person.shelter(dt, evening.rain > 0.3); }
  }

  private step(r: Rider, dt: number, time: number, ferry: Ferry, moored: number): void {
    const g = r.person.group;
    if (r.where === 'away') return;
    if (r.where === 'arriving' || r.where === 'leaving') {
      const out = r.where === 'arriving';
      const j = JETTIES[out ? r.from : r.to];
      r.t += dt * 1.9 * (out ? 1 : -1);
      const z = Math.min(0.6, r.t);
      // Along the middle of the walkway, then out to their own place on the platform.
      const p = onJetty(j, r.stand * Math.max(0, Math.min(1, (z + 1.6) / 2.2)), z);
      g.position.set(p.x, DECK, p.z);
      g.quaternion.setFromAxisAngle(UP, j.turn + (out ? 0 : Math.PI));
      r.person.pose(dt, time + r.stand, false, 1, false);
      if (out && r.t >= 0.6) { r.where = 'waiting'; r.t = 0; }
      if (!out && r.t < -(j.walk + 1)) { r.where = 'away'; g.visible = false; }
      return;
    }
    if (r.where === 'waiting') {
      const j = JETTIES[r.from];
      r.t += dt;
      const p = onJetty(j, r.stand, 0.6);
      g.position.set(p.x, DECK, p.z);
      // They watch the ferry, and wave when it is near or now and then.
      const toFerry = Math.atan2(ferry.x - p.x, ferry.z - p.z);
      g.quaternion.setFromAxisAngle(UP, j.turn + Math.max(-1.1, Math.min(1.1, turnTo(toFerry, j.turn))));
      const away = Math.hypot(ferry.x - p.x, ferry.z - p.z);
      r.person.pose(dt, time + r.stand, moored !== r.from && (away < 46 || Math.sin(time * 0.7 + r.stand * 3) > -0.1), 0, false);
      const seat = this.freeSeat();
      if (moored === r.from && seat >= 0 && this.gap <= 0 && r.t > 1.4) {
        this.gap = 0.8;
        r.seat = seat;
        r.where = 'boarding';
        r.t = 0;
        r.start.copy(g.position);
      }
      return;
    }
    // On the boat, or on the way over its side.
    const s = SEATS[Math.max(0, r.seat)];
    ferry.toWorld(this.seat.set(s.x, DECK_Y, s.z));
    this.turn.setFromAxisAngle(UP, ferry.heading + s.turn);
    if (r.where === 'boarding') {
      r.t += dt / 1.1;
      const t = Math.min(1, r.t);
      g.position.lerpVectors(r.start, this.seat, t);
      g.position.y = mix(r.start.y, this.seat.y, t * t) + Math.sin(Math.PI * t) * 0.4;
      g.quaternion.slerp(this.turn, Math.min(1, dt * 4));
      r.person.pose(dt, time, false, 1 - t, false);
      if (t >= 1) { r.where = 'aboard'; r.t = 0; this.onBoard(r); }
      return;
    }
    if (r.where === 'aboard') {
      r.t += dt;
      g.position.copy(this.seat);
      g.quaternion.copy(this.turn);
      r.person.pose(dt, time + r.seat, Math.sin(time * 0.31 + r.seat * 2) > 0.985, 0, true);
      if (moored === r.to && this.gap <= 0 && r.t > 0.6) {
        this.gap = 0.8;
        r.where = 'landing';
        r.t = 0;
      }
      return;
    }
    // Landing: a step up on to the platform.
    r.t += dt / 1.1;
    const t = Math.min(1, r.t);
    const p = onJetty(JETTIES[r.to], r.stand, 0.6);
    this.spot.set(p.x, DECK, p.z);
    g.position.lerpVectors(this.seat, this.spot, t);
    g.position.y = mix(this.seat.y, DECK, Math.min(1, t * 1.6)) + Math.sin(Math.PI * t) * 0.35;
    r.person.pose(dt, time, false, 1 - t, false);
    if (t >= 1) {
      r.where = 'leaving';
      r.seat = -1;
      r.t = 0.6;
      this.onLand(r);
    }
  }
}
