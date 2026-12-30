// How a frame is drawn: the reflection on the water first, then the scene,
// then a soft glow on everything brighter than white.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import type { Kit } from '../platform/kit/types';
import type { Water } from './water';

/**
 * One pixel that is not a number, or far too bright, would be smeared over the whole view by the glow.
 * The same pass darkens the corners a little, and adds a grain too fine to see that keeps the night sky from banding.
 */
const guard = (): ShaderPass => new ShaderPass(new THREE.ShaderMaterial({
  uniforms: { tDiffuse: { value: null } },
  vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `
uniform sampler2D tDiffuse;
varying vec2 vUv;
float safe(float v) { return isnan(v) ? 0.0 : clamp(v, 0.0, 24.0); }
void main() {
  vec4 c = texture2D(tDiffuse, vUv);
  vec3 k = vec3(safe(c.r), safe(c.g), safe(c.b));
  vec2 q = vUv - 0.5;
  k *= 1.0 - 0.52 * smoothstep(0.16, 0.62, dot(q, q) * 1.25);
  float grain = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
  k += k * grain * 0.035 + grain * 0.0012;
  gl_FragColor = vec4(max(k, 0.0), 1.0);
}`,
}));

export function createPicture(kit: Kit, scene: THREE.Scene, camera: THREE.PerspectiveCamera, water: Water): (renderer: THREE.WebGLRenderer) => void {
  let composer: EffectComposer | null = null;
  /** The pixel ratio the composer took from the renderer when it was made, and multiplies every size by. */
  let ratio = 1;
  let madeFor = '';
  let sizedTo = '';
  const size = new THREE.Vector2();
  /** What to ask of the composer to be given exactly this many pixels, and not a hair fewer. */
  const asked = (pixels: number): number => { const n = pixels / ratio; return n * ratio < pixels ? n * (1 + Number.EPSILON) : n; };
  /** The composer lets go of its own two pictures and leaves those of its passes. */
  const letGo = (): void => {
    if (!composer) return;
    for (const pass of composer.passes) pass.dispose();
    composer.dispose();
    composer = null;
  };
  return (renderer) => {
    water.mirror(renderer, camera);
    if (kit.quality === 'low') { letGo(); renderer.render(scene, camera); return; }
    renderer.getDrawingBufferSize(size);
    if (!composer || madeFor !== kit.quality) {
      letGo();
      madeFor = kit.quality;
      ratio = renderer.getPixelRatio();
      sizedTo = '';
      composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(size.x, size.y, { type: THREE.HalfFloatType, samples: kit.quality === 'high' ? 4 : 0 }));
      composer.addPass(new RenderPass(scene, camera));
      composer.addPass(guard());
      composer.addPass(new UnrealBloomPass(new THREE.Vector2(size.x / 2, size.y / 2), 0.42, 0.65, 1.0));
      composer.addPass(new OutputPass());
    }
    const now = `${size.x}x${size.y}`;
    if (now !== sizedTo) { sizedTo = now; composer.setSize(asked(size.x), asked(size.y)); }
    composer.render();
  };
}
