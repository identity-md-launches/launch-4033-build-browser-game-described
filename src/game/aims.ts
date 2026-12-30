// The small aims of the day. All of them are optional: one that is not met is
// simply not ticked, and nothing else changes.
import type { PinKind } from './overlay';

export type AimId = 'carry' | 'oranges' | 'lilies' | 'keeper' | 'watch';

export interface Aim {
  readonly id: AimId;
  readonly label: string;
  /** What is said when it is met. */
  readonly done: string;
  readonly glyph: PinKind;
  readonly need: number;
  /** True when the count is in seconds. */
  readonly timed: boolean;
  have: number;
  /** Set once it can no longer be met today: a few words on how that went. */
  closed: string;
  /** Seconds since it last moved on, for the glow on the list. */
  since: number;
}

const aim = (id: AimId, label: string, done: string, glyph: PinKind, need: number, timed = false): Aim => ({ id, label, done, glyph, need, timed, have: 0, closed: '', since: 99 });

export class Aims {
  readonly list: Aim[] = [
    aim('carry', 'Carry five people', 'five people carried', 'wave', 5),
    aim('oranges', 'Oranges to the Teahouse', 'the oranges are delivered', 'crate', 1),
    aim('lilies', 'Plant four lily lights', 'four lily lights on the water', 'lily', 4),
    aim('keeper', 'Ring for the keeper', 'the keeper has answered', 'bell', 1),
    aim('watch', 'Watch the fireworks', 'you stopped for the fireworks', 'watch', 15, true),
  ];

  get met(): number { return this.list.filter((a) => a.have >= a.need).length; }

  reset(): void { for (const a of this.list) { a.have = 0; a.closed = ''; a.since = 99; } }

  update(dt: number): void { for (const a of this.list) a.since += dt; }

  /** The moment for this one has passed. Says so on the list, unless it was met. */
  close(id: AimId, how: string): void {
    const a = this.list.find((one) => one.id === id);
    if (a && a.have < a.need) a.closed = how;
  }

  /** Moves an aim on. Returns the aim when this step met it, or null. */
  reach(id: AimId, have: number): Aim | null {
    const a = this.list.find((one) => one.id === id);
    if (!a) return null;
    const now = Math.min(a.need, Math.floor(have));
    if (now <= a.have) return null;
    a.have = now;
    a.since = 0;
    return now >= a.need ? a : null;
  }
}
