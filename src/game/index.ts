// Night Ferry. A small wooden ferry, a harbour hung with paper lanterns, and
// one evening from late afternoon to night. People wave from four jetties and
// are taken where they are going, and leave a candle for it. A candle and a
// lily pod netted from the bay make a lily light, and people come down to the
// jetty that can see one. The oranges bring a pot of tea aboard, and warm
// passengers leave two candles; the bell calls people down; the keeper's great
// lamp shows every pod in the bay. There are fireworks to stop and watch. The
// day ends when the last lantern is lit, by the player or, if they would
// rather drift, by a neighbour.
//
// This file is the day in play: what can be done, and what the player is told.
// Its hours and weather are in day.ts, its small aims in aims.ts, the lilies in
// lilies.ts. The place is in harbour.ts, its shape in map.ts, the light in
// sky.ts, the bay in water.ts, the boat in ferry.ts, its riders in passengers.ts.
import * as THREE from 'three';
import type { Game, GameDefinition, InputState, Kit, RunOptions } from '../platform/kit/types';
import { type AimId, Aims } from './aims';
import { createSound } from './audio';
import { Builder, makeMaterials, place, wind } from './builder';
import { clockText, DAY, hourOf, weatherAt, type Weather } from './day';
import { Fireworks, Gulls, Sparks } from './effects';
import { BASKET_PLACE, CRATE_PLACE, Ferry, KETTLE_PLACE, TOP_SPEED } from './ferry';
import { buildHarbour, GROUP } from './harbour';
import { Lilies, NET_REACH, type Plant } from './lilies';
import {
  BARGE, BOATYARD, BUOYS, DECK, JETTIES, LIGHTHOUSE, MARKET, MIDDLE, STEPS, TEAHOUSE,
  clamp, heightAt, mix, onJetty, shoreRadius, smooth, turnTo,
} from './map';
import { buildMist } from './mist';
import { clearOverlay, drawOverlay, type Pin, type PinKind } from './overlay';
import { Passengers, type Rider } from './passengers';
import { createPicture } from './picture';
import { buildRain } from './rain';
import { buildReeds } from './reeds';
import { buildSky } from './sky';
import { SkyLanterns } from './skylanterns';
import { buildWater } from './water';
import { Ducks, Sails } from './wildlife';

const LANTERNS = BUOYS.length + JETTIES.length + 3; // the stalls, the lighthouse and the last one
const REACH = 9.5;
const BELL_CARRIES = 66;

type Crate = 'none' | 'waiting' | 'loading' | 'aboard' | 'landing' | 'done';

function setup(kit: Kit): Game {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, 16 / 9, 0.3, 1100);
  kit.renderer.toneMappingExposure = 1.12;
  const sky = buildSky(kit, scene);
  const materials = makeMaterials(kit);
  const harbour = buildHarbour(kit, scene, materials);
  const water = buildWater(kit, scene, sky, harbour.shade);
  buildReeds(kit, scene);
  const mist = buildMist(kit, scene, sky.noise, harbour.chimneys);
  const ferry = new Ferry(materials);
  scene.add(ferry.group);
  const lamp = new THREE.PointLight(0xffb878, 0, 18, 1.4);
  scene.add(lamp);
  const sparks = new Sparks(kit.quality === 'low' ? 1100 : 4200);
  scene.add(sparks.points);
  const gulls = new Gulls(scene, materials.cloth);
  const ducks = new Ducks(scene, materials);
  const sails = new Sails(scene, materials);
  const rain = buildRain(kit, scene);
  const skyLanterns = new SkyLanterns(kit, scene);
  const sound = createSound(kit);
  /** Which side of the view a place is on, for the ear: -1 left, 1 right. */
  const panOf = (x: number, z: number): number => {
    const dx = x - camera.position.x;
    const dz = z - camera.position.z;
    const e = camera.matrixWorld.elements;
    return clamp(((dx * e[0] + dz * e[2]) / Math.max(4, Math.hypot(dx, dz))) * 0.85, -0.85, 0.85);
  };
  const fireworks = new Fireworks(sparks, kit.quality === 'low' ? 80 : 210, (size, x, z) => sound.burst(size, panOf(x, z)), (x, z) => sound.play('rise', panOf(x, z)));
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
  /** Seconds of play so far, and the hour of light they come to. Behind the title it is always sunset. */
  let day = 178;
  let hour = 112;
  const weather: Weather = { cloud: 0, rain: 0, bow: 0, mist: 0 };
  const aims = new Aims();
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
  let pods = 0;
  let candles = 0;
  let tea = false;
  let teaSoon = -1;
  let netted = 0;
  let calls = 0;
  let sinceCall = 99;
  let sinceHint = 99;
  let bellGlow = 0;
  let toldRain = false;
  let toldBow = false;
  let toldFarewell = false;
  let toldDrawn = -99;
  let toldRest = false;
  let toldOpen = false;
  /** Where each person carried stepped off, and how many sky lanterns have gone up. */
  const landedAt: number[] = [];
  let released = 0;
  let fromTown = 0;
  let nextRelease = 0;
  let nextShell = 0;
  let nextLeap = 6;
  let moored = -1;
  let mooredSince = 0;
  let near = -1;
  let castOff = 0;
  let ropeFree = false;
  let leaning = 0;
  let bumped = 0;
  const visited = new Set<number>();
  const crateFrom = new THREE.Vector3();
  const crateTo = new THREE.Vector3();

  // What is said, one thing at a time.
  const lines: Array<{ text: string; seconds: number; news: boolean }> = [];
  let sayFor = 0;
  const queue = (text: string, seconds: number, news: boolean): void => {
    if (ending >= 0) return; // the last line of the evening is the last
    if (lines.length >= 3) lines.splice(Math.max(0, lines.findIndex((l) => !l.news)), 1);
    // News of the day goes ahead of talk.
    const talk = lines.findIndex((l) => !l.news);
    if (news && talk >= 0) lines.splice(talk, 0, { text, seconds, news }); else lines.push({ text, seconds, news });
  };
  const tell = (text: string, seconds = 4.2): void => queue(text, seconds, false);
  const news = (text: string, seconds = 5): void => queue(text, seconds, true);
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
    if (you) { litByYou += 1; score += 20; sound.play('kindle', panOf(x, z)); }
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

  /** Moves one of the day's aims on, and marks the moment if that met it. */
  const reach = (id: AimId, have: number): void => {
    const met = aims.reach(id, have);
    if (!met) return;
    score += 50;
    sound.play('aim');
    bellGlow = Math.max(bellGlow, 0.7);
    sparks.kindle(ferry.lampAt.x, ferry.lampAt.y, ferry.lampAt.z, 30);
    water.ripple(ferry.x, ferry.z, 0.7);
    news(`A small aim met: ${met.done}.`, 3.4);
  };
  /** A line that helps, but not twice in a row. */
  const hint = (text: string): void => {
    if (sinceHint < 7) return;
    sinceHint = 0;
    if (ending >= 0) return;
    // It answers something just done, so it does not wait its turn.
    lines.unshift({ text, seconds: 4.4, news: true });
    sayFor = 0;
  };

  const onBasket = new THREE.Vector3();
  const lilies = new Lilies(kit, scene, materials, sparks, () => {
    pods += 1;
    netted += 1;
    score += 5;
    sound.play('catch');
    sparks.kindle(onBasket.x, onBasket.y, onBasket.z, 10);
    if (netted === 1) tell(candles > 0 ? 'A lily pod. Set it down with a candle and it makes a lily light.' : 'A lily pod, dripping. With a candle it will make a lily light.', 4.6);
  }, (p: Plant) => {
    sound.play('open', panOf(p.x, p.z));
    sparks.kindle(p.x, 0.6, p.z, 22);
    water.ripple(p.x, p.z, 0.5);
    if (toldOpen) return;
    toldOpen = true;
    tell(p.jetty >= 0 ? `Your lily light has opened. They can see it from ${JETTIES[p.jetty].called}.` : 'Your lily light has opened, far out where only the ferry sees it.', 4.8);
  });

  const splash = (x: number, z: number, amount: number): void => {
    const k = mix(0.75, 0.2, sky.light.night);
    for (let i = 0; i < amount; i += 1) sparks.emit({ x, y: 0.1, z, vx: (Math.random() - 0.5) * 1.8, vy: 1 + Math.random() * 1.7, vz: (Math.random() - 0.5) * 1.8, life: 0.7, size: 0.13, r: k, g: k, b: k * 1.05, lift: -5 });
  };

  const passengers = new Passengers(scene, materials, (r: Rider) => {
    sound.play('board');
    tell(`${r.trait.name}, for ${JETTIES[r.to].called}: "${r.trait.hello}"`, 5);
    lightJetty(r.from, true);
  }, (r: Rider) => {
    carried += 1;
    score += 50;
    landedAt.push(r.to);
    const left = tea ? 2 : 1;
    candles += left;
    sound.play('land');
    sparks.kindle(ferry.x - Math.sin(ferry.heading) * 1.75, 0.9, ferry.z - Math.cos(ferry.heading) * 1.75, 12);
    tell(`${r.trait.name}: "${r.trait.thanks}" ${left === 2 ? 'Two candles, for the tea.' : carried === 1 ? 'A candle is left on the chest for you.' : 'A candle for you.'}`, 4.6);
    lightJetty(r.to, true);
    reach('carry', carried);
  }, (r: Rider) => {
    if (day - toldDrawn < 50) return;
    toldDrawn = day;
    tell(`${r.trait.name} saw your lily lights and is coming down to ${JETTIES[r.from].called}.`, 4.6);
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
  let menuLift = 1.6;
  let upright = false;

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
    const y = Math.max(1.5, heightAt(x, z) + 1.5, focus.y + Math.sin(camPitch) * camFar);
    gaze += (Math.max(lift, Math.max(0, 0.1 - camPitch) * 24) - gaze) * (snap ? 1 : 1 - Math.exp(-dt * 1.8));
    camera.position.set(x, y, z);
    camera.lookAt(focus.x + Math.cos(camYaw) * aside, focus.y + 0.5 + gaze, focus.z - Math.sin(camYaw) * aside);
    camera.updateMatrixWorld();
  };

  // ---- everything that moves whether or not a day is being played ------------
  const flash = new THREE.Color();
  const buffer = new THREE.Vector2();
  const kettle = new THREE.Vector3();
  const animate = (dt: number): void => {
    clock += dt;
    fireworks.update(dt);
    flash.copy(fireworks.colour).multiplyScalar(kit.reducedMotion ? 0 : fireworks.light * 0.5);
    sky.set(hour, ferry.x, ferry.z, clock, flash, weather);
    const night = sky.light.night;
    harbour.update(dt, clock, hour, night);
    const dusk = smooth(84, 128, hour);
    ferry.animate(dt, clock, dusk, kit.reducedMotion);
    lamp.position.copy(ferry.lampAt);
    bellGlow = Math.max(0, bellGlow - dt * 0.9);
    lamp.intensity = dusk * mix(4.5, 9, night) * (0.96 + 0.04 * Math.sin(clock * 7)) + bellGlow * (kit.reducedMotion ? 2 : 9);
    wind.uWind.value = clock * (kit.reducedMotion ? 0.5 : 1);
    mist.update(clock, Math.max(weather.mist, 0.35 * smooth(100, 135, hour) * (1 - smooth(190, 230, hour))), sky.light, ferry.x, ferry.z);
    water.update(clock, ferry.x, ferry.z, ferry.heading, clamp(Math.abs(ferry.speed) / TOP_SPEED, 0, 1), dusk * mix(0.55, 1, night) + bellGlow * 0.7);
    gulls.update(dt, clock, Math.max(night, weather.rain * 0.4));
    ferry.carry(pods, candles, tea);
    ferry.toWorld(onBasket.copy(BASKET_PLACE));
    lilies.update(dt, clock, { rain: weather.rain, night, dusk, x: ferry.x, z: ferry.z, basket: onBasket, shine: harbour.beacon.lit, more: playing && day < DAY.show });
    ducks.update(dt, clock, day, ferry.x, ferry.z, lilies.lights);
    sails.update(clock, day);
    skyLanterns.update(dt, clock);
    rain.update(clock, weather.rain, camera.position, sky.light.haze);
    if (tea && Math.random() < dt * 5) {
      ferry.toWorld(kettle.copy(KETTLE_PLACE));
      const k = mix(0.3, 0.12, night);
      sparks.emit({ x: kettle.x, y: kettle.y, z: kettle.z, vx: (Math.random() - 0.5) * 0.12, vy: 0.42, vz: (Math.random() - 0.5) * 0.12, life: 1.5, size: 0.22, r: k, g: k, b: k });
    }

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

  /** Tells the sound what there is to hear, and from which side. */
  const hear = (dt: number, effort: number): void => {
    let chimes = 0;
    let chimesPan = 0;
    JETTIES.forEach((j, i) => {
      const near = clamp(1 - (Math.hypot(j.x - ferry.x, j.z - ferry.z) - 6) / 34, 0, 1);
      if (near > chimes && harbour.lanterns.isLit(i)) { chimes = near; chimesPan = panOf(j.x, j.z); }
    });
    let steps = 0;
    let stepsPan = 0;
    for (const r of passengers.walking) {
      const p = r.person.group.position;
      const near = clamp(1 - Math.hypot(p.x - ferry.x, p.z - ferry.z) / 30, 0, 1);
      if (near > steps) { steps = near; stepsPan = panOf(p.x, p.z); }
    }
    sound.update(dt, {
      warmth: lit / LANTERNS, speed: clamp(Math.abs(ferry.speed) / TOP_SPEED, 0, 1), effort, night: sky.light.night, rain: weather.rain,
      chimes, chimesPan, steps, stepsPan, show: playing && day > DAY.show && day < DAY.showEnds + 2,
    });
  };

  // ---- what can be done ------------------------------------------------------
  const toKeeper = (): number => Math.hypot(ferry.x - LIGHTHOUSE.x, ferry.z - LIGHTHOUSE.z);
  const inMiddle = (spare = 0): boolean => Math.hypot(ferry.x - MIDDLE.x, ferry.z - MIDDLE.z) < MIDDLE.radius + spare;

  const ringBell = (): void => {
    bellRings += 1;
    ferry.ring();
    sound.play('bell');
    gulls.scatter();
    ducks.startle();
    bellGlow = 1;
    water.ripple(ferry.x, ferry.z, 1);
    lilies.ring(ferry.x, ferry.z);
    if (harbour.beacon.blinking && toKeeper() <= LIGHTHOUSE.hears) {
      keeperHeard = true;
      score += 80;
      lightLamp(true);
      sound.play('answer', panOf(LIGHTHOUSE.x, LIGHTHOUSE.z));
      news('The keeper answers your bell. The great lamp shows up every lily pod in the bay.', 5);
      reach('keeper', 1);
      return;
    }
    // Whoever is at home near one of the closer jetties hears it, and comes down.
    if (day < DAY.lastBoarding && sinceCall > 5) {
      const within = JETTIES.map((j, i) => ({ i, d: Math.hypot(j.x - ferry.x, j.z - ferry.z) })).filter((o) => o.d < BELL_CARRIES).sort((a, b) => a.d - b.d);
      const called = within.find((o) => passengers.call(o.i));
      if (called) {
        sinceCall = 0;
        calls += 1;
        sound.play('call', panOf(JETTIES[called.i].x, JETTIES[called.i].z));
        tell(`Someone has heard your bell and is coming down to ${JETTIES[called.i].called}.`, 4.2);
        return;
      }
    }
    if (harbour.beacon.blinking) hint('The keeper is listening, but you are too far off. Go closer to the lighthouse.');
    else if (harbour.beacon.lit && !keeperHeard && toKeeper() <= LIGHTHOUSE.hears) hint('The great lamp is already lit. The keeper waves down to you all the same.');
  };

  const swingNet = (): void => {
    if (ferry.dipping) return;
    const pod = lilies.net(ferry.x, ferry.z);
    const side = Math.random() < 0.5 ? 1 : -1;
    const x = pod ? pod.x + pod.ox : ferry.x + Math.cos(ferry.heading) * side * 2.6;
    const z = pod ? pod.z + pod.oz : ferry.z - Math.sin(ferry.heading) * side * 2.6;
    ferry.dip(x, z);
    sound.play('net');
    water.ripple(x, z, 0.4);
    splash(x, z, 12);
    if (!pod) {
      const next = lilies.nearest(ferry.x, ferry.z);
      hint(next && next.away < NET_REACH * 2.2 ? 'The pod is just out of reach. A little closer.' : 'Only water in the net. Lily pods drift about the bay: row up beside one.');
    }
  };

  const plantLily = (): void => {
    if (pods < 1 || candles < 1) {
      sound.play('tap');
      ferry.tug();
      hint(pods < 1 && candles < 1 ? 'A lily light needs a pod from the bay and a candle from a passenger.' : pods < 1 ? 'You have a candle. Net a lily pod to go with it.' : 'You have a pod. Carry someone across and they will leave you a candle.');
      return;
    }
    const fx = Math.sin(ferry.heading);
    const fz = Math.cos(ferry.heading);
    const spots = [[fz, -fx], [-fz, fx], [-fx * 1.7, -fz * 1.7], [fz * 1.8, -fx * 1.8], [-fz * 1.8, fx * 1.8]].map(([x, z]) => ({ x: ferry.x + x * 3.1, z: ferry.z + z * 3.1 }));
    const spot = spots.find((p) => lilies.room(p.x, p.z));
    if (!spot) {
      sound.play('tap');
      ferry.tug();
      hint('No room for a lily light just here. Try open water, a little way off.');
      return;
    }
    pods -= 1;
    candles -= 1;
    score += 30;
    const p = lilies.plant(spot.x, spot.z);
    sound.play('plant');
    water.ripple(spot.x, spot.z, 0.55);
    splash(spot.x, spot.z, 8);
    sparks.kindle(spot.x, 0.5, spot.z, 18);
    if (lilies.planted === 1) tell(p.jetty >= 0 ? `Lit and afloat. When it opens, people will come down to ${JETTIES[p.jetty].called} to see it.` : 'Lit and afloat. Nearer a jetty, one of these brings people down to the water.', 5);
    reach('lilies', lilies.planted);
  };

  /** Moor, away from any jetty: the oar is held still and the ferry comes to rest. */
  const holdOar = (): void => {
    ferry.rest();
    sound.play('hold');
    for (const side of [-1, 1]) splash(ferry.x - Math.sin(ferry.heading) * 3 + Math.cos(ferry.heading) * side * 0.6, ferry.z - Math.cos(ferry.heading) * 3 - Math.sin(ferry.heading) * side * 0.6, 7);
    water.ripple(ferry.x, ferry.z, 0.3);
    if (!toldRest) { toldRest = true; tell('No jetty in reach, so you hold the oar still and drift.', 3.6); }
  };

  /** Whether there is a reason to bring the ferry in at a jetty without being asked. */
  const hasBusiness = (j: number): boolean =>
    passengers.hasBusiness(j) || (j === MARKET && crateIs === 'waiting') || (j === TEAHOUSE && crateIs === 'aboard') || (j === STEPS && day >= DAY.last);

  const lightLast = (you: boolean): void => {
    if (you) score += 30;
    lightUp(GROUP.last, harbour.lastAt.x, harbour.lastAt.y - 1.2, harbour.lastAt.z, you);
    sound.play('last');
    sparks.kindle(harbour.lastAt.x, harbour.lastAt.y - 1, harbour.lastAt.z, 60);
    lines.length = 0;
    sayFor = 0;
    news(you ? 'You hold up the taper, and the last lantern takes the flame.' : 'On the Ferry Steps a neighbour lights the last lantern, and waves to you.', DAY.epilogue);
    ending = 0;
  };

  const atJetty = (j: number, asked: boolean): void => {
    visited.add(j);
    if (j === MARKET && crateIs === 'waiting') {
      crateIs = 'loading';
      crateT = 0;
      sound.play('crate');
      news('Oranges for the Teahouse. The stallholders light the market behind you.', 4.5);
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
      news('The Teahouse has its oranges. You can smell the cake from here.', 4);
      lightJetty(TEAHOUSE, true);
      teaSoon = 3.4;
      reach('oranges', 1);
    }
    // Coming home for it is enough; whoever was already lying here reaches up for it.
    if (j === STEPS && day >= DAY.last && ending < 0 && (mooredSince >= DAY.last || asked)) lightLast(true);
  };

  /** Neighbours light whatever the player has not reached, one place at a time, as the night comes on. */
  const neighbours = (): void => {
    const before = lit;
    if (day > 262) lightStalls(false);
    JETTIES.forEach((_j, i) => { if (day > 268 + i * 8) lightJetty(i, false); });
    harbour.buoyAt.forEach((p, i) => { if (day > 304 + i * 5) lightUp(GROUP.buoys + i, p.x, p.y, p.z, false); });
    if (day > DAY.keeperEnds && !harbour.beacon.lit) {
      lightLamp(false);
      aims.close('keeper', 'lamp lit');
      news('The keeper has lit the great lamp alone tonight. It shines for you all the same.', 5);
    } else if (lit > before && !toldNeighbours) { toldNeighbours = true; news('Along the shore, neighbours are lighting the lanterns you have not reached.', 5); }
  };

  const finish = (): void => {
    over = true;
    playing = false;
    progress = 1;
    clearOverlay(kit.hud.canvas);
    const oranges = crateIs === 'done' || crateIs === 'landing';
    const lights = lilies.planted;
    kit.end({
      won: true,
      title: 'The last lantern is lit',
      reason: carried === 0
        ? lights > 0 ? 'You had the bay to yourself, and left it brighter than you found it.' : 'You let the evening go by from the water, and the harbour lit itself around you.'
        : `${carried === 1 ? 'One person is' : `${carried} people are`} where they meant to be, and ${carried === 1 ? 'a sky lantern' : 'a sky lantern for each'} is going up over the bay.`,
      results: [
        { label: 'Aims met', value: `${aims.met} of ${aims.list.length}` },
        { label: 'People carried', value: String(carried) },
        { label: 'Lily lights', value: String(lights) },
        { label: 'Lanterns you lit', value: `${litByYou} of ${LANTERNS}` },
        { label: 'Errands', value: oranges && keeperHeard ? 'Both done' : oranges ? 'Oranges' : keeperHeard ? 'Keeper' : 'Tomorrow' },
        { label: 'Fireworks', value: watched >= 3 ? `${Math.round(watched)} s` : 'In passing' },
      ],
    });
  };

  // ---- what the player is told and shown -------------------------------------
  const pins: Pin[] = [];
  /** Puts up the pins and returns the objective. The first thing found is the main one. */
  const guide = (): string => {
    pins.length = 0;
    if (ending >= 0) {
      if (kit.reducedMotion) pins.push({ x: harbour.lastAt.x, y: harbour.lastAt.y + 1.6, z: harbour.lastAt.z, label: 'Last lantern', kind: 'lantern', main: true });
      return 'The last lantern is lit';
    }
    let goal = '';
    const add = (x: number, y: number, z: number, kind: PinKind, label: string, text: string): void => {
      const main = goal === '';
      if (!pins.some((p) => p.x === x && p.z === z)) pins.push({ x, y, z, label, kind, main });
      if (main) goal = text;
    };
    const atThe = (j: number, kind: PinKind, label: string, text: string): void => add(JETTIES[j].x, DECK + 4.6, JETTIES[j].z, kind, label, text);
    /** The nearest pods. After the keeper's lamp is lit they can be seen from anywhere in the bay. */
    const podPins = (text: string): void => {
      const range = harbour.beacon.lit ? 999 : text ? 70 : 34;
      lilies.pods.map((p) => ({ p, d: Math.hypot(p.x - ferry.x, p.z - ferry.z) })).filter((o) => o.d < range).sort((a, b) => a.d - b.d).slice(0, 2).forEach(({ p }, i) => {
        if (text && i === 0) add(p.x + p.ox, 1.7, p.z + p.oz, 'pod', 'Lily pod', text);
        else if (!pins.some((q) => q.kind === 'pod' && q.x === p.x + p.ox)) pins.push({ x: p.x + p.ox, y: 1.7, z: p.z + p.oz, label: 'Lily pod', kind: 'pod', main: false });
      });
    };
    if (day >= DAY.last) atThe(STEPS, 'lantern', 'Last lantern', 'Light the last lantern at the Ferry Steps');
    else if (day >= DAY.show && day < DAY.showEnds + 3) {
      if (inMiddle()) {
        // Everything else can wait: only the way for whoever is aboard stays up.
        for (const r of passengers.aboard) atThe(r.to, 'land', JETTIES[r.to].name, '');
        for (const p of pins) p.main = false;
        // With reduced motion the view does not turn by itself, so the way to look stays marked.
        if (kit.reducedMotion) pins.push({ x: BARGE.x, y: 16, z: BARGE.z, label: 'Fireworks', kind: 'watch', main: true });
        return 'Drift and watch the fireworks';
      }
      add(MIDDLE.x, 2.4, MIDDLE.z, 'watch', 'Middle of the bay', 'Watch the fireworks from the middle of the bay');
    }
    const hears = harbour.beacon.blinking && toKeeper() < LIGHTHOUSE.hears;
    const atLighthouse = (label: string, text: string): void => add(LIGHTHOUSE.x, harbour.lampAt.y + 3, LIGHTHOUSE.z, 'bell', label, text);
    if (hears) atLighthouse('Keeper', 'Ring the bell for the lighthouse keeper');
    if (harbour.beacon.blinking) atLighthouse('Lighthouse', 'Ring the bell near the lighthouse');
    // The first lily light is taught as soon as there is something to make it from.
    if (!goal && day < 110 && lilies.planted === 0 && pods > 0 && candles > 0) goal = 'Plant your first lily light on open water';
    for (const r of passengers.aboard) atThe(r.to, 'land', JETTIES[r.to].name, `Take ${r.trait.name} to ${JETTIES[r.to].called}`);
    if (crateIs === 'aboard' || crateIs === 'loading') atThe(TEAHOUSE, 'crate', 'Teahouse', 'Take the oranges to the Teahouse');
    if (!goal && lilies.planted === 0 && candles > 0) podPins('Net a lily pod for your candle');
    if (crateIs === 'waiting') atThe(MARKET, 'crate', 'Oranges', 'Collect the oranges at Market Quay');
    for (const r of passengers.waiting) atThe(r.from, 'wave', JETTIES[r.from].name, r.where === 'waiting' && r.from === moored && passengers.hasBusiness(moored) ? `${r.trait.name} is coming aboard` : `${r.trait.name} is waving at ${JETTIES[r.from].called}`);
    if (!goal && pods > 0 && candles > 0) goal = 'Plant a lily light near a jetty';
    podPins(goal === '' ? 'Net a drifting lily pod' : '');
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
    hud.counter('time', 'Time', clockText(day));
    hud.counter('lit', 'Lanterns', `${lit} / ${LANTERNS}`);
    hud.counter('pods', 'Pods', String(pods));
    hud.counter('candles', 'Candles', String(candles));
    const touch = input.device === 'touch';
    const pad = input.device === 'gamepad';
    let prompt = '';
    let key = '';
    /** What to press, in the words of whatever the player is holding. */
    const ask = (tap: string, words: string, keyboard: string, controller: string): void => {
      prompt = touch ? tap : words;
      key = touch ? '' : pad ? controller : keyboard;
    };
    const pod = lilies.nearest(ferry.x, ferry.z);
    if (ending < 0) {
      const first = day < 40 && distance < 6 ? passengers.first : null;
      if (first && first.where !== 'aboard' && moored === STEPS) prompt = `Wait for ${first.trait.name} to step aboard`;
      else if (first && first.where === 'aboard') ask(`Drag on the left to row to ${JETTIES[first.to].called}`, `Row to ${JETTIES[first.to].called}`, 'W A S D', 'Left stick');
      else if (near >= 0 && moored < 0 && !ferry.berth) ask(`Tap Moor for ${JETTIES[near].called}`, `Moor at ${JETTIES[near].called}`, 'E', 'X');
      else if (harbour.beacon.blinking && toKeeper() < LIGHTHOUSE.hears) ask('Tap Bell for the keeper', 'Ring the bell for the keeper', 'Space', 'A');
      else if (moored === STEPS && day >= DAY.last) ask('Tap Moor to light the last lantern', 'Light the last lantern', 'E', 'X');
      else if (pod && pod.away < NET_REACH) ask('Tap Net for the lily pod', 'Net the lily pod', 'F', 'RT');
      else if (inMiddle() && day > DAY.show && day < DAY.showEnds) prompt = ''; // nothing to do but look up
      else if (moored < 0 && pods > 0 && candles > 0 && (lilies.planted < 2 || Math.abs(ferry.speed) < 2.5)) ask('Tap Plant for a lily light', 'Plant a lily light', 'G', 'LT');
      else if (moored >= 0 && !hasBusiness(moored) && !passengers.crossing) prompt = 'Steer to cast off';
    }
    drawOverlay(hud.canvas, hud.layout(), camera, pins, prompt, key, aims.list);
  };

  // ---- one step of the evening -----------------------------------------------
  const sail = (dt: number, input: InputState): void => {
    const push = Math.hypot(input.move.x, input.move.y);
    if (ferry.berth) {
      // The rope is let go by a fresh push, not by the one that brought the ferry in.
      if (push < 0.15) ropeFree = true;
      // A push held all the way in lets go by itself once there is nothing left to do here.
      leaning = push > 0.3 && moored >= 0 && !hasBusiness(moored) && !passengers.crossing ? leaning + dt : 0;
      if (leaning > 1) ropeFree = true;
      if (ropeFree && push > 0.3) {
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
    if (nudge > 0.03 && bumped <= 0) {
      // Felt in the water and the light as well as heard: a lit ring from where the hull touched, and the lantern jolts.
      bumped = 1.4;
      sound.play('bump', panOf(ferry.touched.x, ferry.touched.z));
      water.ripple(ferry.touched.x, ferry.touched.z, 0.75);
      splash(ferry.touched.x, ferry.touched.z, 9);
      bellGlow = Math.max(bellGlow, 0.35);
    }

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
        ropeFree = push < 0.15;
        water.ripple(j.bx, j.bz, 0.35);
      }
    } else if (input.pressed('use') && !ferry.berth) holdOar();
    else if (input.pressed('use') && moored >= 0 && !(moored === STEPS && day >= DAY.last)) { ferry.tug(); sound.play('bump'); hint('The ferry is tied up. Steer away to cast off.'); }
    if (ferry.berth && ferry.settled && near >= 0) {
      if (moored < 0) { moored = near; mooredSince = day; sound.play('bump'); }
      atJetty(moored, input.pressed('use'));
    }
  };

  const steerView = (dt: number, input: InputState): void => {
    // A browser may report one great leap of the mouse as it captures it, at the start and after a pause: let that pass.
    const leap = day < 0.4 || Math.abs(input.look.x) > 0.6 || Math.abs(input.look.y) > 0.4;
    const lookX = leap ? 0 : input.look.x;
    const lookY = leap ? 0 : input.look.y;
    sinceLook = Math.abs(lookX) + Math.abs(lookY) > 0.0004 ? 0 : sinceLook + dt;
    camYaw -= lookX;
    camPitch = clamp(camPitch - lookY, -0.24, 1.05);
    const underWay = Math.abs(ferry.speed) > 1.2 && !ferry.berth;
    let lift = 0;
    // With reduced motion the view stays where the player put it: only rowing brings it round behind the ferry.
    if (ending >= 0 && sinceLook > 0.8 && !kit.reducedMotion) {
      // Turn home for the last lantern.
      const home = JETTIES[STEPS];
      const settle = 1 - Math.exp(-dt * 1.1);
      camYaw += turnTo(Math.atan2(home.x - ferry.x, home.z - ferry.z), camYaw) * settle;
      camPitch += (0.16 - camPitch) * settle;
    } else if (sinceLook > 2.2 && underWay) {
      const settle = 1 - Math.exp(-dt * (kit.reducedMotion ? 0.7 : 1.15));
      camYaw += turnTo(ferry.heading, camYaw) * settle;
      camPitch += (0.24 - camPitch) * settle * 0.7;
    } else if (sinceLook > 2.2 && day >= DAY.show && day < DAY.showEnds + 3 && inMiddle(6) && !kit.reducedMotion) {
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
      day = 0; hour = hourOf(0); weatherAt(0, weather); aims.reset(); lilies.reset(); ducks.reset(); skyLanterns.clear(); landedAt.length = 0;
      pods = 0; candles = 0; tea = false; teaSoon = -1; netted = 0; calls = 0; sinceCall = 99; sinceHint = 99; bellGlow = 0; released = 0; fromTown = 0; nextRelease = 0;
      toldRain = false; toldBow = false; toldFarewell = false; toldDrawn = -99; toldRest = false; toldOpen = false;
      score = 0; progress = 0; lit = 0; litByYou = 0; carried = 0; distance = 0; bellRings = 0; watched = 0;
      crateIs = 'none'; crateT = 0; keeperHeard = false;
      toldKeeper = false; toldShow = false; toldLast = false; toldNeighbours = false; toldSea = false;
      nextShell = 0; nextLeap = 6; near = -1; castOff = 0; ropeFree = false; leaning = 0; bumped = 0; ending = -1;
      over = false;
      playing = true;
      // Lying at the Ferry Steps, bow to the north, looking out past it to the low sun.
      const home = JETTIES[STEPS];
      ferry.putAt(home.bx, home.bz, home.turn - Math.PI / 2);
      ferry.bringIn(home.bx, home.bz, home.turn + Math.PI / 2);
      moored = STEPS;
      mooredSince = 0;
      ferry.settled = true;
      camYaw = home.turn - Math.PI / 2 - 0.2;
      camPitch = 0.21;
      sound.begin();
      gaze = 0;
      sinceLook = 0;
      passengers.reset();
      sky.set(hour, ferry.x, ferry.z, clock, flash.setRGB(0, 0, 0), weather);
      placeCamera(0, true, wide, 0);
      tell('Late afternoon at the Ferry Steps. There is no hurry today.', 4);
    },
    update(dt: number, input: InputState) {
      if (!playing) return;
      day += dt;
      hour = hourOf(day);
      weatherAt(day, weather);
      aims.update(dt);
      sinceCall += dt;
      sinceHint += dt;
      sail(dt, input);
      if (input.pressed('jump')) ringBell();
      if (input.pressed('primary')) swingNet();
      if (input.pressed('secondary')) plantLily();
      passengers.update(dt, clock, ferry, ferry.settled ? moored : -1, { more: day < DAY.lastBoarding, near, rain: weather.rain, lights: lilies.seen });

      // Oranges.
      if (crateIs === 'none' && day > DAY.oranges) { crateIs = 'waiting'; news('A crate of oranges is waiting at Market Quay, for the Teahouse.', 4.5); }
      if (crateIs === 'loading' && crateT >= 1) crateIs = 'aboard';
      if (crateIs === 'landing' && crateT >= 1) crateIs = 'done';
      if (teaSoon > 0) {
        teaSoon -= dt;
        if (teaSoon <= 0) {
          tea = true;
          sound.play('pour');
          ferry.toWorld(kettle.copy(KETTLE_PLACE));
          sparks.kindle(kettle.x, kettle.y, kettle.z, 14);
          news('In return, a pot of tea for the ferry. Warm passengers leave two candles.', 5);
        }
      }

      // The shower, and what it brings.
      if (weather.rain > 0.35 && !toldRain) { toldRain = true; news('A light shower. The streams are washing more lily pods down from the hills.', 5); }
      if (weather.bow > 0.4 && !toldBow) { toldBow = true; news('The rain has gone over. There is a rainbow above the town.', 4.6); }

      // Lanterns on the buoys take the flame as the ferry slides by.
      harbour.buoyAt.forEach((p, i) => { if (Math.hypot(p.x - ferry.x, p.z - ferry.z) < 6.2) lightUp(GROUP.buoys + i, p.x, p.y, p.z, true); });
      if (day > 182) harbour.lanterns.light(GROUP.town, clock);

      if (day > DAY.keeper && !toldKeeper) {
        toldKeeper = true;
        harbour.beacon.blinking = true;
        news('The lighthouse keeper is blinking the lamp. Ring your bell close by, any time until the fireworks are over.', 5.6);
      }
      neighbours();

      // Fireworks.
      if (day > DAY.show - 14 && !toldShow) { toldShow = true; news('Fireworks at eight. The best place to see them is the middle of the bay.', 5); }
      if (day > DAY.show && day < DAY.showEnds) {
        nextShell -= dt;
        if (nextShell <= 0) {
          fireworks.launch(upright ? 24 : 66);
          nextShell = day > DAY.showEnds - 7 ? 0.55 : 1.3 + Math.random() * 1.1;
        }
      }
      if (day > DAY.show && day < DAY.showEnds + 2.5 && Math.abs(ferry.speed) < 2 && inMiddle()) {
        const before = Math.floor(watched);
        watched += dt;
        if (watched < 25 && Math.floor(watched) > before) score += 5;
        reach('watch', watched);
      }
      if (day > DAY.showEnds + 2.5) aims.close('watch', 'over');
      // No one else sets out this late, so once the last of them is across there is nobody left to carry.
      if (day > DAY.lastBoarding && passengers.aboard.length + passengers.waiting.length === 0) aims.close('carry', 'all home');

      // Sky lanterns: a few from the town, and one from everyone the ferry carried.
      if (day > DAY.farewell) {
        if (!toldFarewell) { toldFarewell = true; news(carried > 0 ? 'Sky lanterns are going up: one from everyone you carried today.' : 'The town is sending up a few paper sky lanterns.', 5); }
        nextRelease -= dt;
        if (nextRelease <= 0 && released < landedAt.length + 4) {
          nextRelease = 1.3;
          // One from the town for every two of the ferry's, and four of them in all.
          const own = released - fromTown;
          const town = fromTown < 4 && (fromTown * 2 < own || own >= landedAt.length);
          if (town) fromTown += 1;
          const from = JETTIES[town ? (released % 2 ? MARKET : STEPS) : landedAt[own]];
          const back = town ? 24 + Math.random() * 14 : 1;
          skyLanterns.release(from.x - from.ox * back + (Math.random() - 0.5) * (town ? 26 : 5), town ? 9 : DECK + 1.6, from.z - from.oz * back + (Math.random() - 0.5) * (town ? 26 : 3));
          released += 1;
          sound.play('release', panOf(from.x, from.z));
        }
      }

      // The last lantern.
      if (day > DAY.last && !toldLast) { toldLast = true; news('One lantern is left, over the Ferry Steps. It is yours to light.', 5); }
      if (day > DAY.ends && ending < 0) lightLast(false);

      progress = Math.max(progress, Math.min(0.98, (day / DAY.ends) * 0.98));
      animate(dt);
      steerView(dt, input);
      hear(dt, ferry.berth ? 0 : Math.min(1, Math.hypot(input.move.x, input.move.y)));
      speak(dt);
      showHud(input);
      if (ending >= 0) {
        ending += dt;
        if (ending > DAY.epilogue) finish();
      }
    },
    idle(dt: number) {
      // The harbour stays alive behind the title and the end screen.
      ferry.speed *= Math.exp(-dt);
      animate(dt);
      passengers.update(dt, clock, ferry, -1, { more: false, near: -1, rain: weather.rain, lights: lilies.seen });
      const pace = kit.reducedMotion ? 0 : 1;
      if (over && kit.reducedMotion) {
        // The view stays as it was left.
      } else if (over) {
        // From the water, looking home at the lit steps.
        const home = JETTIES[STEPS];
        const to = Math.atan2(home.x - ferry.x, home.z - ferry.z) + Math.sin(clock * 0.09) * 0.45 * pace;
        camYaw += turnTo(to, camYaw) * (1 - Math.exp(-dt * 0.4));
      } else camYaw += dt * 0.035 * pace;
      if (pace > 0) camPitch += (0.17 - camPitch) * Math.min(1, dt * 0.5);
      // Behind a menu the camera stands further back. It glides there, or with reduced motion is simply there.
      placeCamera(dt, kit.reducedMotion, wide + 5, menuLift, menuRoom);
      hear(dt, 0);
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
          x: Math.round(ferry.x * 10) / 10, z: Math.round(ferry.z * 10) / 10, heading: Math.round(ferry.heading * 100) / 100, hour: Math.round(day),
          pods, candles, podsNetted: netted, podsAdrift: lilies.pods.length, liliesPlanted: lilies.planted, liliesOpen: lilies.lights.filter((p) => p.opened).length, tea: tea ? 1 : 0, bellCalls: calls,
          aimsMet: aims.met, skyLanterns: released, rain: Math.round(weather.rain * 100) / 100,
        },
      };
    },
    resize(width: number, height: number) {
      // An upright phone sees a narrow slice, so it is given a taller one from further back.
      upright = height > width;
      camera.fov = upright ? 62 : 50;
      wide = upright ? 13 : 11.5;
      // Behind a menu the ferry lies to its right, or below it on an upright phone.
      menuRoom = upright ? 0 : 4.5;
      menuLift = upright ? 6.6 : 1.6;
      camera.updateProjectionMatrix();
    },
  };

  // Behind the title: sunset from the middle of the bay, with the first lanterns lit.
  ferry.putAt(-6, 4, -Math.PI / 2 + 0.25);
  camYaw = -2.3;
  camPitch = 0.17;
  for (const g of [STEPS, MARKET, TEAHOUSE, BOATYARD, GROUP.town, GROUP.stalls, GROUP.buoys + 2, GROUP.buoys + 6]) harbour.lanterns.light(g, -30);
  for (const [x, z] of [[-10.5, 0.5], [-13, 8], [-3, 10.5], [-18, 2], [2, -3]]) { const p = lilies.plant(x, z); p.grown = 1; p.opened = true; }
  sky.set(hour, ferry.x, ferry.z, 0, flash.setRGB(0, 0, 0), weather);
  placeCamera(0, true, wide + 5, menuLift, menuRoom);
  return game;
}

export const gameDefinition: GameDefinition = {
  title: 'Night Ferry',
  tagline: 'One slow evening on a harbour of paper lanterns',
  briefing: 'Row a small wooden ferry until the last lantern is lit. Carry whoever waves, plant lily lights with the candles they leave, and stop for the fireworks. Nothing is lost by drifting.',
  theme: { accent: '#ffb35c', ink: '#f6ead2', surface: '#141a33' },
  actions: { primary: 'Net', secondary: 'Plant', jump: 'Bell', use: 'Moor' },
  setup,
};
