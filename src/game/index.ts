// Night Ferry. A small wooden ferry, a harbour hung with paper lanterns, and
// one evening from late afternoon to night. People wave from four jetties and
// are taken where they are going; a crate of oranges goes to the teahouse; the
// lighthouse keeper listens for the brass bell; there are fireworks to stop
// and watch from the middle of the bay. The day ends when the last lantern is
// lit, by the player or, if they would rather drift, by a neighbour.
//
// This file is the evening: what happens when, and what the player is told.
// The place is in harbour.ts, its shape in map.ts, the hour in sky.ts, the bay
// in water.ts, the boat in ferry.ts, its riders in passengers.ts.
import * as THREE from 'three';
import type { Game, GameDefinition, InputState, Kit, RunOptions } from '../platform/kit/types';
import { createSound } from './audio';
import { Builder, makeMaterials, place } from './builder';
import { Fireworks, Gulls, Sparks } from './effects';
import { CRATE_PLACE, Ferry, TOP_SPEED } from './ferry';
import { buildHarbour, GROUP } from './harbour';
import {
  BARGE, BOATYARD, BUOYS, DECK, JETTIES, LIGHTHOUSE, MARKET, MIDDLE, STEPS, TEAHOUSE,
  clamp, heightAt, mix, onJetty, shoreRadius, smooth, turnTo,
} from './map';
import { clearOverlay, drawOverlay, type Pin, type PinKind } from './overlay';
import { Passengers, type Rider } from './passengers';
import { createPicture } from './picture';
import { buildSky } from './sky';
import { buildWater } from './water';

// The evening, in seconds of play.
const ORANGES_AT = 24;
const KEEPER_AT = 100;
const LAST_BOARDING = 200;
const SHOW_AT = 212;
const SHOW_ENDS = 248;
const LAST_AT = 252;
const DAY_ENDS = 318;
const EPILOGUE = 6;

const LANTERNS = BUOYS.length + JETTIES.length + 3; // the stalls, the lighthouse and the last one
const REACH = 9.5;

type Crate = 'none' | 'waiting' | 'loading' | 'aboard' | 'landing' | 'done';

function setup(kit: Kit): Game {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, 16 / 9, 0.3, 1100);
  kit.renderer.toneMappingExposure = 1.12;
  const sky = buildSky(kit, scene);
  const materials = makeMaterials(kit);
  const harbour = buildHarbour(kit, scene, materials);
  const water = buildWater(kit, scene, sky);
  const ferry = new Ferry(materials);
  scene.add(ferry.group);
  const lamp = new THREE.PointLight(0xffb878, 0, 18, 1.4);
  scene.add(lamp);
  const sparks = new Sparks(kit.quality === 'low' ? 1100 : 4200);
  scene.add(sparks.points);
  const gulls = new Gulls(scene, materials.cloth);
  const sound = createSound(kit);
  const fireworks = new Fireworks(sparks, kit.quality === 'low' ? 80 : 210, (size) => sound.burst(size), () => sound.play('rise'));
  const draw = createPicture(kit, scene, camera, water);

  // The crate of oranges.
  const crate = new THREE.Group();
  const packer = new Builder();
  for (const y of [0.08, 0.26]) for (const s of [-1, 1]) {
    packer.box('wood', 0.86, 0.15, 0.04, 0, y, s * 0.29, 0xd2a870);
    packer.box('wood', 0.04, 0.15, 0.6, s * 0.42, y, 0, 0xc09258);
  }
  packer.box('wood', 0.84, 0.04, 0.58, 0, 0.02, 0, 0xb58a5c);
  for (let i = 0; i < 23; i += 1) packer.add('leaf', new THREE.SphereGeometry(0.105, 9, 7), i % 4 ? 0xff8d1f : 0xffa23a, place(-0.31 + (i % 5) * 0.155 + (i > 14 ? 0.08 : 0), i > 14 ? 0.44 : 0.3, -0.17 + (Math.floor(i / 5) % 3) * 0.17, i));
  packer.build(materials, crate);
  scene.add(crate);

  // ---- the evening so far ----------------------------------------------------
  let hour = 112;
  let clock = 0;
  let playing = false;
  let over = false;
  let ending = -1;
  let score = 0;
  let progress = 0;
  let lit = 0;
  let litByYou = 0;
  let carried = 0;
  let distance = 0;
  let bellRings = 0;
  let watched = 0;
  let crateIs: Crate = 'none';
  let crateT = 0;
  let keeperHeard = false;
  let toldKeeper = false;
  let toldShow = false;
  let toldLast = false;
  let toldNeighbours = false;
  let toldSea = false;
  let nextShell = 0;
  let nextLeap = 6;
  let moored = -1;
  let mooredSince = 0;
  let near = -1;
  let castOff = 0;
  let released = false;
  let bumped = 0;
  const visited = new Set<number>();
  const crateFrom = new THREE.Vector3();
  const crateTo = new THREE.Vector3();

  // What is said, one thing at a time.
  const lines: Array<{ text: string; seconds: number }> = [];
  let sayFor = 0;
  const tell = (text: string, seconds = 4.2): void => {
    if (ending >= 0) return; // the last line of the evening is the last
    if (lines.length >= 3) lines.shift();
    lines.push({ text, seconds });
  };
  const speak = (dt: number): void => {
    sayFor -= dt;
    if (sayFor > (lines.length > 0 ? 1.4 : 0)) return;
    const next = lines.shift();
    if (!next) return;
    sayFor = next.seconds;
    kit.hud.say(next.text, next.seconds);
  };

  const lightUp = (group: number, x: number, y: number, z: number, you: boolean): boolean => {
    if (harbour.lanterns.isLit(group)) return false;
    harbour.lanterns.light(group, clock);
    lit += 1;
    sparks.kindle(x, y, z, 20);
    if (you) { litByYou += 1; score += 20; sound.play('kindle'); }
    return true;
  };
  const lightJetty = (j: number, you: boolean): boolean => {
    const p = onJetty(JETTIES[j], 0, 0);
    return lightUp(j, p.x, DECK + 2.4, p.z, you);
  };
  const lightStalls = (you: boolean): boolean => {
    const j = JETTIES[MARKET];
    return lightUp(GROUP.stalls, j.x - j.ox * 17, 3.4, j.z - j.oz * 17, you);
  };
  const lightLamp = (you: boolean): boolean => {
    harbour.beacon.blinking = false;
    harbour.beacon.lit = true;
    return lightUp(GROUP.beacon, harbour.lampAt.x, harbour.lampAt.y, harbour.lampAt.z, you);
  };

  const passengers = new Passengers(scene, materials, (r: Rider) => {
    sound.play('board');
    tell(`${r.trait.name}, for ${JETTIES[r.to].called}: "${r.trait.hello}"`, 5);
    lightJetty(r.from, true);
  }, (r: Rider) => {
    carried += 1;
    score += 50;
    sound.play('land');
    tell(`${r.trait.name}: "${r.trait.thanks}"`, 4);
    lightJetty(r.to, true);
  });

  // ---- the camera ------------------------------------------------------------
  const focus = new THREE.Vector3();
  let camYaw = 0;
  let camPitch = 0.24;
  let camFar = 11.5;
  let gaze = 0;
  let sinceLook = 9;
  let wide = 11.5;
  let menuRoom = 4.5;

  /** lift raises what the camera looks at, to see the sky; aside turns it to leave room for a menu on the left. */
  const placeCamera = (dt: number, snap: boolean, far: number, lift: number, aside = 0): void => {
    const ease = snap ? 1 : 1 - Math.exp(-dt * 6);
    focus.x += (ferry.x + Math.sin(ferry.heading) * 0.9 - focus.x) * ease;
    focus.z += (ferry.z + Math.cos(ferry.heading) * 0.9 - focus.z) * ease;
    focus.y = 1.75;
    // Come in closer rather than stand among the houses.
    let room = far;
    for (let i = 0; i < 9; i += 1) {
      const x = focus.x - Math.sin(camYaw) * Math.cos(camPitch) * room;
      const z = focus.z - Math.cos(camYaw) * Math.cos(camPitch) * room;
      if (Math.hypot(x, z) - shoreRadius(Math.atan2(z, x)) < 3.2) break;
      room *= 0.87;
    }
    camFar += (room - camFar) * (snap ? 1 : 1 - Math.exp(-dt * 3.5));
    const flat = Math.cos(camPitch) * camFar;
    const x = focus.x - Math.sin(camYaw) * flat;
    const z = focus.z - Math.cos(camYaw) * flat;
    const y = Math.max(0.95, heightAt(x, z) + 1.5, focus.y + Math.sin(camPitch) * camFar);
    gaze += (Math.max(lift, Math.max(0, 0.1 - camPitch) * 24) - gaze) * (snap ? 1 : 1 - Math.exp(-dt * 1.8));
    camera.position.set(x, y, z);
    camera.lookAt(focus.x + Math.cos(camYaw) * aside, focus.y + 0.5 + gaze, focus.z - Math.sin(camYaw) * aside);
    camera.updateMatrixWorld();
  };

  // ---- everything that moves whether or not a day is being played ------------
  const flash = new THREE.Color();
  const buffer = new THREE.Vector2();
  const animate = (dt: number): void => {
    clock += dt;
    fireworks.update(dt);
    flash.copy(fireworks.colour).multiplyScalar(kit.reducedMotion ? 0 : fireworks.light * 0.5);
    sky.set(hour, ferry.x, ferry.z, clock, flash);
    const night = sky.light.night;
    harbour.update(dt, clock, hour, night);
    const dusk = smooth(84, 128, hour);
    ferry.animate(dt, clock, dusk, kit.reducedMotion);
    lamp.position.copy(ferry.lampAt);
    lamp.intensity = dusk * mix(4.5, 9, night) * (0.96 + 0.04 * Math.sin(clock * 7));
    water.update(clock, ferry.x, ferry.z, ferry.heading, clamp(Math.abs(ferry.speed) / TOP_SPEED, 0, 1));
    gulls.update(dt, clock, night);

    crate.visible = crateIs !== 'none';
    if (crateIs === 'waiting') { crate.position.copy(harbour.crateAt); crate.rotation.set(0, JETTIES[MARKET].turn + 0.2, 0); }
    else if (crateIs === 'aboard') { ferry.toWorld(crate.position.copy(CRATE_PLACE)); crate.rotation.set(0, ferry.heading, 0); }
    else if (crateIs === 'loading' || crateIs === 'landing') {
      crateT = Math.min(1, crateT + dt / 1.2);
      const board = ferry.toWorld(crateTo.copy(CRATE_PLACE));
      if (crateIs === 'loading') crate.position.lerpVectors(harbour.crateAt, board, crateT);
      else crate.position.lerpVectors(board, crateFrom, crateT);
      crate.position.y += Math.sin(Math.PI * crateT) * 1.1;
    }

    // Fireflies along the shore, and a mote off the ferry's lantern now and then.
    if (night > 0.35 && Math.random() < dt * 9) {
      const a = Math.random() * 6.28;
      if (Math.abs(turnTo(a, Math.PI)) > 0.5) {
        const r = shoreRadius(a) + 1 + Math.random() * 9;
        const x = Math.cos(a) * r;
        const z = Math.sin(a) * r;
        sparks.emit({ x, y: heightAt(x, z) + 0.5 + Math.random() * 2, z, vx: Math.random() - 0.5, vy: 0.12, vz: Math.random() - 0.5, life: 3.5, size: 0.2, r: 1.1, g: 1.5, b: 0.4 });
      }
    }
    if (Math.random() < dt * 1.4 * dusk) sparks.emit({ x: ferry.lampAt.x, y: ferry.lampAt.y, z: ferry.lampAt.z, vx: (Math.random() - 0.5) * 0.3, vy: 0.4, vz: (Math.random() - 0.5) * 0.3, life: 1.6, size: 0.07, r: 1.8, g: 0.8, b: 0.25, lift: 0.1 });
    // Foam thrown up at the bow when the ferry is making way.
    if (ferry.speed > 3 && Math.random() < dt * ferry.speed * 3.2) {
      const side = Math.random() < 0.5 ? -1 : 1;
      const fx = Math.sin(ferry.heading);
      const fz = Math.cos(ferry.heading);
      const k = mix(0.55, 0.12, night);
      sparks.emit({ x: ferry.x + fx * 2.8 + fz * side * 0.7, y: 0.1, z: ferry.z + fz * 2.8 - fx * side * 0.7, vx: fz * side * 1.2 + fx * 1.4, vy: 0.9 + Math.random() * 0.5, vz: -fx * side * 1.2 + fz * 1.4, life: 0.6, size: 0.2, r: k, g: k, b: k * 1.05, lift: -3.4 });
    }
    // A fish jumps.
    nextLeap -= dt;
    if (nextLeap <= 0) {
      nextLeap = 5 + Math.random() * 9;
      const a = Math.random() * 6.28;
      const x = ferry.x + Math.cos(a) * 13;
      const z = ferry.z + Math.sin(a) * 13;
      const k = mix(0.8, 0.22, night);
      if (heightAt(x, z) < -2) for (let i = 0; i < 12; i += 1) {
        sparks.emit({ x, y: 0.1, z, vx: (Math.random() - 0.5) * 1.6, vy: 1.4 + Math.random() * 1.7, vz: (Math.random() - 0.5) * 1.6, life: 0.8, size: 0.13, r: k, g: k, b: k, lift: -5 });
      }
    }
    kit.renderer.getDrawingBufferSize(buffer);
    sparks.update(dt, buffer.y, camera.fov);
  };

  // ---- what can be done ------------------------------------------------------
  const toKeeper = (): number => Math.hypot(ferry.x - LIGHTHOUSE.x, ferry.z - LIGHTHOUSE.z);
  const inMiddle = (spare = 0): boolean => Math.hypot(ferry.x - MIDDLE.x, ferry.z - MIDDLE.z) < MIDDLE.radius + spare;

  const ringBell = (): void => {
    bellRings += 1;
    ferry.ring();
    sound.play('bell');
    gulls.scatter();
    if (!harbour.beacon.blinking) return;
    if (toKeeper() > LIGHTHOUSE.hears) {
      tell('The keeper is listening, but you are too far off. Go closer to the lighthouse.', 4);
      return;
    }
    keeperHeard = true;
    score += 80;
    lightLamp(true);
    sound.play('answer');
    tell('The keeper answers your bell, and the great lamp comes on.', 5);
  };

  /** Whether there is a reason to bring the ferry in at a jetty without being asked. */
  const hasBusiness = (j: number): boolean =>
    passengers.hasBusiness(j) || (j === MARKET && crateIs === 'waiting') || (j === TEAHOUSE && crateIs === 'aboard') || (j === STEPS && hour >= LAST_AT);

  const lightLast = (you: boolean): void => {
    if (you) score += 30;
    lightUp(GROUP.last, harbour.lastAt.x, harbour.lastAt.y - 1.2, harbour.lastAt.z, you);
    sound.play('last');
    sparks.kindle(harbour.lastAt.x, harbour.lastAt.y - 1, harbour.lastAt.z, 60);
    lines.length = 0;
    sayFor = 0;
    tell(you ? 'You hold up the taper, and the last lantern takes the flame.' : 'On the Ferry Steps a neighbour lights the last lantern, and waves to you.', EPILOGUE);
    ending = 0;
  };

  const atJetty = (j: number, reach: boolean): void => {
    visited.add(j);
    if (j === MARKET && crateIs === 'waiting') {
      crateIs = 'loading';
      crateT = 0;
      sound.play('crate');
      tell('Oranges for the Teahouse. The stallholders light the market behind you.', 4.5);
      lightStalls(true);
    }
    if (j === TEAHOUSE && crateIs === 'aboard') {
      crateIs = 'landing';
      crateT = 0;
      const p = onJetty(JETTIES[TEAHOUSE], -2.4, -0.3);
      crateFrom.set(p.x, DECK + 0.02, p.z);
      score += 100;
      sound.play('crate');
      sound.play('land');
      tell('The Teahouse has its oranges. You can smell the cake from here.', 4.5);
      lightJetty(TEAHOUSE, true);
    }
    // Coming home for it is enough; whoever was already lying here reaches up for it.
    if (j === STEPS && hour >= LAST_AT && ending < 0 && (mooredSince >= LAST_AT || reach)) lightLast(true);
  };

  /** Neighbours light whatever the player has not reached, one place at a time, as the night comes on. */
  const neighbours = (): void => {
    const before = lit;
    if (hour > 184) lightStalls(false);
    JETTIES.forEach((_j, i) => { if (hour > 188 + i * 7) lightJetty(i, false); });
    if (hour > 210 && !harbour.beacon.lit) lightLamp(false);
    harbour.buoyAt.forEach((p, i) => { if (hour > 214 + i * 4) lightUp(GROUP.buoys + i, p.x, p.y, p.z, false); });
    if (lit > before && !toldNeighbours) { toldNeighbours = true; tell('Along the shore, neighbours are lighting the lanterns you have not reached.', 5); }
  };

  const finish = (): void => {
    over = true;
    playing = false;
    progress = 1;
    clearOverlay(kit.hud.canvas);
    const minutes = `${Math.floor(hour / 60)}:${String(Math.floor(hour % 60)).padStart(2, '0')}`;
    kit.end({
      won: true,
      title: 'The last lantern is lit',
      reason: carried === 0
        ? 'You let the evening go by from the water, and the harbour lit itself around you.'
        : carried === 1
          ? 'The harbour is bright from the quay to the lighthouse, and one person is where they meant to be.'
          : `The harbour is bright from the quay to the lighthouse, and ${carried} people are where they meant to be.`,
      results: [
        { label: 'Passengers carried', value: String(carried) },
        { label: 'Lanterns you lit', value: `${litByYou} of ${LANTERNS}` },
        { label: 'Oranges', value: crateIs === 'done' || crateIs === 'landing' ? 'At the Teahouse' : 'Keeping for tomorrow' },
        { label: 'Lighthouse keeper', value: keeperHeard ? 'Answered your bell' : 'Lit the lamp alone' },
        { label: 'Fireworks', value: watched >= 3 ? `Watched for ${Math.round(watched)} s` : 'Seen in passing' },
        { label: 'Time on the water', value: minutes },
      ],
    });
  };

  // ---- what the player is told and shown -------------------------------------
  const pins: Pin[] = [];
  /** Puts up the pins and returns the objective. The first thing found is the main one. */
  const guide = (): string => {
    pins.length = 0;
    if (ending >= 0) return 'The last lantern is lit';
    let goal = '';
    const add = (x: number, y: number, z: number, kind: PinKind, label: string, text: string): void => {
      const main = goal === '';
      if (!pins.some((p) => p.x === x && p.z === z)) pins.push({ x, y, z, label, kind, main });
      if (main) goal = text;
    };
    const atThe = (j: number, kind: PinKind, label: string, text: string): void => add(JETTIES[j].x, DECK + 4.6, JETTIES[j].z, kind, label, text);
    if (hour >= LAST_AT) atThe(STEPS, 'lantern', 'Last lantern', 'Light the last lantern at the Ferry Steps');
    else if (hour >= SHOW_AT) {
      if (inMiddle()) goal = 'Drift and watch the fireworks';
      else add(MIDDLE.x, 2.4, MIDDLE.z, 'watch', 'Middle of the bay', 'Watch the fireworks from the middle of the bay');
    }
    if (harbour.beacon.blinking && toKeeper() < LIGHTHOUSE.hears) add(LIGHTHOUSE.x, harbour.lampAt.y + 3, LIGHTHOUSE.z, 'bell', 'Keeper', 'Ring the bell for the lighthouse keeper');
    for (const r of passengers.aboard) atThe(r.to, 'land', JETTIES[r.to].name, `Take ${r.trait.name} to ${JETTIES[r.to].called}`);
    if (crateIs === 'aboard' || crateIs === 'loading') atThe(TEAHOUSE, 'crate', 'Teahouse', 'Take the oranges to the Teahouse');
    if (harbour.beacon.blinking) add(LIGHTHOUSE.x, harbour.lampAt.y + 3, LIGHTHOUSE.z, 'bell', 'Lighthouse', 'Ring the bell near the lighthouse');
    for (const r of passengers.waiting) atThe(r.from, 'wave', JETTIES[r.from].name, `Someone is waving at ${JETTIES[r.from].called}`);
    if (crateIs === 'waiting') atThe(MARKET, 'crate', 'Oranges', 'Collect the oranges at Market Quay');
    // The nearest unlit buoy, once it is close enough to be worth a detour.
    let best = 34;
    let which = -1;
    BUOYS.forEach((b, i) => { const d = Math.hypot(b.x - ferry.x, b.z - ferry.z); if (!harbour.lanterns.isLit(GROUP.buoys + i) && d < best) { best = d; which = i; } });
    if (which >= 0) pins.push({ x: BUOYS[which].x, y: 3.4, z: BUOYS[which].z, label: 'Pass close to light', kind: 'lantern', main: false });
    return goal || 'Drift, or pass close to a buoy to light it';
  };

  const showHud = (input: InputState): void => {
    const hud = kit.hud;
    hud.objective(guide());
    hud.meter('day', 'Evening', progress);
    hud.counter('lit', 'Lanterns', `${lit} / ${LANTERNS}`);
    hud.counter('carried', 'Carried', String(carried));
    let prompt = '';
    let key = '';
    const touch = input.device === 'touch';
    if (ending < 0) {
      if (near >= 0 && moored < 0 && !ferry.berth) {
        prompt = touch ? `Tap Moor for ${JETTIES[near].called}` : `Moor at ${JETTIES[near].called}`;
        key = touch ? '' : input.device === 'gamepad' ? 'X' : 'E';
      } else if (harbour.beacon.blinking && toKeeper() < LIGHTHOUSE.hears) {
        prompt = touch ? 'Tap Bell for the keeper' : 'Ring the bell for the keeper';
        key = touch ? '' : input.device === 'gamepad' ? 'A' : 'Space';
      } else if (moored === STEPS && hour >= LAST_AT) {
        prompt = touch ? 'Tap Moor to light the last lantern' : 'Light the last lantern';
        key = touch ? '' : input.device === 'gamepad' ? 'X' : 'E';
      } else if (moored >= 0 && !hasBusiness(moored) && !passengers.crossing) {
        prompt = 'Steer to cast off';
      }
    }
    drawOverlay(hud.canvas, hud.layout(), camera, pins, prompt, key);
  };

  // ---- one step of the evening -----------------------------------------------
  const sail = (dt: number, input: InputState): void => {
    const push = Math.hypot(input.move.x, input.move.y);
    if (ferry.berth) {
      // The rope is let go by a fresh push, not by the one that brought the ferry in.
      if (push < 0.15) released = true;
      if (released && push > 0.3) {
        castOff = 4;
        moored = -1;
        ferry.berth = null;
        ferry.settled = false;
        sound.play('cast');
      }
    }
    const beforeX = ferry.x;
    const beforeZ = ferry.z;
    const nudge = ferry.steer(dt, input.move.y, input.move.x);
    distance += Math.hypot(ferry.x - beforeX, ferry.z - beforeZ);
    bumped -= dt;
    if (nudge > 0.03 && bumped <= 0) { bumped = 1.4; sound.play('bump'); }

    // A slow tide keeps an idle ferry off the shore and in the bay.
    const out = Math.hypot(ferry.x, ferry.z);
    if (!ferry.berth) {
      const pull = (push < 0.1 && out > 8 ? 0.16 : 0) + Math.max(0, out - 92) * 0.55;
      ferry.x -= (ferry.x / Math.max(1, out)) * pull * dt;
      ferry.z -= (ferry.z / Math.max(1, out)) * pull * dt;
      if (out > 92 && !toldSea) { toldSea = true; tell('Open sea ahead. The current turns you gently back towards the lanterns.', 4.5); }
    }

    // Jetties.
    castOff = Math.max(0, castOff - dt);
    near = -1;
    let nearest = REACH;
    JETTIES.forEach((j, i) => { const d = Math.hypot(ferry.x - j.bx, ferry.z - j.bz); if (d < nearest) { nearest = d; near = i; } });
    if (near >= 0 && !ferry.berth) {
      const j = JETTIES[near];
      const drawnIn = nearest < 5.6 && Math.abs(ferry.speed) < 3.4 && castOff <= 0 && hasBusiness(near);
      if (input.pressed('use') || drawnIn) {
        ferry.bringIn(j.bx, j.bz, j.turn + Math.PI / 2);
        released = push < 0.15;
      }
    }
    if (ferry.berth && ferry.settled && near >= 0) {
      if (moored < 0) { moored = near; mooredSince = hour; sound.play('bump'); }
      atJetty(moored, input.pressed('use'));
    }
  };

  const steerView = (dt: number, input: InputState): void => {
    // A browser may report one great leap of the mouse as it captures it: let that pass.
    const lookX = hour < 0.4 ? 0 : clamp(input.look.x, -0.5, 0.5);
    const lookY = hour < 0.4 ? 0 : clamp(input.look.y, -0.3, 0.3);
    sinceLook = Math.abs(lookX) + Math.abs(lookY) > 0.0004 ? 0 : sinceLook + dt;
    camYaw -= lookX;
    camPitch = clamp(camPitch - lookY, -0.24, 1.05);
    const underWay = Math.abs(ferry.speed) > 1.2 && !ferry.berth;
    let lift = 0;
    if (ending >= 0 && sinceLook > 0.8) {
      // Turn home for the last lantern.
      const home = JETTIES[STEPS];
      const settle = 1 - Math.exp(-dt * 1.1);
      camYaw += turnTo(Math.atan2(home.x - ferry.x, home.z - ferry.z), camYaw) * settle;
      camPitch += (0.16 - camPitch) * settle;
    } else if (sinceLook > 2.2 && underWay) {
      const settle = 1 - Math.exp(-dt * (kit.reducedMotion ? 0.7 : 1.15));
      camYaw += turnTo(ferry.heading, camYaw) * settle;
      camPitch += (0.24 - camPitch) * settle * 0.7;
    } else if (sinceLook > 2.2 && hour >= SHOW_AT && hour < SHOW_ENDS + 3 && inMiddle(6)) {
      // Drifting in the middle of the bay, the view turns to the fireworks by itself.
      const settle = 1 - Math.exp(-dt * 0.8);
      camYaw += turnTo(Math.atan2(BARGE.x - ferry.x, BARGE.z - ferry.z), camYaw) * settle;
      camPitch += (0.1 - camPitch) * settle;
      lift = 2.3;
    }
    placeCamera(dt, false, wide, lift);
  };

  const game: Game = {
    scene,
    camera,
    render: draw,
    start(_options: RunOptions) {
      harbour.reset();
      sparks.clear();
      fireworks.clear();
      visited.clear();
      lines.length = 0;
      sayFor = 0;
      hour = 0; score = 0; progress = 0; lit = 0; litByYou = 0; carried = 0; distance = 0; bellRings = 0; watched = 0;
      crateIs = 'none'; crateT = 0; keeperHeard = false;
      toldKeeper = false; toldShow = false; toldLast = false; toldNeighbours = false; toldSea = false;
      nextShell = 0; nextLeap = 6; near = -1; castOff = 0; released = false; bumped = 0; ending = -1;
      over = false;
      playing = true;
      // Lying at the Ferry Steps, bow to the north, looking out past it to the low sun.
      const home = JETTIES[STEPS];
      ferry.putAt(home.bx, home.bz, home.turn - Math.PI / 2);
      ferry.bringIn(home.bx, home.bz, home.turn + Math.PI / 2);
      moored = STEPS;
      mooredSince = 0;
      ferry.settled = true;
      camYaw = home.turn - Math.PI / 2 + 0.95;
      camPitch = 0.2;
      gaze = 0;
      sinceLook = 0;
      passengers.reset();
      sky.set(hour, ferry.x, ferry.z, clock, flash.setRGB(0, 0, 0));
      placeCamera(0, true, wide, 0);
      tell('Late afternoon at the Ferry Steps. There is no hurry tonight.', 4);
    },
    update(dt: number, input: InputState) {
      if (!playing) return;
      hour += dt;
      sail(dt, input);
      if (input.pressed('jump')) ringBell();
      passengers.update(dt, clock, ferry, ferry.settled ? moored : -1, hour < LAST_BOARDING, near);

      // Oranges.
      if (crateIs === 'none' && hour > ORANGES_AT) { crateIs = 'waiting'; tell('A crate of oranges is waiting at Market Quay, for the Teahouse.', 4.5); }
      if (crateIs === 'loading' && crateT >= 1) crateIs = 'aboard';
      if (crateIs === 'landing' && crateT >= 1) crateIs = 'done';

      // Lanterns on the buoys take the flame as the ferry slides by.
      harbour.buoyAt.forEach((p, i) => { if (Math.hypot(p.x - ferry.x, p.z - ferry.z) < 6.2) lightUp(GROUP.buoys + i, p.x, p.y, p.z, true); });
      if (hour > 118) harbour.lanterns.light(GROUP.town, clock);

      if (hour > KEEPER_AT && !toldKeeper) {
        toldKeeper = true;
        harbour.beacon.blinking = true;
        tell('The lighthouse keeper is blinking the lamp. Ring your bell when you are close.', 5);
      }
      neighbours();

      // Fireworks.
      if (hour > SHOW_AT - 8 && !toldShow) { toldShow = true; tell('Fireworks soon. The best place to see them is the middle of the bay.', 5); }
      if (hour > SHOW_AT && hour < SHOW_ENDS) {
        nextShell -= dt;
        if (nextShell <= 0) {
          fireworks.launch();
          nextShell = hour > SHOW_ENDS - 7 ? 0.55 : 1.3 + Math.random() * 1.1;
        }
      }
      if (hour > SHOW_AT && hour < SHOW_ENDS + 2.5 && Math.abs(ferry.speed) < 2 && inMiddle()) {
        const before = Math.floor(watched);
        watched += dt;
        if (watched < 25 && Math.floor(watched) > before) score += 5;
      }

      // The last lantern.
      if (hour > LAST_AT && !toldLast) { toldLast = true; tell('One lantern is left, over the Ferry Steps. It is yours to light.', 5); }
      if (hour > DAY_ENDS && ending < 0) lightLast(false);

      progress = Math.max(progress, Math.min(0.98, (hour / DAY_ENDS) * 0.98));
      animate(dt);
      steerView(dt, input);
      sound.update(dt, {
        warmth: lit / LANTERNS, speed: clamp(Math.abs(ferry.speed) / TOP_SPEED, 0, 1),
        effort: ferry.berth ? 0 : Math.min(1, Math.hypot(input.move.x, input.move.y)), night: sky.light.night,
      });
      speak(dt);
      showHud(input);
      if (ending >= 0) {
        ending += dt;
        if (ending > EPILOGUE) finish();
      }
    },
    idle(dt: number) {
      // The harbour stays alive behind the title and the end screen.
      ferry.speed *= Math.exp(-dt);
      animate(dt);
      passengers.update(dt, clock, ferry, -1, false, -1);
      const pace = kit.reducedMotion ? 0 : 1;
      if (over) {
        // From the water, looking home at the lit steps.
        const home = JETTIES[STEPS];
        const to = Math.atan2(home.x - ferry.x, home.z - ferry.z) + Math.sin(clock * 0.09) * 0.45 * pace;
        camYaw += turnTo(to, camYaw) * (1 - Math.exp(-dt * 0.4));
      } else camYaw += dt * 0.035 * pace;
      camPitch += (0.17 - camPitch) * Math.min(1, dt * 0.5);
      placeCamera(dt, false, wide + 5, 1.6, menuRoom);
      sound.update(dt, { warmth: lit / LANTERNS, speed: 0, effort: 0, night: sky.light.night });
    },
    snapshot() {
      return {
        score: Math.max(0, Math.floor(score)),
        progress,
        health: 1,
        stats: {
          carried, aboard: passengers.aboard.length, waiting: passengers.waiting.length, lanternsLit: lit, lanternsByYou: litByYou,
          orangesDelivered: crateIs === 'done' || crateIs === 'landing' ? 1 : 0, bellRings, keeperAnswered: keeperHeard ? 1 : 0,
          fireworksSeconds: Math.floor(watched), jettiesVisited: visited.size, moored: moored >= 0 ? 1 : 0, distance: Math.round(distance),
          x: Math.round(ferry.x * 10) / 10, z: Math.round(ferry.z * 10) / 10, heading: Math.round(ferry.heading * 100) / 100, hour: Math.round(hour),
        },
      };
    },
    resize(width: number, height: number) {
      // An upright phone sees a narrow slice, so it is given a taller one from further back.
      camera.fov = height > width ? 62 : 50;
      wide = height > width ? 13 : 11.5;
      menuRoom = height > width ? 0 : 4.5;
      camera.updateProjectionMatrix();
    },
  };

  // Behind the title: sunset from the middle of the bay, with the first lanterns lit.
  ferry.putAt(-6, 4, -Math.PI / 2 + 0.25);
  camYaw = -2.3;
  camPitch = 0.17;
  for (const g of [STEPS, MARKET, TEAHOUSE, BOATYARD, GROUP.town, GROUP.stalls, GROUP.buoys + 2, GROUP.buoys + 6]) harbour.lanterns.light(g, -30);
  sky.set(hour, ferry.x, ferry.z, 0, flash.setRGB(0, 0, 0));
  placeCamera(0, true, wide + 5, 1.6, menuRoom);
  return game;
}

export const gameDefinition: GameDefinition = {
  title: 'Night Ferry',
  tagline: 'One slow evening on a harbour of paper lanterns',
  briefing: 'Pilot a small wooden ferry from late afternoon to night. Carry whoever waves, light the lanterns you pass, and stop for the fireworks. You cannot be late, and nothing is lost by drifting.',
  theme: { accent: '#ffb35c', ink: '#f6ead2', surface: '#141a33' },
  actions: { jump: 'Bell', use: 'Moor' },
  setup,
};
