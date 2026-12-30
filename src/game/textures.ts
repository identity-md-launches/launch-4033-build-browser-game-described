// Every surface in the harbour is painted here, in code, when the game starts:
// a colour map close to white, tinted by the colours of the geometry, and a
// height map that gives the surface its relief.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';

/** Small repeatable random number generator, so the harbour is the same every visit. */
export function makeRng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Tiling fractal noise: size x size values from 0 to 1. */
export function fbmField(size: number, basePeriod: number, octaves: number, seed: number): Float32Array {
  const out = new Float32Array(size * size);
  const rand = makeRng(seed);
  let amp = 0.5;
  let total = 0;
  let period = basePeriod;
  for (let o = 0; o < octaves; o += 1) {
    const lattice = new Float32Array(period * period);
    for (let i = 0; i < lattice.length; i += 1) lattice[i] = rand();
    const cell = size / period;
    for (let y = 0; y < size; y += 1) {
      const fy = y / cell;
      const y0 = Math.floor(fy) % period;
      const y1 = (y0 + 1) % period;
      let ty = fy - Math.floor(fy);
      ty = ty * ty * (3 - 2 * ty);
      for (let x = 0; x < size; x += 1) {
        const fx = x / cell;
        const x0 = Math.floor(fx) % period;
        const x1 = (x0 + 1) % period;
        let tx = fx - Math.floor(fx);
        tx = tx * tx * (3 - 2 * tx);
        const a = lattice[y0 * period + x0];
        const b = lattice[y0 * period + x1];
        const c = lattice[y1 * period + x0];
        const d = lattice[y1 * period + x1];
        out[y * size + x] += amp * (a + (b - a) * tx + (c - a) * ty + (a - b - c + d) * tx * ty);
      }
    }
    total += amp;
    amp *= 0.5;
    period *= 2;
  }
  for (let i = 0; i < out.length; i += 1) out[i] /= total;
  return out;
}

export interface Surface { map: THREE.CanvasTexture; bump: THREE.CanvasTexture }

/** Fills in one point of a surface: out[0] is how light it is, out[1] how high, both 0 to 1. */
type Paint = (x: number, y: number, i: number, out: [number, number]) => void;

function painted(kit: Kit, size: number, warmth: number, paint: Paint): Surface {
  const colour = kit.canvas2d(size, size);
  const height = kit.canvas2d(size, size);
  const cctx = colour.getContext('2d');
  const hctx = height.getContext('2d');
  if (cctx && hctx) {
    const cimage = cctx.createImageData(size, size);
    const himage = hctx.createImageData(size, size);
    const out: [number, number] = [1, 0.5];
    for (let y = 0; y < size; y += 1) {
      for (let x = 0; x < size; x += 1) {
        const i = y * size + x;
        paint(x, y, i, out);
        const v = Math.max(0, Math.min(1, out[0])) * 255;
        const cool = (1 - out[0]) * warmth * 255;
        cimage.data[i * 4] = Math.min(255, v + cool);
        cimage.data[i * 4 + 1] = v;
        cimage.data[i * 4 + 2] = Math.max(0, v - cool);
        cimage.data[i * 4 + 3] = 255;
        const h = Math.max(0, Math.min(1, out[1])) * 255;
        himage.data[i * 4] = h;
        himage.data[i * 4 + 1] = h;
        himage.data[i * 4 + 2] = h;
        himage.data[i * 4 + 3] = 255;
      }
    }
    cctx.putImageData(cimage, 0, 0);
    hctx.putImageData(himage, 0, 0);
  }
  const finish = (canvas: HTMLCanvasElement, isColour: boolean): THREE.CanvasTexture => {
    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    texture.anisotropy = 4;
    if (isColour) texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  };
  return { map: finish(colour, true), bump: finish(height, false) };
}

const SIZE = 256;

/** Planks with grain, a dark seam between each and a nail here and there. */
export function woodSurface(kit: Kit): Surface {
  const grain = fbmField(SIZE, 4, 5, 11);
  const fine = fbmField(SIZE, 32, 3, 12);
  const rand = makeRng(5);
  const tones: number[] = [];
  for (let i = 0; i < 8; i += 1) tones.push(rand());
  const plank = SIZE / 8;
  return painted(kit, SIZE, 0.16, (x, y, i, out) => {
    const row = Math.floor(y / plank);
    const inPlank = (y % plank) / plank;
    const along = ((x >> 3) + row * 37) % SIZE;
    const streak = grain[((y * 3 + row * 61) % SIZE) * SIZE + along];
    const edge = Math.min(1, Math.min(inPlank, 1 - inPlank) * 11);
    const joint = Math.abs(((x + row * 97) % SIZE) - 128) < 1.2 ? 0.78 : 1;
    const rings = 0.5 + 0.5 * Math.sin((streak * 9 + inPlank * 2) * 6.28);
    out[0] = (0.56 + tones[row] * 0.2 + rings * 0.1 + fine[i] * 0.16) * (0.4 + 0.6 * edge) * joint;
    out[1] = (0.55 + rings * 0.14 + fine[i] * 0.2) * edge * joint;
  });
}

/** Lime plaster: nearly smooth, stained in patches. */
export function plasterSurface(kit: Kit): Surface {
  const body = fbmField(SIZE, 3, 6, 21);
  const fine = fbmField(SIZE, 40, 2, 22);
  return painted(kit, SIZE, 0.1, (_x, _y, i, out) => {
    out[0] = 0.7 + body[i] * 0.34 + (fine[i] - 0.5) * 0.08;
    out[1] = body[i] * 0.6 + fine[i] * 0.4;
  });
}

/** Overlapping clay roof tiles. */
export function tileSurface(kit: Kit): Surface {
  const fine = fbmField(SIZE, 8, 5, 31);
  const rand = makeRng(9);
  const tones: number[] = [];
  for (let i = 0; i < 128; i += 1) tones.push(rand());
  return painted(kit, SIZE, 0.12, (x, y, i, out) => {
    const row = Math.floor(y / 32);
    const across = x / 32 + (row % 2) * 0.5;
    const column = Math.floor(across) % 8;
    const u = across - Math.floor(across) - 0.5;
    const v = (y % 32) / 32;
    const curve = Math.sqrt(Math.max(0, 1 - u * u * 3.6));
    out[0] = (0.5 + tones[row * 8 + column] * 0.26 + fine[i] * 0.2) * (0.45 + 0.55 * curve) * (0.5 + 0.5 * Math.min(1, v * 5));
    out[1] = curve * (0.35 + v * 0.55) + fine[i] * 0.08;
  });
}

/** Rough blocks of cut stone. */
export function stoneSurface(kit: Kit): Surface {
  const body = fbmField(SIZE, 5, 6, 41);
  const fine = fbmField(SIZE, 48, 2, 42);
  const rand = makeRng(13);
  const tones: number[] = [];
  for (let i = 0; i < 64; i += 1) tones.push(rand());
  return painted(kit, SIZE, 0.07, (x, y, i, out) => {
    const wobble = (body[i] - 0.5) * 9;
    const row = Math.floor((((y + wobble) % SIZE) + SIZE) % SIZE / 42.667);
    const v = ((((y + wobble) % SIZE) + SIZE) % 42.667) / 42.667;
    const across = ((x + wobble + row * 29) % SIZE + SIZE) % SIZE / 64;
    const u = across - Math.floor(across);
    const gap = Math.min(1, Math.min(Math.min(u, 1 - u) * 14, Math.min(v, 1 - v) * 10));
    out[0] = (0.5 + tones[(row * 7 + Math.floor(across)) % 64] * 0.22 + body[i] * 0.3 + (fine[i] - 0.5) * 0.2) * (0.5 + 0.5 * gap);
    out[1] = (0.4 + body[i] * 0.45 + fine[i] * 0.15) * (0.25 + 0.75 * gap);
  });
}

/** Weathered rock: strata and cracks, with no joints cut by hand. */
export function rockSurface(kit: Kit): Surface {
  const body = fbmField(SIZE, 4, 6, 141);
  const fold = fbmField(SIZE, 3, 4, 142);
  const fine = fbmField(SIZE, 44, 2, 143);
  return painted(kit, SIZE, 0.08, (_x, y, i, out) => {
    const crack = Math.min(1, Math.abs(body[i] - 0.5) * 15);
    const layer = 0.5 + 0.5 * Math.sin((y / SIZE) * 6.2832 * 5 + fold[i] * 13);
    out[0] = (0.5 + fold[i] * 0.32 + layer * 0.12 + (fine[i] - 0.5) * 0.26) * (0.62 + 0.38 * crack);
    out[1] = (0.3 + layer * 0.22 + body[i] * 0.35 + fine[i] * 0.2) * (0.45 + 0.55 * crack);
  });
}

/** Grass, sand and earth: one map, tinted by the colour of the land. */
export function groundSurface(kit: Kit): Surface {
  const size = 512;
  const body = fbmField(size, 6, 7, 51);
  const fine = fbmField(size, 96, 2, 52);
  return painted(kit, size, 0.08, (_x, _y, i, out) => {
    const tuft = Math.pow(fine[i], 1.6);
    out[0] = 0.42 + body[i] * 0.42 + tuft * 0.42;
    out[1] = body[i] * 0.45 + tuft * 0.75;
  });
}

/** Clumps of leaves. */
export function leafSurface(kit: Kit): Surface {
  const clumps = fbmField(SIZE, 12, 3, 61);
  const fine = fbmField(SIZE, 40, 2, 62);
  return painted(kit, SIZE, -0.06, (_x, _y, i, out) => {
    const lump = Math.min(1, Math.max(0, (clumps[i] - 0.3) * 2.4));
    out[0] = 0.34 + lump * 0.42 + fine[i] * 0.3;
    out[1] = lump * 0.7 + fine[i] * 0.3;
  });
}

/** A plain weave, for coats, awnings and sails. */
export function clothSurface(kit: Kit): Surface {
  const folds = fbmField(SIZE, 4, 4, 71);
  return painted(kit, SIZE, 0.05, (x, y, i, out) => {
    const weave = 0.5 + 0.25 * Math.sin(x * 0.785) + 0.25 * Math.sin(y * 0.785 + (x & 8 ? 3.14 : 0));
    out[0] = 0.72 + folds[i] * 0.24 + weave * 0.08;
    out[1] = folds[i] * 0.65 + weave * 0.35;
  });
}

/** Ribbed paper with fibres, for the lanterns. */
export function paperSurface(kit: Kit): Surface {
  const fibres = fbmField(SIZE, 24, 3, 81);
  return painted(kit, SIZE, 0.08, (_x, y, i, out) => {
    const rib = Math.pow(Math.abs(Math.sin((y / SIZE) * Math.PI * 9)), 0.5);
    out[0] = 0.66 + rib * 0.24 + fibres[i] * 0.16;
    out[1] = rib * 0.8 + fibres[i] * 0.2;
  });
}

/** Slopes of small waves: red and green hold the tilt, blue the height. Tiles. */
export function waveTexture(): THREE.DataTexture {
  const size = 256;
  const field = fbmField(size, 5, 5, 91);
  const data = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const i = y * size + x;
      const dx = field[y * size + ((x + 1) % size)] - field[y * size + ((x + size - 1) % size)];
      const dy = field[((y + 1) % size) * size + x] - field[((y + size - 1) % size) * size + x];
      data[i * 4] = Math.max(0, Math.min(255, 128 + dx * 1500));
      data[i * 4 + 1] = Math.max(0, Math.min(255, 128 + dy * 1500));
      data[i * 4 + 2] = field[i] * 255;
      data[i * 4 + 3] = 255;
    }
  }
  const texture = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.magFilter = THREE.LinearFilter;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.generateMipmaps = true;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}
