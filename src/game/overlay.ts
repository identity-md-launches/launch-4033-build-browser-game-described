// What is drawn over the view on the kit's HUD canvas: a small pin over each
// place someone is waiting or something can be done, an arrow at the edge for
// one that is out of view, the small aims of the day, and the line that says
// what can be done here. All of it keeps to the part of the view the kit
// reports as free.
import * as THREE from 'three';
import type { HudLayout } from '../platform/kit/types';
import type { Aim } from './aims';

export type PinKind = 'land' | 'wave' | 'crate' | 'bell' | 'lantern' | 'watch' | 'pod' | 'lily';
export interface Pin { x: number; y: number; z: number; label: string; kind: PinKind; main: boolean }

const INK = '#f6ead2';
const DARK = '#1a1626';
const ACCENT = '#ffb35c';
const BACK = 'rgba(16, 20, 38, 0.8)';
const PLATE = 'rgba(16, 20, 38, 0.7)';
const RING: Record<PinKind, string> = { land: ACCENT, wave: INK, crate: '#ff9a3c', bell: '#f0c25a', lantern: '#ff8f52', watch: '#b9c8ff', pod: '#c4e39a', lily: '#ffb9c0' };
const FACE = 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif';
const LABEL = `600 13px ${FACE}`;
const PLAIN = `400 13px ${FACE}`;
const PROMPT = `600 15px ${FACE}`;

const seen = new THREE.Vector3();
const taken: Array<{ l: number; t: number; r: number; b: number }> = [];

/** Empties the view at the end of the day. Setting the size starts the canvas afresh, whatever drawing the browser still had waiting. */
export function clearOverlay(canvas: HTMLCanvasElement): void {
  const width = canvas.width;
  canvas.width = width;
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
  } else if (kind === 'pod') {
    // A closed bud over a leaf.
    ctx.moveTo(x, y - 7); ctx.quadraticCurveTo(x + 6, y - 1, x, y + 3.4); ctx.quadraticCurveTo(x - 6, y - 1, x, y - 7);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(x - 6, y + 5.6); ctx.lineTo(x + 6, y + 5.6);
    ctx.stroke();
  } else if (kind === 'lily') {
    // Three open petals.
    for (const s of [-1, 0, 1]) {
      ctx.moveTo(x, y + 5); ctx.quadraticCurveTo(x + s * 6 - 3, y - 1, x + s * 6.4, y - 5.4 + Math.abs(s) * 2.6); ctx.quadraticCurveTo(x + s * 6 + 3, y, x, y + 5);
    }
    ctx.fill();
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

function tick(ctx: CanvasRenderingContext2D, x: number, y: number): void {
  ctx.strokeStyle = ACCENT;
  ctx.lineWidth = 2.25;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 5, y + 0.5); ctx.lineTo(x - 1.6, y + 4); ctx.lineTo(x + 5, y - 4);
  ctx.stroke();
}

const standing = (a: Aim): string => (a.need === 1 ? '' : `${a.have} / ${a.need}${a.timed ? ' s' : ''}`);

/** A dark plate behind the kit's own read-outs, whose words would be lost over a bright lantern or a white sky. */
function drawPlates(ctx: CanvasRenderingContext2D, layout: HudLayout): void {
  ctx.fillStyle = PLATE;
  const plate = (l: number, t: number, r: number, b: number, round: number): void => { ctx.beginPath(); ctx.roundRect(l, t, r - l, b - t, round); ctx.fill(); };
  const { objective, meters, counters } = layout;
  if (objective) plate(objective.left - 8, objective.top - 6, objective.right + 12, objective.bottom + 6, 10);
  if (layout.shape === 'upright') {
    // The meter and the counters stand in one block at the foot of the view.
    if (meters && counters) plate(0, meters.top - 8, layout.width, layout.height, 0);
    return;
  }
  if (meters) plate(meters.left - 10, meters.top - 7, meters.right + 10, meters.bottom + 9, 10);
  if (counters) plate(counters.left - 12, counters.top - 6, counters.right + 10, counters.bottom + 6, 10);
}

/** The aims of the day. A list with words on a wide view; on a phone a strip of marks and counts, with the words of the one that just moved on. Returns how far down it reaches. */
function drawAims(ctx: CanvasRenderingContext2D, layout: HudLayout, aims: readonly Aim[]): number {
  const { free } = layout;
  const wide = layout.shape === 'wide' && free.bottom - free.top > 250;
  // In line with the plate behind the objective above it.
  const left = Math.max(free.left + 6, (layout.objective?.left ?? 20) - 8);
  const top = free.top + 14;
  ctx.textAlign = 'left';
  const met = aims.filter((a) => a.have >= a.need).length;
  if (wide) {
    const w = 238;
    const h = 38 + aims.length * 23;
    ctx.fillStyle = PLATE;
    ctx.beginPath();
    ctx.roundRect(left, top, w, h, 12);
    ctx.fill();
    ctx.font = LABEL;
    ctx.fillStyle = INK;
    ctx.fillText('Small aims for today', left + 14, top + 18);
    ctx.textAlign = 'right';
    ctx.fillText(`${met} / ${aims.length}`, left + w - 14, top + 18);
    aims.forEach((a, i) => {
      const y = top + 41 + i * 23;
      const fresh = Math.max(0, 1 - a.since / 3);
      if (fresh > 0) {
        ctx.globalAlpha = fresh * 0.4;
        ctx.fillStyle = ACCENT;
        ctx.beginPath();
        ctx.roundRect(left + 5, y - 11, w - 10, 22, 8);
        ctx.fill();
        ctx.globalAlpha = 1;
      }
      glyph(ctx, a.glyph, left + 22, y);
      ctx.font = PLAIN;
      ctx.fillStyle = INK;
      ctx.textAlign = 'left';
      ctx.fillText(a.label, left + 38, y + 0.5);
      if (a.have >= a.need) tick(ctx, left + w - 20, y);
      else { ctx.textAlign = 'right'; ctx.fillText(standing(a), left + w - 14, y + 0.5); }
    });
    taken.push({ l: left - 4, t: top - 4, r: left + w + 4, b: top + h + 4 });
    return free.top;
  }
  // The marks. A count is dropped once its aim is met.
  ctx.font = LABEL;
  const room = free.right - left - 12;
  const widths = aims.map((a) => 24 + (a.have >= a.need ? 14 : a.need === 1 ? 0 : ctx.measureText(standing(a).replace(' s', '').replace(/ /g, '')).width + 2));
  const gap = Math.max(4, Math.min(14, (room - 16 - widths.reduce((n, v) => n + v, 0)) / aims.length));
  const w = Math.min(room, widths.reduce((n, v) => n + v, 0) + gap * (aims.length - 1) + 16);
  ctx.fillStyle = PLATE;
  ctx.beginPath();
  ctx.roundRect(left, top, w, 28, 14);
  ctx.fill();
  let x = left + 8;
  aims.forEach((a, i) => {
    const fresh = Math.max(0, 1 - a.since / 3);
    if (fresh > 0) {
      ctx.globalAlpha = fresh * 0.4;
      ctx.fillStyle = ACCENT;
      ctx.beginPath();
      ctx.roundRect(x - 3, top + 3, widths[i] + 4, 22, 11);
      ctx.fill();
      ctx.globalAlpha = 1;
    }
    glyph(ctx, a.glyph, x + 9, top + 14);
    ctx.font = LABEL;
    ctx.textAlign = 'left';
    ctx.fillStyle = INK;
    if (a.have >= a.need) tick(ctx, x + 27, top + 14);
    else if (a.need > 1) ctx.fillText(`${a.have}/${a.need}`, x + 22, top + 14.5);
    x += widths[i] + gap;
  });
  taken.push({ l: left - 4, t: top - 4, r: left + w + 4, b: top + 32 });
  const latest = aims.reduce((best, a) => (a.since < best.since ? a : best));
  if (latest.since < 4) {
    const words = `${latest.label}${latest.have >= latest.need ? ': done' : `: ${latest.have} of ${latest.need}${latest.timed ? ' s' : ''}`}`;
    const lw = Math.min(room, ctx.measureText(words).width + 20);
    ctx.globalAlpha = Math.min(1, (4 - latest.since) * 2);
    ctx.fillStyle = BACK;
    ctx.beginPath();
    ctx.roundRect(left, top + 33, lw, 24, 12);
    ctx.fill();
    ctx.fillStyle = INK;
    ctx.fillText(words, left + 10, top + 45.5, lw - 20);
    ctx.globalAlpha = 1;
    taken.push({ l: left - 4, t: top + 30, r: left + lw + 4, b: top + 60 });
  }
  return top + 26;
}

export function drawOverlay(canvas: HTMLCanvasElement, layout: HudLayout, camera: THREE.PerspectiveCamera, pins: Pin[], prompt: string, key: string, aims: readonly Aim[]): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const { width, height, free } = layout;
  const edge = layout.shape === 'wide' ? 34 : 28;
  const left = free.left + edge;
  const right = free.right - edge;
  taken.length = 0;
  ctx.textBaseline = 'middle';
  drawPlates(ctx, layout);
  const top = drawAims(ctx, layout, aims) + 22;
  const bottom = free.bottom - 24;
  if (right - left < 60 || bottom - top < 30) return;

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
