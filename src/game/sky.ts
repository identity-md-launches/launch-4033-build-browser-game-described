// The day, from late afternoon to night: the colours of the sky, the sun, the
// moon, the haze, the cloud and the rainbow of a passing shower, and the one light that casts shadows. Everything that
// depends on the hour reads it from here.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import type { Weather } from './day';
import { clamp, mix, smooth } from './map';
import { waveTexture } from './textures';

/** The hour of light: -60 is where the day starts, 0 is late afternoon, 125 is sunset, 205 is full night. day.ts turns seconds of play into it. */
export const SUNSET = 125;
export const NIGHTFALL = 205;

interface Hour {
  at: number;
  zenith: THREE.Color; horizon: THREE.Color; glow: THREE.Color; sun: THREE.Color; haze: THREE.Color;
  above: THREE.Color; below: THREE.Color; deep: THREE.Color; shallow: THREE.Color;
  sunPower: number; ambient: number;
}

const c = (hex: number): THREE.Color => new THREE.Color(hex);
const HOURS: Hour[] = [
  { at: -60, zenith: c(0x3f8fd0), horizon: c(0xd9e6e4), glow: c(0xffe2a8), sun: c(0xfff0d0), haze: c(0xcfdcd8), above: c(0xc2dcf0), below: c(0x9a9068), deep: c(0x176a78), shallow: c(0x74c4b0), sunPower: 3.5, ambient: 1.2 },
  { at: 0, zenith: c(0x4d86bd), horizon: c(0xf2d3a4), glow: c(0xffbe6e), sun: c(0xffd7a0), haze: c(0xe2c9a6), above: c(0xb4cbe0), below: c(0x9a7f5e), deep: c(0x1c5a66), shallow: c(0x67ab9c), sunPower: 3.3, ambient: 1.15 },
  { at: 80, zenith: c(0x47699f), horizon: c(0xf5ae72), glow: c(0xff9340), sun: c(0xffb068), haze: c(0xd9a47c), above: c(0xa3adc9), below: c(0x916650), deep: c(0x1d4a5e), shallow: c(0x5a8f8c), sunPower: 2.7, ambient: 1.0 },
  { at: SUNSET, zenith: c(0x35427c), horizon: c(0xe58468), glow: c(0xff6f3a), sun: c(0xff7c42), haze: c(0xb0776e), above: c(0x8588b4), below: c(0x6d4c4c), deep: c(0x1b3453), shallow: c(0x45667a), sunPower: 0.9, ambient: 0.85 },
  { at: 162, zenith: c(0x1d2a5e), horizon: c(0x7f638f), glow: c(0xb75f62), sun: c(0x9db4ff), haze: c(0x4f4d76), above: c(0x5968a4), below: c(0x3a3448), deep: c(0x12213f), shallow: c(0x2b4560), sunPower: 0.35, ambient: 0.75 },
  { at: NIGHTFALL, zenith: c(0x0b1538), horizon: c(0x2d3d6c), glow: c(0x34406e), sun: c(0xa4bbff), haze: c(0x1f2b50), above: c(0x40548f), below: c(0x20222f), deep: c(0x0a1630), shallow: c(0x1b3049), sunPower: 0.95, ambient: 0.62 },
  { at: 330, zenith: c(0x080f2b), horizon: c(0x23315c), glow: c(0x2b3762), sun: c(0xa9c0ff), haze: c(0x192444), above: c(0x3a4d88), below: c(0x1c1f2c), deep: c(0x081229), shallow: c(0x182b44), sunPower: 1.0, ambient: 0.6 },
];

const VERTEX = `
varying vec3 vDir;
void main() {
  vDir = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;

const FRAGMENT = `
uniform vec3 uZenith; uniform vec3 uHorizon; uniform vec3 uGlow;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform vec3 uMoonDir;
uniform float uNight; uniform float uTime; uniform float uDisc; uniform float uCover; uniform float uBow;
uniform sampler2D uNoise;
varying vec3 vDir;
float hash(vec3 p) { return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }
void main() {
  vec3 d = normalize(vDir);
  float up = max(d.y, 0.0);
  vec3 col = mix(uHorizon, uZenith, 1.0 - exp(-up * 4.2));
  float s = max(dot(d, uSunDir), 0.0);
  float low = exp(-up * 5.0);
  col += uGlow * (pow(s, 5.0) * 0.34 * low + pow(s, 48.0) * 0.5);
  // Thin cloud, lit from the side the sun is on.
  vec2 plane = d.xz / (d.y + 0.16);
  float n = texture2D(uNoise, plane * 0.045 + vec2(uTime * 0.0006, 0.0)).b * 0.6
          + texture2D(uNoise, plane * vec2(0.13, 0.17) + vec2(uTime * 0.0011, 0.3)).b * 0.4;
  float cloud = smoothstep(0.5 - uCover * 0.42, 0.78 - uCover * 0.36, n) * smoothstep(0.015, 0.16 - uCover * 0.1, d.y);
  vec3 lit = mix(uHorizon, uGlow, 0.35 + 0.5 * pow(s, 3.0)) * mix(1.0, 0.75, uNight);
  lit = mix(lit, dot(lit, vec3(0.3, 0.5, 0.2)) * vec3(0.62, 0.68, 0.76) * (0.75 + 0.5 * n), uCover * 0.75);
  col = mix(col, lit, cloud * mix(mix(0.62, 0.35, uNight), 0.9, uCover));
  // The rainbow stands opposite the sun, red on the outside.
  if (uBow > 0.001) {
    float from = acos(clamp(dot(d, -uSunDir), -1.0, 1.0));
    vec3 band = (vec3(from) - vec3(0.752, 0.728, 0.704)) / 0.0145;
    col += exp(-band * band) * vec3(1.0, 0.8, 1.05) * uBow * 0.3 * smoothstep(-0.02, 0.05, d.y);
  }
  // Stars, none of them behind the cloud.
  vec3 cell = floor(d * 190.0);
  float star = step(0.9962, hash(cell)) * smoothstep(0.03, 0.3, d.y) * smoothstep(0.5, 0.08, length(fract(d * 190.0) - 0.5));
  float wink = 0.65 + 0.35 * sin(uTime * (1.0 + hash(cell + 3.0) * 2.0) + hash(cell + 7.0) * 6.28);
  col += vec3(0.8, 0.88, 1.0) * star * wink * smoothstep(0.35, 1.0, uNight) * (1.0 - cloud) * (0.6 + 1.5 * hash(cell + 1.0));
  // The sun and the moon.
  float disc = smoothstep(0.99925, 0.99955, dot(d, uSunDir)) * uDisc * smoothstep(-0.02, 0.01, d.y);
  col += uSunColor * disc * 5.0 * (1.0 - uCover * 0.95);
  float m = max(dot(d, uMoonDir), 0.0);
  vec3 seen = d - uMoonDir * dot(d, uMoonDir);
  float marks = 0.82 + 0.3 * texture2D(uNoise, seen.xz * 3.0 + 0.2).b;
  col += vec3(0.86, 0.92, 1.0) * (smoothstep(0.99955, 0.9997, m) * 1.5 * marks * uDisc + pow(m, 220.0) * 0.16) * smoothstep(0.25, 0.75, uNight);
  if (d.y < 0.0) col = mix(uHorizon, uHorizon * 0.35, smoothstep(0.0, -0.35, d.y));
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

const GREY = new THREE.Color();

/** What the rest of the game may read of the hour. */
export interface Light {
  readonly sunDir: THREE.Vector3;
  readonly sunColor: THREE.Color;
  /** How strongly the sun or the moon glitters on the water. */
  glitter: number;
  readonly keyDir: THREE.Vector3;
  readonly keyColor: THREE.Color;
  readonly haze: THREE.Color;
  readonly deep: THREE.Color;
  readonly shallow: THREE.Color;
  readonly horizon: THREE.Color;
  readonly zenith: THREE.Color;
  night: number;
  /** How thick the air is, for the scene's fog and the water's. */
  thick: number;
  rain: number;
}

export interface Sky {
  readonly light: Light;
  readonly noise: THREE.DataTexture;
  /** Set the hour. x and z are where the shadows are centred, flash a brief brightening of the air. */
  set(hour: number, x: number, z: number, time: number, flash: THREE.Color, weather: Weather): void;
}

const CLEAR = 0.0033;

export function buildSky(kit: Kit, scene: THREE.Scene): Sky {
  const noise = waveTexture();
  const uniforms = {
    uZenith: { value: new THREE.Color() }, uHorizon: { value: new THREE.Color() }, uGlow: { value: new THREE.Color() },
    uSunDir: { value: new THREE.Vector3(-1, 0.2, 0) }, uSunColor: { value: new THREE.Color() }, uMoonDir: { value: new THREE.Vector3(1, 0.4, 0) },
    uNight: { value: 0 }, uTime: { value: 0 }, uDisc: { value: 1 }, uCover: { value: 0 }, uBow: { value: 0 }, uNoise: { value: noise },
  };
  const material = new THREE.ShaderMaterial({ uniforms, vertexShader: VERTEX, fragmentShader: FRAGMENT, side: THREE.BackSide, depthWrite: false, fog: false });
  const dome = new THREE.Mesh(new THREE.SphereGeometry(900, 48, 24), material);
  dome.frustumCulled = false;
  dome.renderOrder = -10;
  scene.add(dome);

  const fog = new THREE.FogExp2(0xffffff, CLEAR);
  scene.fog = fog;
  const air = new THREE.HemisphereLight(0xffffff, 0xffffff, 1);
  scene.add(air);
  const key = new THREE.DirectionalLight(0xffffff, 3);
  key.castShadow = true;
  const mapSize = kit.quality === 'high' ? 2048 : 1024;
  key.shadow.mapSize.set(mapSize, mapSize);
  key.shadow.camera.left = -46;
  key.shadow.camera.right = 46;
  key.shadow.camera.top = 46;
  key.shadow.camera.bottom = -46;
  key.shadow.camera.near = 10;
  key.shadow.camera.far = 260;
  key.shadow.bias = -0.0006;
  key.shadow.normalBias = 0.06;
  scene.add(key, key.target);

  const light: Light = {
    sunDir: uniforms.uSunDir.value, sunColor: uniforms.uSunColor.value, glitter: 1,
    keyDir: new THREE.Vector3(), keyColor: new THREE.Color(), haze: fog.color,
    deep: new THREE.Color(), shallow: new THREE.Color(), horizon: uniforms.uHorizon.value, zenith: uniforms.uZenith.value, night: 0, thick: CLEAR, rain: 0,
  };

  const read = (hour: number): void => {
    let i = 0;
    while (i < HOURS.length - 2 && hour > HOURS[i + 1].at) i += 1;
    const a = HOURS[i];
    const b = HOURS[i + 1];
    const t = clamp((hour - a.at) / (b.at - a.at), 0, 1);
    uniforms.uZenith.value.lerpColors(a.zenith, b.zenith, t);
    uniforms.uHorizon.value.lerpColors(a.horizon, b.horizon, t);
    uniforms.uGlow.value.lerpColors(a.glow, b.glow, t);
    fog.color.lerpColors(a.haze, b.haze, t);
    air.color.lerpColors(a.above, b.above, t);
    air.groundColor.lerpColors(a.below, b.below, t);
    light.deep.lerpColors(a.deep, b.deep, t);
    light.shallow.lerpColors(a.shallow, b.shallow, t);
    light.keyColor.lerpColors(a.sun, b.sun, t);
    air.intensity = mix(a.ambient, b.ambient, t) * 1.5;
    light.night = smooth(SUNSET - 20, NIGHTFALL, hour);
    uniforms.uNight.value = light.night;
    // The sun crosses the mouth of the bay and sets there; the moon comes up behind the town.
    const sunHigh = mix(0.31, -0.015, clamp(hour / SUNSET, -0.5, 1)) - Math.max(0, hour - SUNSET) * 0.004;
    const sunTurn = Math.PI + mix(0.34, 0.02, clamp(hour / SUNSET, -0.5, 1.4));
    uniforms.uSunDir.value.set(Math.cos(sunTurn) * Math.cos(sunHigh), Math.sin(sunHigh), Math.sin(sunTurn) * Math.cos(sunHigh)).normalize();
    uniforms.uSunColor.value.copy(light.keyColor);
    const moonHigh = 0.1 + clamp((hour - 135) / 195, 0, 1) * 0.62;
    const moonTurn = -0.5 + clamp((hour - 135) / 195, 0, 1) * -0.7;
    uniforms.uMoonDir.value.set(Math.cos(moonTurn) * Math.cos(moonHigh), Math.sin(moonHigh), Math.sin(moonTurn) * Math.cos(moonHigh)).normalize();
    // One lamp does for both: it fades out as the sun goes and comes back as the moon.
    const isSun = hour < SUNSET + 14;
    const gone = isSun ? 1 - smooth(SUNSET - 12, SUNSET + 13, hour) : smooth(SUNSET + 15, NIGHTFALL - 10, hour);
    key.intensity = mix(a.sunPower, b.sunPower, t) * gone;
    light.glitter = isSun ? 1 - smooth(SUNSET - 4, SUNSET + 13, hour) : gone * 0.4;
    light.keyDir.copy(isSun ? uniforms.uSunDir.value : uniforms.uMoonDir.value);
    light.keyDir.y = Math.max(0.13, light.keyDir.y);
    light.keyDir.normalize();
    key.color.copy(light.keyColor);
  };

  // What the harbour's surfaces reflect: the same sky, caught at a few hours before play starts.
  const caught: Array<{ at: number; bright: number; texture: THREE.Texture }> = [];
  const brightness = (): number => { const h = uniforms.uHorizon.value; const z = uniforms.uZenith.value; return 0.05 + (h.r + h.g + h.b) * 0.6 + (z.r + z.g + z.b) * 0.4; };
  const inside = new THREE.Scene();
  inside.add(new THREE.Mesh(dome.geometry, material));
  // After dark the shore is a ring of lanterns, and brass, wet decks and window glass pick it up.
  const ring = new THREE.InstancedMesh(new THREE.SphereGeometry(26, 10, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(5, 2.3, 0.8), fog: false }), 22);
  for (let i = 0; i < 22; i += 1) { const a = -2.1 + i * 0.2; ring.setMatrixAt(i, new THREE.Matrix4().makeTranslation(Math.cos(a) * 700, 24 + (i % 4) * 22, Math.sin(a) * 700)); }
  inside.add(ring);
  const generator = new THREE.PMREMGenerator(kit.renderer);
  uniforms.uDisc.value = 0;
  // Three are enough, and each one costs a weak graphics card dearly: between them the strength follows the
  // brightness of the sky, so only the hue steps, once under the cloud of the shower and once in the dusk.
  for (const at of [20, 122, 236]) {
    read(at);
    ring.visible = at > SUNSET;
    caught.push({ at, bright: brightness(), texture: generator.fromScene(inside, 0, 1, 2000).texture });
  }
  generator.dispose();
  uniforms.uDisc.value = 1;

  return {
    light,
    noise,
    set(hour, x, z, time, flash, weather) {
      read(hour);
      // Cloud takes the edge off the sun; rain and mist thicken the air.
      uniforms.uCover.value = weather.cloud;
      uniforms.uBow.value = weather.bow;
      key.intensity *= 1 - weather.cloud * 0.62;
      light.glitter *= 1 - weather.cloud * 0.85;
      light.rain = weather.rain;
      light.thick = CLEAR + weather.mist * 0.0034 + weather.rain * 0.0016;
      fog.density = light.thick;
      GREY.setRGB(0.33, 0.38, 0.42).multiplyScalar(0.5 + fog.color.g * 0.9);
      fog.color.lerp(GREY, weather.cloud * 0.45);
      uniforms.uHorizon.value.lerp(GREY, weather.cloud * 0.35);
      uniforms.uTime.value = time;
      dome.position.set(x, 0, z);
      let nearest = caught[0];
      for (const one of caught) if (Math.abs(one.at - hour) < Math.abs(nearest.at - hour)) nearest = one;
      if (scene.environment !== nearest.texture) scene.environment = nearest.texture;
      scene.environmentIntensity = 0.46 * clamp(brightness() / nearest.bright, 0.4, 1.8);
      air.color.add(flash);
      // Moved in steps of the shadow map's own grain, so edges do not crawl as the ferry moves.
      const step = 92 / mapSize * 8;
      const sx = Math.round(x / step) * step;
      const sz = Math.round(z / step) * step;
      key.target.position.set(sx, 0, sz);
      key.position.set(sx + light.keyDir.x * 120, light.keyDir.y * 120, sz + light.keyDir.z * 120);
    },
  };
}
