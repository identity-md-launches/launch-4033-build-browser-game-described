// The shape of the day: what happens when, what time the harbour clock shows,
// how fast the light goes, and the weather. Everything here is counted in
// seconds of play. Nothing on this list is a deadline: what the player does not
// do is done by a neighbour, or keeps for tomorrow.
import { clamp, mix, smooth } from './map';

export const DAY = {
  oranges: 46,
  shower: 104,
  showerEnds: 158,
  bowEnds: 208,
  keeper: 198,
  lastBoarding: 286,
  show: 300,
  showEnds: 342,
  /** The keeper waits for the bell until after the fireworks, then lights the great lamp alone. */
  keeperEnds: 356,
  /** The sky lanterns go up, one for everyone the player carried. */
  farewell: 345,
  /** From here the player may light the last lantern. */
  last: 366,
  /** By here a neighbour has. */
  ends: 430,
  epilogue: 6,
};

// Seconds of play against the hour of light that sky.ts paints. Sunset falls at 190.
const LIGHT: Array<[number, number]> = [[0, -60], [95, 30], [190, 125], [290, 205], [430, 330]];

/** The hour of light at this moment of the day. */
export function hourOf(day: number): number {
  for (let i = 1; i < LIGHT.length; i += 1) {
    const [from, a] = LIGHT[i - 1];
    const [to, b] = LIGHT[i];
    if (day <= to) return mix(a, b, clamp((day - from) / (to - from), 0, 1));
  }
  return LIGHT[LIGHT.length - 1][1];
}

/** What the harbour clock says: half past four at the start, eight when the fireworks begin. */
export function clockText(day: number): string {
  const minutes = Math.floor((16 * 60 + 30 + day * 0.7) / 5) * 5;
  return `${Math.floor(minutes / 60) - 12}:${String(minutes % 60).padStart(2, '0')} pm`;
}

export interface Weather {
  /** Each from 0 to 1: cloud over the whole sky, falling rain, the rainbow after it, and the evening mist. */
  cloud: number; rain: number; bow: number; mist: number;
}

export function weatherAt(day: number, out: Weather): Weather {
  out.cloud = smooth(DAY.shower - 16, DAY.shower + 8, day) * (1 - smooth(DAY.showerEnds - 14, DAY.showerEnds + 14, day));
  out.rain = smooth(DAY.shower, DAY.shower + 14, day) * (1 - smooth(DAY.showerEnds - 12, DAY.showerEnds, day));
  out.bow = smooth(DAY.showerEnds - 10, DAY.showerEnds + 8, day) * (1 - smooth(DAY.bowEnds - 24, DAY.bowEnds, day));
  out.mist = smooth(212, 246, day) * (1 - smooth(276, 306, day));
  return out;
}
