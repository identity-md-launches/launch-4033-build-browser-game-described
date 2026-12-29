// A light shower: fine streaks in a box of air that travels with the view.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';

const VERTEX = `
attribute float aEnd;
uniform float uTime; uniform vec3 uEye;
varying float vFade;
void main() {
  vec3 box = vec3(40.0, 18.0, 40.0);
  vec3 p = position * box;
  p.y -= uTime * (15.0 + fract(position.x * 37.0) * 5.0);
  p.x += uTime * 1.3;
  p = mod(p - uEye, box) - box * vec3(0.5, 0.4, 0.5) + uEye;
  p += vec3(-0.035, 0.46, 0.0) * aEnd;
  vec4 mv = viewMatrix * vec4(p, 1.0);
  vFade = smoothstep(1.5, 5.0, -mv.z) * (1.0 - 0.5 * aEnd);
  gl_Position = projectionMatrix * mv;
}`;

const FRAGMENT = `
uniform float uRain; uniform vec3 uTint;
varying float vFade;
void main() {
  gl_FragColor = vec4(uTint, uRain * 0.34 * vFade);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

export interface Rain { update(time: number, amount: number, eye: THREE.Vector3, light: THREE.Color): void }

export function buildRain(kit: Kit, scene: THREE.Scene): Rain {
  const most = 1500;
  const seeds = new Float32Array(most * 6);
  const ends = new Float32Array(most * 2);
  for (let i = 0; i < most; i += 1) {
    for (let k = 0; k < 3; k += 1) { const v = Math.random(); seeds[i * 6 + k] = v; seeds[i * 6 + 3 + k] = v; }
    ends[i * 2 + 1] = 1;
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(seeds, 3));
  geometry.setAttribute('aEnd', new THREE.BufferAttribute(ends, 1));
  const uniforms = { uTime: { value: 0 }, uEye: { value: new THREE.Vector3() }, uRain: { value: 0 }, uTint: { value: new THREE.Color() } };
  const streaks = new THREE.LineSegments(geometry, new THREE.ShaderMaterial({ uniforms, vertexShader: VERTEX, fragmentShader: FRAGMENT, transparent: true, depthWrite: false }));
  streaks.frustumCulled = false;
  streaks.renderOrder = 6;
  scene.add(streaks);
  return {
    update(time, amount, eye, light) {
      streaks.visible = amount > 0.01;
      if (!streaks.visible) return;
      const share = (kit.quality === 'low' ? 0.35 : kit.quality === 'medium' ? 0.7 : 1) * (kit.reducedMotion ? 0.4 : 1);
      geometry.setDrawRange(0, Math.floor(most * share) * 2);
      uniforms.uTime.value = time;
      uniforms.uEye.value.copy(eye);
      uniforms.uRain.value = amount;
      uniforms.uTint.value.copy(light).lerp(WHITE, 0.55);
    },
  };
}
const WHITE = new THREE.Color(1, 1, 1);
