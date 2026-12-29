// What is drawn over the view on the kit's HUD canvas: a small pin over each
// place someone is waiting or something can be done, an arrow at the edge for
// one that is out of view, and the line that says a jetty is in reach. All of
// it keeps to the part of the view the kit reports as free.
import * as THREE from 'three';
import type { HudLayout } from '../platform/kit/types';

export type PinKind = 'land' | 'wave' | 'crate' | 'bell' | 'lantern' | 'watch';
export interface Pin { x: number; y: number; z: number; label: string; kind: PinKind; main: boolean }

const INK = '#f6ead2';
const DARK = '#1a1626';
const ACCENT = '#ffb35c';
const BACK = 'rgba(16, 20, 38, 0.8)';
const RING: Record<PinKind, string> = { land: ACCENT, wave: INK, crate: '#ff9a3c', bell: '#f0c25a', lantern: '#ff8f52', watch: '#b9c8ff' };
const FACE = 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif';
const LABEL = `600 13px ${FACE}`;
const PROMPT = `600 15px ${FACE}`;

const seen = new THREE.Vector3();
const taken: Array<{ l: number; t: number; r: number; b: number }> = [];

export function clearOverlay(canvas: HTMLCanvasElement): void {
  canvas.getContext('2d')?.clearRect(0, 0, canvas.width, canvas.height);
}

function glyph(ctx: CanvasRenderingContext2D, kind: PinKind, x: number, y: number): void {
  ctx.fillStyle = RING[kind];
  ctx.strokeStyle = RING[kind];
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  if (kind === 'wave') {
    // A figure with one arm up.
    ctx.arc(x - 1, y - 4.5, 2.4, 0, 6.3);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(x - 1, y - 0.5); ctx.lineTo(x - 1, y + 6);
    ctx.moveTo(x - 1, y + 0.6); ctx.lineTo(x + 4.6, y - 5);
    ctx.moveTo(x - 1, y + 0.6); ctx.lineTo(x - 5, y + 3);
    ctx.stroke();
  } else if (kind === 'crate') {
    ctx.arc(x, y + 1, 4.8, 0, 6.3);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(x, y - 4); ctx.quadraticCurveTo(x + 1, y - 7, x + 4, y - 6.4);
    ctx.stroke();
  } else if (kind === 'bell') {
    ctx.moveTo(x - 5.5, y + 3.5); ctx.quadraticCurveTo(x - 3.2, y + 1, x - 3.2, y - 2);
    ctx.quadraticCurveTo(x, y - 9, x + 3.2, y - 2); ctx.quadraticCurveTo(x + 3.2, y + 1, x + 5.5, y + 3.5);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x, y + 5.4, 1.6, 0, 6.3);
    ctx.fill();
  } else if (kind === 'watch') {
    for (let i = 0; i < 8; i += 1) { const a = (i / 8) * 6.283; ctx.moveTo(x + Math.cos(a) * 2.6, y + Math.sin(a) * 2.6); ctx.lineTo(x + Math.cos(a) * 6.4, y + Math.sin(a) * 6.4); }
    ctx.stroke();
  } else if (kind === 'lantern') {
    ctx.ellipse(x, y, 4.6, 5.4, 0, 0, 6.3);
    ctx.fill();
    ctx.fillRect(x - 2.4, y - 7.4, 4.8, 1.8);
    ctx.fillRect(x - 2.4, y + 5.6, 4.8, 1.8);
  } else {
    // An arrow down on to a deck.
    ctx.moveTo(x, y - 6); ctx.lineTo(x, y + 2.4);
    ctx.moveTo(x - 3.6, y - 1); ctx.lineTo(x, y + 2.6); ctx.lineTo(x + 3.6, y - 1);
    ctx.moveTo(x - 5.4, y + 6); ctx.lineTo(x + 5.4, y + 6);
    ctx.stroke();
  }
}

const fits = (l: number, t: number, r: number, b: number): boolean => taken.every((k) => r < k.l || l > k.r || b < k.t || t > k.b);

export function drawOverlay(canvas: HTMLCanvasElement, layout: HudLayout, camera: THREE.PerspectiveCamera, pins: Pin[], prompt: string, key: string): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const { width, height, free } = layout;
  const edge = layout.shape === 'wide' ? 34 : 28;
  const left = free.left + edge;
  const right = free.right - edge;
  const top = free.top + 22;
  const bottom = free.bottom - 24;
  if (right - left < 60 || bottom - top < 30) return;
  taken.length = 0;
  ctx.textBaseline = 'middle';

  if (prompt) {
    // Low in the middle of the free part, over the water in front of the ferry.
    ctx.font = PROMPT;
    const words = ctx.measureText(prompt).width;
    const chip = key ? Math.max(26, ctx.measureText(key).width + 16) : 0;
    const w = Math.min(free.right - free.left - 16, words + (key ? chip + 32 : 32));
    const cx = (free.left + free.right) / 2;
    const y = bottom - 2;
    const l = cx - w / 2;
    ctx.fillStyle = BACK;
    ctx.beginPath();
    ctx.roundRect(l, y - 19, w, 38, 19);
    ctx.fill();
    if (key) {
      ctx.fillStyle = ACCENT;
      ctx.beginPath();
      ctx.roundRect(l + 7, y - 12, chip, 24, 12);
      ctx.fill();
      ctx.fillStyle = DARK;
      ctx.textAlign = 'center';
      ctx.fillText(key, l + 7 + chip / 2, y + 1);
    }
    ctx.fillStyle = INK;
    ctx.textAlign = 'left';
    ctx.fillText(prompt, l + 16 + (key ? chip : 0), y + 1, w - chip - 28);
    taken.push({ l: l - 6, t: y - 25, r: l + w + 6, b: y + 25 });
  }

  // The main one first, so its label is the one that is kept.
  for (const pin of [...pins].sort((a, b) => Number(b.main) - Number(a.main))) {
    seen.set(pin.x, pin.y, pin.z).applyMatrix4(camera.matrixWorldInverse);
    const away = Math.hypot(pin.x - camera.position.x, pin.z - camera.position.z);
    let sx = seen.x >= 0 ? right + 99 : left - 99;
    let sy = (top + bottom) / 2;
    if (seen.z < -0.1) {
      seen.applyMatrix4(camera.projectionMatrix);
      sx = (seen.x * 0.5 + 0.5) * width;
      sy = (-seen.y * 0.5 + 0.5) * height;
    }
    const out = sx < left || sx > right;
    const x = Math.max(left, Math.min(right, sx));
    let y = Math.max(top, Math.min(bottom, sy));
    const down = y < (top + bottom) / 2 ? 34 : -34;
    for (let k = 0; k < 6 && !fits(x - 16, y - 16, x + 16, y + 16); k += 1) y += down;
    if (y < top || y > bottom || !fits(x - 16, y - 16, x + 16, y + 16)) continue;
    taken.push({ l: x - 16, t: y - 16, r: x + 16, b: y + 16 });
    ctx.globalAlpha = pin.main ? 1 : 0.88;
    ctx.fillStyle = BACK;
    ctx.beginPath();
    ctx.arc(x, y, 14, 0, 6.3);
    ctx.fill();
    ctx.strokeStyle = RING[pin.kind];
    ctx.lineWidth = pin.main ? 2.5 : 1.25;
    ctx.stroke();
    glyph(ctx, pin.kind, x, y);
    if (out) {
      const s = sx < left ? -1 : 1;
      ctx.fillStyle = RING[pin.kind];
      ctx.beginPath();
      ctx.moveTo(x + s * 24, y); ctx.lineTo(x + s * 17.5, y - 5.5); ctx.lineTo(x + s * 17.5, y + 5.5);
      ctx.closePath();
      ctx.fill();
    }
    if (pin.main || (!out && away < 75)) {
      ctx.font = LABEL;
      const w = ctx.measureText(pin.label).width + 18;
      // Beside the pin at an edge, above it elsewhere.
      let l = out ? (sx < left ? x + 21 : x - 21 - w) : x - w / 2;
      let t = out ? y - 12 : y - 43;
      if (t < free.top + 4) t = y + 19;
      l = Math.max(free.left + 8, Math.min(free.right - 8 - w, l));
      if (fits(l, t, l + w, t + 24)) {
        taken.push({ l, t, r: l + w, b: t + 24 });
        ctx.fillStyle = BACK;
        ctx.beginPath();
        ctx.roundRect(l, t, w, 24, 12);
        ctx.fill();
        ctx.fillStyle = INK;
        ctx.textAlign = 'center';
        ctx.fillText(pin.label, l + w / 2, t + 12.5);
      }
    }
    ctx.globalAlpha = 1;
  }
}
