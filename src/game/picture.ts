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

/** One pixel that is not a number, or far too bright, would be smeared over the whole view by the glow. */
const guard = (): ShaderPass => new ShaderPass(new THREE.ShaderMaterial({
  uniforms: { tDiffuse: { value: null } },
  vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: 'uniform sampler2D tDiffuse; varying vec2 vUv; float safe(float v) { return isnan(v) ? 0.0 : clamp(v, 0.0, 24.0); } void main() { vec4 c = texture2D(tDiffuse, vUv); gl_FragColor = vec4(safe(c.r), safe(c.g), safe(c.b), 1.0); }',
}));

export function createPicture(kit: Kit, scene: THREE.Scene, camera: THREE.PerspectiveCamera, water: Water): (renderer: THREE.WebGLRenderer) => void {
  let composer: EffectComposer | null = null;
  let madeFor = '';
  let sizedTo = '';
  const size = new THREE.Vector2();
  return (renderer) => {
    water.mirror(renderer, camera);
    if (kit.quality === 'low') { renderer.render(scene, camera); return; }
    renderer.getDrawingBufferSize(size);
    if (!composer || madeFor !== kit.quality) {
      composer?.dispose();
      madeFor = kit.quality;
      sizedTo = '';
      composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(size.x, size.y, { type: THREE.HalfFloatType, samples: kit.quality === 'high' ? 4 : 0 }));
      composer.addPass(new RenderPass(scene, camera));
      composer.addPass(guard());
      composer.addPass(new UnrealBloomPass(new THREE.Vector2(size.x / 2, size.y / 2), 0.42, 0.65, 1.0));
      composer.addPass(new OutputPass());
    }
    const now = `${size.x}x${size.y}`;
    if (now !== sizedTo) { sizedTo = now; composer.setSize(size.x, size.y); }
    composer.render();
  };
}
