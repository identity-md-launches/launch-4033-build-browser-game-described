// Collects simple shapes into one mesh for each kind of surface, so a harbour
// of thousands of parts is drawn in a handful of calls.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { Kit } from '../platform/kit/types';
import { clothSurface, leafSurface, plasterSurface, rockSurface, stoneSurface, tileSurface, woodSurface, type Surface } from './textures';

export type Stuff = 'wood' | 'plaster' | 'tile' | 'stone' | 'rock' | 'leaf' | 'cloth' | 'brass';

/** How many metres one repeat of each surface covers. */
const METRES: Record<Stuff, number> = { wood: 1.7, plaster: 4, tile: 2.6, stone: 3.2, rock: 3.6, leaf: 2.6, cloth: 0.7, brass: 1 };

export type Materials = Record<Stuff, THREE.MeshStandardMaterial>;

/**
 * A bump map has no answer for a surface seen exactly edge on, and gives a normal that is not a number.
 * Such a pixel, smeared by the water or the glow, becomes a white blot: there the plain normal is kept.
 */
export const steadyNormals = (fragmentShader: string): string => fragmentShader.replace('#include <normal_fragment_maps>',
  '#include <normal_fragment_maps>\nif (any(isnan(normal)) || any(isinf(normal))) normal = nonPerturbedNormal;\nif (any(isnan(normal)) || any(isinf(normal))) normal = vec3(0.0, 0.0, 1.0);');

export function surfaceMaterial(params: THREE.MeshStandardMaterialParameters): THREE.MeshStandardMaterial {
  const material = new THREE.MeshStandardMaterial(params);
  material.onBeforeCompile = (shader) => { shader.fragmentShader = steadyNormals(shader.fragmentShader); };
  return material;
}

/** The one wind of the harbour: the time, shared by everything that leans with it. */
export const wind = { uWind: { value: 0 } };

/** Lets a surface lean with the wind above a height: not at all below low, the whole reach (in metres) from high up. */
export function sway(material: THREE.MeshStandardMaterial, low: number, high: number, reach: number): THREE.MeshStandardMaterial {
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uWind = wind.uWind;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nuniform float uWind;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
  {
    vec3 stood = vec3(modelMatrix * vec4(position, 1.0));
    #ifdef USE_INSTANCING
      stood = vec3(modelMatrix * instanceMatrix * vec4(position, 1.0));
    #endif
    float held = smoothstep(${low.toFixed(2)}, ${high.toFixed(2)}, position.y) * ${reach.toFixed(3)};
    float gust = 0.6 + 0.4 * sin(uWind * 0.31 + stood.x * 0.03);
    transformed.x += held * gust * (sin(uWind * 1.25 + stood.x * 0.35 + stood.z * 0.21) - 0.45);
    transformed.z += held * gust * 0.6 * sin(uWind * 1.02 + stood.z * 0.4 + stood.x * 0.17);
  }`);
    shader.fragmentShader = steadyNormals(shader.fragmentShader);
  };
  material.customProgramCacheKey = () => `sway ${low} ${high} ${reach}`;
  return material;
}

export function makeMaterials(kit: Kit): Materials {
  const made = (s: Surface, roughness: number, bumpScale: number, side: THREE.Side = THREE.FrontSide): THREE.MeshStandardMaterial =>
    surfaceMaterial({ map: s.map, bumpMap: s.bump, bumpScale, roughness, vertexColors: true, side });
  const wood = woodSurface(kit);
  const brass = made(plasterSurface(kit), 0.32, 0.4);
  brass.metalness = 0.85;
  return {
    wood: made(wood, 0.78, 2.4, THREE.DoubleSide),
    plaster: made(plasterSurface(kit), 0.92, 1.2),
    tile: made(tileSurface(kit), 0.82, 4),
    stone: made(stoneSurface(kit), 0.95, 4),
    rock: made(rockSurface(kit), 0.93, 4),
    leaf: sway(made(leafSurface(kit), 0.9, 3), 2.2, 9, 0.2),
    cloth: sway(made(clothSurface(kit), 0.96, 1.2, THREE.DoubleSide), 2.3, 6, 0.09),
    brass,
  };
}

const scratch = new THREE.Matrix4();
const euler = new THREE.Euler();
const turn = new THREE.Quaternion();
const at = new THREE.Vector3();
const size = new THREE.Vector3();
const tint = new THREE.Color();

/** A place, a turn about the vertical axis, and a size. */
export function place(x: number, y: number, z: number, ry = 0, sx = 1, sy = sx, sz = sx, rx = 0, rz = 0): THREE.Matrix4 {
  return new THREE.Matrix4().compose(at.set(x, y, z), turn.setFromEuler(euler.set(rx, ry, rz, 'YXZ')), size.set(sx, sy, sz));
}

export class Builder {
  /** Everything added is placed inside this frame: set it to a house's corner, then build the house. */
  readonly frame = new THREE.Matrix4();
  private bins = new Map<Stuff, THREE.BufferGeometry[]>();
  private pieces = 0;

  add(stuff: Stuff, geometry: THREE.BufferGeometry, colour: number, where?: THREE.Matrix4): void {
    const g = geometry.index ? geometry.toNonIndexed() : geometry.clone();
    if (!g.attributes.normal) g.computeVertexNormals();
    const position = g.attributes.position;
    const normal = g.attributes.normal;
    const count = position.count;
    const uv = new Float32Array(count * 2);
    const colours = new Float32Array(count * 3);
    tint.setHex(colour);
    const scale = where ? size.setFromMatrixScale(where) : size.set(1, 1, 1);
    const per = METRES[stuff];
    // Timber is sawn along its length: the grain follows the longest side, and no two planks are cut from the same place.
    g.computeBoundingBox();
    const span = g.boundingBox ? g.boundingBox.getSize(at).multiply(scale) : at.set(1, 0, 0);
    const wood = stuff === 'wood';
    const tall = wood && span.y > span.x && span.y > span.z;
    const deep = wood && !tall && span.z > span.x;
    this.pieces += 1;
    const cutU = wood ? (this.pieces * 0.381) % 1 : 0;
    const cutV = wood ? ((this.pieces * 3) % 8) / 8 + 0.0625 : 0;
    for (let i = 0; i < count; i += 1) {
      const nx = Math.abs(normal.getX(i));
      const ny = Math.abs(normal.getY(i));
      const nz = Math.abs(normal.getZ(i));
      const x = position.getX(i) * scale.x;
      const y = position.getY(i) * scale.y;
      const z = position.getZ(i) * scale.z;
      // Laid on from whichever side the surface faces.
      const top = ny > nx && ny > nz;
      const u = tall ? (top ? x : y) : top ? (deep ? z : x) : nx > nz ? z : x;
      const v = tall ? (top ? z : nx > nz ? z : x) : top ? (deep ? x : z) : y;
      uv[i * 2] = u / per + cutU;
      uv[i * 2 + 1] = v / per + cutV;
      colours[i * 3] = tint.r;
      colours[i * 3 + 1] = tint.g;
      colours[i * 3 + 2] = tint.b;
    }
    for (const name of ['uv1', 'uv2', 'tangent']) if (g.getAttribute(name)) g.deleteAttribute(name);
    g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    g.setAttribute('color', new THREE.BufferAttribute(colours, 3));
    scratch.copy(this.frame);
    if (where) scratch.multiply(where);
    g.applyMatrix4(scratch);
    const bin = this.bins.get(stuff);
    if (bin) bin.push(g); else this.bins.set(stuff, [g]);
  }

  box(stuff: Stuff, w: number, h: number, d: number, x: number, y: number, z: number, colour: number, ry = 0, rx = 0, rz = 0): void {
    this.add(stuff, new THREE.BoxGeometry(w, h, d), colour, place(x, y, z, ry, 1, 1, 1, rx, rz));
  }

  post(stuff: Stuff, top: number, bottom: number, h: number, x: number, y: number, z: number, colour: number, sides = 8): void {
    this.add(stuff, new THREE.CylinderGeometry(top, bottom, h, sides), colour, place(x, y, z));
  }

  /** A straight round bar from one point to another. */
  bar(stuff: Stuff, a: THREE.Vector3, b: THREE.Vector3, radius: number, colour: number, sides = 5): void {
    const length = a.distanceTo(b);
    const middle = a.clone().add(b).multiplyScalar(0.5);
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize());
    this.add(stuff, new THREE.CylinderGeometry(radius, radius, length, sides), colour, new THREE.Matrix4().compose(middle, q, new THREE.Vector3(1, 1, 1)));
  }

  /** One mesh for each surface that was used. Empties the builder. */
  build(materials: Materials, parent: THREE.Object3D, casts = true): void {
    for (const [stuff, list] of this.bins) {
      const merged = mergeGeometries(list, false);
      for (const g of list) g.dispose();
      const mesh = new THREE.Mesh(merged, materials[stuff]);
      mesh.castShadow = casts;
      mesh.receiveShadow = true;
      parent.add(mesh);
    }
    this.bins.clear();
  }
}

/** A ridged roof: w along the ridge (x), d across it. */
export function roofGeometry(w: number, h: number, d: number): THREE.BufferGeometry {
  const x = w / 2;
  const z = d / 2;
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute([
    -x, 0, z, x, 0, z, x, h, 0, -x, 0, z, x, h, 0, -x, h, 0,
    x, 0, -z, -x, 0, -z, -x, h, 0, x, 0, -z, -x, h, 0, x, h, 0,
    x, 0, z, x, 0, -z, x, h, 0, -x, 0, -z, -x, 0, z, -x, h, 0,
    -x, 0, -z, x, 0, -z, x, 0, z, -x, 0, -z, x, 0, z, -x, 0, z,
  ], 3));
  g.computeVertexNormals();
  return g;
}

/** A lump: a ball pushed in and out, for rocks and the crowns of trees. */
export function lumpGeometry(detail: number, rough: number, seed: number, flat: boolean): THREE.BufferGeometry {
  const g = new THREE.IcosahedronGeometry(1, detail);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i += 1) {
    const x = p.getX(i);
    const y = p.getY(i);
    const z = p.getZ(i);
    const k = 1 + rough * (Math.sin(x * 4.1 + seed) * Math.sin(y * 3.7 + seed * 2.3) + Math.sin(z * 5.3 + seed * 1.7) * 0.6);
    p.setXYZ(i, x * k, y * k, z * k);
    if (!flat) g.attributes.normal.setXYZ(i, x, y, z);
  }
  if (flat) g.computeVertexNormals();
  return g;
}
