// The bay. One flat sheet, with the scene drawn a second time from below and
// laid on it as a rippling reflection, so every lantern has its double.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { clamp, heightAt } from './map';
import { SHADE_REACH } from './shade';
import type { Sky } from './sky';

const REACH = 130; // half the width of the map of depths, in metres

const VERTEX = `
uniform mat4 uMirror;
varying vec4 vMirror;
varying vec3 vWorld;
void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWorld = vec3(world);
  vMirror = uMirror * world;
  gl_Position = projectionMatrix * viewMatrix * world;
}`;

const RINGS = 5;

const FRAGMENT = `
#define RINGS ${RINGS}
#define SHADE_WIDE ${(SHADE_REACH * 2).toFixed(1)}
uniform sampler2D uWaves; uniform sampler2D uDepth; uniform sampler2D uShade; uniform sampler2D uScene;
uniform float uTime; uniform float uHasScene; uniform float uGlitter; uniform float uNight; uniform float uHaze;
uniform vec3 uDeep; uniform vec3 uShallow; uniform vec3 uHorizon; uniform vec3 uZenith; uniform vec3 uHazeColor;
uniform vec3 uKeyDir; uniform vec3 uKeyColor; uniform vec4 uFerry; uniform vec2 uWake;
uniform float uRain; uniform vec4 uRings[RINGS];
varying vec4 vMirror;
varying vec3 vWorld;
// One raindrop's ring in each square of a grid, each in its own time.
vec2 drops(vec2 p, float t) {
  vec2 cell = floor(p);
  float h = fract(sin(dot(cell, vec2(12.9898, 78.233))) * 43758.5453);
  float k = fract(t + h);
  vec2 f = fract(p) - 0.5 + 0.3 * (vec2(h, fract(h * 17.0)) - 0.5);
  float d = length(f) + 0.0001;
  float edge = d - k * 0.42;
  return f / d * sin(edge * 46.0) * exp(-abs(edge) * 24.0) * (1.0 - k);
}
void main() {
  vec2 p = vWorld.xz;
  vec3 toEye = cameraPosition - vWorld;
  float away = length(toEye);
  vec3 v = toEye / away;
  vec3 a = texture2D(uWaves, p * 0.055 + vec2(uTime * 0.011, uTime * 0.007)).rgb;
  vec3 b = texture2D(uWaves, p.yx * 0.021 + vec2(-uTime * 0.006, uTime * 0.0045)).rgb;
  vec3 c = texture2D(uWaves, p * 0.19 + vec2(-uTime * 0.02, uTime * 0.026)).rgb;
  vec2 tilt = (a.xy + b.xy * 1.3 + c.xy * 0.7 - 1.5) * 0.36;

  // Rings running out from the ferry, stronger the faster it goes.
  vec2 off = p - uFerry.xy;
  float ringAt = length(off);
  vec2 dir = off / max(ringAt, 0.01);
  float ring = sin(ringAt * 2.6 - uTime * 5.0) * exp(-ringAt * 0.34) * (0.05 + uFerry.z * 0.16);
  tilt += dir * ring;
  // The wake: two arms opening behind the stern.
  vec2 fwd = uWake;
  float behind = -dot(off, fwd) - 1.6;
  float side = dot(off, vec2(-fwd.y, fwd.x));
  float arm = abs(abs(side) - behind * 0.3 - 0.7);
  float wake = step(0.0, behind) * smoothstep(0.75, 0.0, arm) * exp(-behind * 0.085) * uFerry.z;
  float trail = step(0.0, behind) * smoothstep(0.9, 0.0, abs(side)) * exp(-behind * 0.2) * uFerry.z;
  tilt += vec2(-fwd.y, fwd.x) * sign(side) * wake * 0.24;

  // Rings from the bell, the net, and whatever is set down on the water. Loud ones carry light.
  vec3 carried = vec3(0.0);
  for (int i = 0; i < RINGS; i += 1) {
    vec4 one = uRings[i];
    if (one.w <= 0.0 || one.z < 0.0) continue;
    vec2 to = p - one.xy;
    float d = length(to) + 0.001;
    float at = d - one.z * (3.0 + one.w * 9.0);
    float width = 1.0 + one.w * 1.2;
    float band = exp(-at * at / (width * width)) * exp(-one.z * 0.85) * one.w;
    tilt += to / d * sin(at * 3.4) * band * 0.9;
    carried += vec3(1.0, 0.62, 0.26) * band * smoothstep(0.55, 1.0, one.w);
  }
  // However often the bell is rung, the water only takes so much of it.
  carried = carried / (1.0 + 1.4 * carried.r);
  tilt /= max(1.0, length(tilt) / 0.42);
  if (uRain > 0.01) tilt += (drops(p * 0.9, uTime * 1.1) + drops(p * 1.5 + 7.3, uTime * 1.4 + 0.4)) * uRain * 0.8 * smoothstep(55.0, 8.0, away);

  float calm = 1.0 / (1.0 + away * 0.012);
  vec3 n = normalize(vec3(-tilt.x * calm, 1.0, -tilt.y * calm));
  float face = clamp(dot(n, v), 0.0, 1.0);
  float fresnel = 0.035 + 0.965 * pow(1.0 - face, 4.2);

  // What is mirrored. Stretched downwards, the way lights smear on moving water.
  vec3 r = reflect(-v, n);
  r.y = abs(r.y);
  vec3 sky = mix(uHorizon, uZenith, 1.0 - exp(-r.y * 4.2));
  vec3 mirrored = sky;
  if (uHasScene > 0.5) {
    vec2 uv = vMirror.xy / vMirror.w;
    vec2 push = tilt * vec2(0.05, 0.13) * (0.35 + 0.65 * calm);
    vec3 sum = texture2D(uScene, clamp(uv + push * 0.4, 0.002, 0.998)).rgb * 0.34;
    sum += texture2D(uScene, clamp(uv + push + vec2(0.0, 0.010), 0.002, 0.998)).rgb * 0.26;
    sum += texture2D(uScene, clamp(uv + push * 1.5 - vec2(0.0, 0.014), 0.002, 0.998)).rgb * 0.22;
    sum += texture2D(uScene, clamp(uv + push * 2.1 + vec2(0.0, 0.028), 0.002, 0.998)).rgb * 0.18;
    if (!any(isnan(sum))) mirrored = min(sum, vec3(12.0));
  }

  float depth = texture2D(uDepth, p / ${(REACH * 2).toFixed(1)} + 0.5).r;
  if (abs(p.x) > ${REACH.toFixed(1)} || abs(p.y) > ${REACH.toFixed(1)}) depth = 1.0;
  float ripple = a.b * 0.6 + c.b * 0.4;
  vec3 body = mix(uShallow, uDeep, smoothstep(0.02, 0.5, depth));
  body *= 0.72 + 0.4 * ripple + 0.35 * max(0.0, dot(n.xz, uKeyDir.xz)) * uGlitter;
  // The hull darkens the water it lies on, and by day throws its shadow across it.
  vec2 lies = vec2(dot(off, vec2(-fwd.y, fwd.x)) / 1.35, dot(off, fwd) / 3.7);
  float under = smoothstep(1.35, 0.55, length(lies));
  vec2 thrown = off + uKeyDir.xz * min(1.3 / max(uKeyDir.y, 0.05), 4.5);
  vec2 fallen = vec2(dot(thrown, vec2(-fwd.y, fwd.x)) / 1.5, dot(thrown, fwd) / 3.8);
  float dark = max(under * 0.62, smoothstep(1.3, 0.75, length(fallen)) * 0.4 * uGlitter);
  dark = max(dark, 1.0 - texture2D(uShade, p / SHADE_WIDE + 0.5).r);
  body *= 1.0 - dark;
  mirrored *= 1.0 - dark * 0.45;
  vec3 col = mix(body, mirrored, clamp(fresnel * 1.12 + 0.05 * uNight, 0.0, 0.94));

  // The lantern at the mast lights the water round the ferry.
  col += vec3(1.0, 0.5, 0.17) * uFerry.w * exp(-ringAt * ringAt * 0.024) * (0.05 + 0.14 * ripple) * (1.0 - under * 0.8);

  // Glitter towards the sun or the moon.
  vec3 sharp = normalize(vec3(-tilt.x * 1.5, 1.0, -tilt.y * 1.5));
  float spark = pow(max(dot(reflect(-v, sharp), uKeyDir), 0.0), 190.0);
  float sheen = pow(max(dot(reflect(-v, sharp), uKeyDir), 0.0), 22.0);
  col += uKeyColor * uGlitter * (spark * 1.6 + sheen * 0.05);

  // Foam where the bay laps the shore, and along the wake.
  float lap = sin(depth * 120.0 - uTime * 0.9 + a.b * 5.0) * 0.5 + 0.5;
  float foam = smoothstep(0.085, 0.0, depth) * smoothstep(0.35, 0.9, lap * 0.6 + c.b * 0.6);
  // Broken up small, so the wake is lace and not smoke.
  float lace = texture2D(uWaves, p * 0.83 + vec2(uTime * 0.013, -uTime * 0.017)).b * 0.55 + texture2D(uWaves, p * 2.1 - uTime * 0.02).b * 0.45;
  foam += (wake * 0.6 + trail * 0.3) * smoothstep(0.5, 0.68, lace + (c.b - 0.5) * 0.12) * smoothstep(0.0, 1.6, behind + 0.4);
  col = mix(col, mix(uHorizon, vec3(1.0), 0.45) * mix(0.95, 0.24, uNight), clamp(foam, 0.0, 0.75));

  col += carried * (0.35 + 0.4 * uNight) * (0.6 + 0.8 * c.b);

  float haze = 1.0 - exp(-uHaze * uHaze * away * away);
  col = mix(col, mix(uHazeColor, uHorizon, smoothstep(300.0, 800.0, away)), haze);
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

export interface Water {
  /** speed is 0 to 1. */
  update(time: number, x: number, z: number, heading: number, speed: number, lamp: number): void;
  /** A ring running out over the water from a place. 1 is the bell, and carries light; a splash is about 0.3. */
  ripple(x: number, z: number, strength: number): void;
  /** Draws the reflection. Called before the frame itself is drawn. */
  mirror(renderer: THREE.WebGLRenderer, camera: THREE.PerspectiveCamera): void;
}

function depthMap(): THREE.DataTexture {
  const size = 256;
  const data = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const h = heightAt(((x + 0.5) / size * 2 - 1) * REACH, ((y + 0.5) / size * 2 - 1) * REACH);
      const i = (y * size + x) * 4;
      data[i] = Math.max(0, Math.min(255, (-h / 7) * 255));
      data[i + 3] = 255;
    }
  }
  const texture = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  texture.magFilter = THREE.LinearFilter;
  texture.minFilter = THREE.LinearFilter;
  texture.needsUpdate = true;
  return texture;
}

export function buildWater(kit: Kit, scene: THREE.Scene, sky: Sky, shade: THREE.Texture): Water {
  const light = sky.light;
  const target = new THREE.WebGLRenderTarget(16, 16, { type: THREE.HalfFloatType });
  const rings: THREE.Vector4[] = [];
  for (let i = 0; i < RINGS; i += 1) rings.push(new THREE.Vector4(0, 0, -1, 0));
  let nextRing = 0;
  let clock = 0;
  const uniforms = {
    uWaves: { value: sky.noise }, uDepth: { value: depthMap() }, uShade: { value: shade }, uScene: { value: target.texture }, uMirror: { value: new THREE.Matrix4() },
    uTime: { value: 0 }, uHasScene: { value: 0 }, uGlitter: { value: 1 }, uNight: { value: 0 }, uHaze: { value: 0.0033 },
    uDeep: { value: light.deep }, uShallow: { value: light.shallow }, uHorizon: { value: light.horizon }, uZenith: { value: light.zenith }, uHazeColor: { value: light.haze },
    uKeyDir: { value: light.keyDir }, uKeyColor: { value: light.keyColor }, uFerry: { value: new THREE.Vector4() }, uWake: { value: new THREE.Vector2(0, 1) },
    uRain: { value: 0 }, uRings: { value: rings },
  };
  const material = new THREE.ShaderMaterial({ uniforms, vertexShader: VERTEX, fragmentShader: FRAGMENT });
  const sheet = new THREE.Mesh(new THREE.CircleGeometry(880, 72).rotateX(-Math.PI / 2), material);
  sheet.frustumCulled = false;
  scene.add(sheet);

  const eye = new THREE.PerspectiveCamera();
  const ahead = new THREE.Vector3();
  const plane = new THREE.Plane();
  const up = new THREE.Vector3(0, 1, 0);
  const clip = new THREE.Vector4();
  const corner = new THREE.Vector4();
  const size = new THREE.Vector2();
  let shadowsDrawn = false;
  const BIAS = new THREE.Matrix4().set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1);

  return {
    update(time, x, z, heading, speed, lamp) {
      uniforms.uTime.value = time;
      const dt = clamp(time - clock, 0, 0.1);
      clock = time;
      for (const ring of rings) if (ring.w > 0) { ring.z += dt; if (ring.z > 7) ring.w = 0; }
      uniforms.uRain.value = light.rain;
      uniforms.uHaze.value = light.thick;
      uniforms.uGlitter.value = light.glitter;
      uniforms.uNight.value = light.night;
      uniforms.uFerry.value.set(x, z, speed, lamp);
      uniforms.uWake.value.set(Math.sin(heading), Math.cos(heading));
    },
    ripple(x, z, strength) {
      rings[nextRing].set(x, z, 0, strength);
      nextRing = (nextRing + 1) % RINGS;
    },
    mirror(renderer, camera) {
      // The reflection borrows the shadows of the frame before, so it sits out the first one.
      const ready = shadowsDrawn && kit.quality !== 'low';
      shadowsDrawn = kit.quality !== 'low';
      uniforms.uHasScene.value = ready ? 1 : 0;
      if (!ready) return;
      renderer.getDrawingBufferSize(size);
      const share = kit.quality === 'high' ? 0.5 : 0.34;
      const w = Math.max(16, Math.round(size.x * share));
      const h = Math.max(16, Math.round(size.y * share));
      if (target.width !== w || target.height !== h) target.setSize(w, h);

      camera.updateMatrixWorld();
      camera.getWorldDirection(ahead);
      eye.position.set(camera.position.x, -camera.position.y, camera.position.z);
      eye.up.set(0, -1, 0);
      eye.lookAt(camera.position.x + ahead.x, -(camera.position.y + ahead.y), camera.position.z + ahead.z);
      eye.far = camera.far;
      eye.updateMatrixWorld();
      eye.projectionMatrix.copy(camera.projectionMatrix);
      uniforms.uMirror.value.copy(BIAS).multiply(eye.projectionMatrix).multiply(eye.matrixWorldInverse);

      // The near plane is tilted to lie on the water, so nothing below it is drawn.
      plane.setComponents(up.x, up.y, up.z, 0.02).applyMatrix4(eye.matrixWorldInverse);
      clip.set(plane.normal.x, plane.normal.y, plane.normal.z, plane.constant);
      const e = eye.projectionMatrix.elements;
      corner.set((Math.sign(clip.x) + e[8]) / e[0], (Math.sign(clip.y) + e[9]) / e[5], -1, (1 + e[10]) / e[14]);
      clip.multiplyScalar(2 / clip.dot(corner));
      e[2] = clip.x;
      e[6] = clip.y;
      e[10] = clip.z + 1;
      e[14] = clip.w;
      eye.projectionMatrixInverse.copy(eye.projectionMatrix).invert();

      const shadows = renderer.shadowMap.autoUpdate;
      renderer.shadowMap.autoUpdate = false;
      sheet.visible = false;
      renderer.setRenderTarget(target);
      renderer.clear();
      renderer.render(scene, eye);
      renderer.setRenderTarget(null);
      sheet.visible = true;
      renderer.shadowMap.autoUpdate = shadows;
    },
  };
}
