// Soft air: smoke from the chimneys, steam over the Teahouse, and the mist that
// lies on the bay at dusk. One draw call of slow drifting sprites, moved on the
// graphics card.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { heightAt } from './map';
import type { Light } from './sky';

const VERTEX = `
attribute vec3 aFrom; attribute vec4 aKind;
uniform float uTime; uniform float uMist; uniform float uFlow; uniform vec3 uFerry;
varying vec2 vUv; varying float vShow; varying float vSeed; varying float vLow;
void main() {
  vUv = uv; vSeed = aKind.y; vLow = aKind.x;
  vec3 at = aFrom;
  vec2 wide;
  float t = fract(uTime * aKind.z * uFlow + aKind.y);
  if (aKind.x < 0.5) {
    // A puff leaves the chimney, leans with the wind and spreads.
    at += vec3(-3.2 * t * t - 1.1 * t, 5.4 * t, sin(aKind.y * 40.0 + t * 4.0) * 0.55 * t);
    wide = vec2(0.4 + 2.5 * t) * aKind.w;
    vShow = smoothstep(0.0, 0.12, t) * (1.0 - t) * 0.5;
  } else {
    // A bank of mist crosses the water, thin where it starts and ends.
    at += vec3(-34.0 * (t - 0.5), 0.0, 9.0 * sin(t * 3.0 + aKind.y * 20.0));
    wide = vec2(17.0, 2.5) * aKind.w;
    vShow = sin(3.1416 * t) * uMist * 0.46;
  }
  vec4 mv = viewMatrix * vec4(at, 1.0);
  // Thins out round the ferry and before the eye, so it never covers the view.
  vShow *= smoothstep(5.0, 17.0, -mv.z) * mix(1.0, smoothstep(5.0, 13.0, distance(at.xz, uFerry.xz)), aKind.x);
  mv.xy += position.xy * wide;
  gl_Position = vShow < 0.004 ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * mv;
}`;

const FRAGMENT = `
uniform sampler2D uNoise; uniform float uTime; uniform vec3 uTint;
varying vec2 vUv; varying float vShow; varying float vSeed; varying float vLow;
void main() {
  vec2 c = vUv * 2.0 - 1.0;
  float n = texture2D(uNoise, vUv * mix(vec2(0.55), vec2(0.9, 0.22), vLow) + vec2(vSeed * 7.0 + uTime * 0.012, vSeed * 3.0 - uTime * 0.01)).b;
  float body = smoothstep(1.0, 0.1, length(c) + (n - 0.5) * 0.9);
  gl_FragColor = vec4(uTint, clamp(body * vShow * (0.45 + n), 0.0, 0.7));
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

export interface Mist { update(time: number, mist: number, light: Light, x: number, z: number): void }

export function buildMist(kit: Kit, scene: THREE.Scene, noise: THREE.Texture, chimneys: readonly THREE.Vector3[]): Mist {
  const lean = kit.quality === 'low';
  const from: number[] = [];
  const kind: number[] = [];
  const puffs = lean ? 4 : 7;
  chimneys.forEach((at, i) => {
    for (let k = 0; k < puffs; k += 1) { from.push(at.x, at.y, at.z); kind.push(0, (k + (i * 0.37) % 1) / puffs, 0.085 + (i % 3) * 0.012, 0.85 + (i % 4) * 0.12); }
  });
  const banks = lean ? 16 : 34;
  for (let i = 0; i < banks; i += 1) {
    const a = i * 2.39996;
    const r = 12 + Math.sqrt((i + 0.5) / banks) * 56;
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r;
    if (heightAt(x, z) > -0.6) continue;
    from.push(x, 0.9 + (i % 3) * 0.35, z);
    kind.push(1, (i * 0.618) % 1, 0.012 + (i % 5) * 0.002, 0.7 + (i % 4) * 0.2);
  }
  const plane = new THREE.PlaneGeometry(2, 2);
  const g = new THREE.InstancedBufferGeometry();
  g.setIndex(plane.index);
  g.setAttribute('position', plane.attributes.position);
  g.setAttribute('uv', plane.attributes.uv);
  g.setAttribute('aFrom', new THREE.InstancedBufferAttribute(new Float32Array(from), 3));
  g.setAttribute('aKind', new THREE.InstancedBufferAttribute(new Float32Array(kind), 4));
  g.instanceCount = from.length / 3;
  const uniforms = { uTime: { value: 0 }, uMist: { value: 0 }, uFlow: { value: 1 }, uFerry: { value: new THREE.Vector3() }, uNoise: { value: noise }, uTint: { value: new THREE.Color() } };
  const mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms, vertexShader: VERTEX, fragmentShader: FRAGMENT, transparent: true, depthWrite: false }));
  mesh.frustumCulled = false;
  mesh.renderOrder = 4;
  scene.add(mesh);
  return {
    update(time, mist, light, x, z) {
      uniforms.uTime.value = time;
      uniforms.uMist.value = mist;
      uniforms.uFlow.value = kit.reducedMotion ? 0.5 : 1;
      uniforms.uFerry.value.set(x, 0, z);
      uniforms.uTint.value.copy(light.haze).lerp(light.horizon, 0.35).multiplyScalar(1.12);
    },
  };
}
