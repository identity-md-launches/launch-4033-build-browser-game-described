// The dark patch under everything that stands. One picture of the harbour from
// above, painted when the place is built and laid over both the land and the
// water, so a house on a far hill sits on the ground as firmly as one close by,
// where the sun's own shadows reach.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';

/** Half the width of the picture, in metres. */
export const SHADE_REACH = 180;
const SIZE = 2048;

export class Shade {
  readonly texture: THREE.CanvasTexture;
  private ctx: CanvasRenderingContext2D | null;

  constructor(kit: Kit) {
    const size = kit.quality === 'low' ? SIZE / 2 : SIZE;
    const canvas = kit.canvas2d(size, size);
    this.ctx = canvas.getContext('2d');
    if (this.ctx) {
      this.ctx.fillStyle = '#ffffff';
      this.ctx.fillRect(0, 0, size, size);
      const per = size / (SHADE_REACH * 2);
      this.ctx.setTransform(per, 0, 0, per, size / 2, size / 2);
    }
    this.texture = new THREE.CanvasTexture(canvas);
    this.texture.flipY = false;
    this.texture.anisotropy = 4;
  }

  /** A soft round patch: a tree, a rock, a buoy. strength is 0 to 1. */
  disc(x: number, z: number, r: number, strength: number): void {
    const c = this.ctx;
    if (!c) return;
    const g = c.createRadialGradient(x, z, r * 0.25, x, z, r);
    g.addColorStop(0, `rgba(0, 0, 0, ${strength})`);
    g.addColorStop(0.6, `rgba(0, 0, 0, ${strength * 0.45})`);
    g.addColorStop(1, 'rgba(0, 0, 0, 0)');
    c.fillStyle = g;
    c.fillRect(x - r, z - r, r * 2, r * 2);
  }

  /** A soft oblong: a house, a jetty, a hull. w lies along x before it is turned by ry, as a model would be. */
  slab(x: number, z: number, w: number, d: number, ry: number, strength: number, soft = 1.3): void {
    const c = this.ctx;
    if (!c) return;
    c.save();
    c.translate(x, z);
    c.rotate(-ry);
    // Laid on in thin sheets, each a little smaller, which softens the edge.
    const sheets = 7;
    c.fillStyle = `rgba(0, 0, 0, ${1 - Math.pow(1 - strength, 1 / sheets)})`;
    for (let i = 0; i < sheets; i += 1) {
      const out = soft * (1 - (2 * i) / (sheets - 1)) * 0.5 + soft * 0.35;
      const hw = Math.max(0.1, w / 2 + out);
      const hd = Math.max(0.1, d / 2 + out);
      c.beginPath();
      c.roundRect(-hw, -hd, hw * 2, hd * 2, Math.min(hw, hd, soft));
      c.fill();
    }
    c.restore();
  }
}
