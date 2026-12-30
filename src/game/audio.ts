// Every sound is made here from oscillators and noise: the water, the evening
// air, crickets after dark, a slow waltz that gains a voice as the lanterns are
// lit, and a sound for each thing that happens, heard from where it happens.
// All of it goes to the kit's output.
import type { Kit } from '../platform/kit/types';

export type SoundName = 'bell' | 'answer' | 'board' | 'land' | 'kindle' | 'crate' | 'cast' | 'bump' | 'rise' | 'last' | 'gull' | 'net' | 'catch' | 'plant' | 'open' | 'aim' | 'call' | 'tap' | 'hold' | 'release' | 'pour';

export interface SoundState {
  /** Share of lanterns lit. */
  warmth: number;
  /** Of the ferry, and how hard the oar works, 0 to 1. */
  speed: number; effort: number;
  night: number; rain: number;
  /** 0 to 1: how close the nearest lit jetty is, whose lanterns chime in the wind, and from which side. */
  chimes: number; chimesPan: number;
  /** 0 to 1: how loud someone's steps on the planks are, and from which side. */
  steps: number; stepsPan: number;
  /** The fireworks are going up. */
  show: boolean;
}

export interface Sound {
  update(dt: number, state: SoundState): void;
  /** pan is where it comes from, -1 on the left to 1 on the right. */
  play(name: SoundName, pan?: number): void;
  burst(size: number, pan: number): void;
  /** Starts the tune from its beginning, for a new day. */
  begin(): void;
}

const ROOT = 174.61; // F
const step = (n: number): number => ROOT * Math.pow(2, n / 12);
const SCALE = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21];

// The tune: a waltz of sixteen bars in F, two bars to a chord, round and round.
const BEAT = 0.78;
const BARS = 16;
/** Bass note, then the notes held over it. */
const CHORDS: number[][] = [
  [-24, -12, -5, 2, 4], [-15, -8, 0, 4], [-19, -7, 0, 5, 9], [-17, -5, 0, 2],
  [-24, -12, -5, 4, 7], [-20, -8, -5, 0, 4], [-19, -7, 2, 5, 9], [-17, -5, 2, 5],
];
/** Beat, note, length in beats. The second half answers the first, an octave's reach higher. */
const TUNE: Array<[number, number, number]> = [
  [0, 7, 2], [2, 9, 1], [3, 12, 3], [6, 9, 2], [8, 7, 1], [9, 4, 3],
  [12, 5, 2], [14, 7, 1], [15, 9, 2], [17, 4, 1], [18, 2, 4],
  [24, 7, 2], [26, 12, 1], [27, 14, 2], [29, 12, 1], [30, 16, 3], [33, 12, 2], [35, 9, 1],
  [36, 14, 2], [38, 12, 1], [39, 9, 2], [41, 7, 1], [42, 4, 1.5], [43.5, 2, 0.5], [44, 4, 1], [45, 2, 3],
];

export function createSound(kit: Kit): Sound {
  const { ctx } = kit.audio;
  // A bell and a firework at once must not clip: everything passes one gentle limiter.
  const out = ctx.createDynamicsCompressor();
  out.threshold.value = -14;
  out.knee.value = 12;
  out.ratio.value = 5;
  out.attack.value = 0.004;
  out.release.value = 0.3;
  out.connect(kit.audio.out);
  const dry = ctx.createGain();
  dry.gain.value = 1.75;
  dry.connect(out);
  const room = ctx.createBuffer(2, Math.floor(ctx.sampleRate * 3), ctx.sampleRate);
  for (let ch = 0; ch < 2; ch += 1) {
    const data = room.getChannelData(ch);
    for (let i = 0; i < data.length; i += 1) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / data.length, 3);
  }
  const echo = ctx.createConvolver();
  echo.buffer = room;
  const wet = ctx.createGain();
  wet.gain.value = 0.62;
  echo.connect(wet).connect(out);

  const hiss = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate);
  const hissData = hiss.getChannelData(0);
  for (let i = 0; i < hissData.length; i += 1) hissData[i] = Math.random() * 2 - 1;
  const bed = (type: BiquadFilterType, frequency: number, q: number, level: number): { filter: BiquadFilterNode; gain: GainNode } => {
    const source = ctx.createBufferSource();
    source.buffer = hiss;
    source.loop = true;
    source.start(0, Math.random() * 2);
    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.value = frequency;
    filter.Q.value = q;
    const gain = ctx.createGain();
    gain.gain.value = level;
    source.connect(filter).connect(gain).connect(dry);
    return { filter, gain };
  };
  const deep = bed('lowpass', 190, 0.4, 0.16);
  const lap = bed('bandpass', 620, 0.6, 0.03);
  const wash = bed('bandpass', 950, 0.5, 0);
  const air = bed('bandpass', 2600, 0.4, 0.006);
  const rainfall = bed('highpass', 2300, 0.3, 0);
  const rainLow = bed('bandpass', 1100, 0.5, 0);

  /** Everything played goes out through here: to its side, and some of it into the room. */
  const place = (from: AudioNode, reverb: number, pan: number): void => {
    let last = from;
    if (Math.abs(pan) > 0.02) { const side = ctx.createStereoPanner(); side.pan.value = Math.max(-1, Math.min(1, pan)); from.connect(side); last = side; }
    last.connect(dry);
    if (reverb > 0) { const send = ctx.createGain(); send.gain.value = reverb; last.connect(send).connect(echo); }
  };
  const voice = (type: OscillatorType, frequency: number, level: number, attack: number, length: number, delay = 0, reverb = 0.5, detune = 0, pan = 0): OscillatorNode => {
    const t = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.value = frequency;
    osc.detune.value = detune;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(level, t + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + attack + length);
    osc.connect(gain);
    place(gain, reverb, pan);
    osc.start(t);
    osc.stop(t + attack + length + 0.05);
    return osc;
  };
  const puff = (type: BiquadFilterType, frequency: number, q: number, level: number, attack: number, length: number, delay = 0, to = frequency, reverb = 0.4, pan = 0): void => {
    const t = ctx.currentTime + delay;
    const source = ctx.createBufferSource();
    source.buffer = hiss;
    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.Q.value = q;
    filter.frequency.setValueAtTime(frequency, t);
    filter.frequency.exponentialRampToValueAtTime(Math.max(20, to), t + attack + length);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(level, t + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + attack + length);
    source.connect(filter).connect(gain);
    place(gain, reverb, pan);
    source.start(t, Math.random() * 2);
    source.stop(t + attack + length + 0.05);
  };
  /** A plucked note, soft and wooden. */
  const pluck = (n: number, level: number, delay = 0, pan = 0, ring = 1.5): void => {
    voice('triangle', step(n), level, 0.006, ring, delay, 0.8, 0, pan);
    voice('sine', step(n) * 3.01, level * 0.22, 0.004, 0.28, delay, 0.4, 0, pan);
  };
  /** A small glass note, for the music box and the chimes. */
  const glass = (n: number, level: number, delay = 0, pan = 0): void => {
    voice('sine', step(n), level, 0.004, 2.1, delay, 1, 0, pan);
    voice('sine', step(n) * 2.76, level * 0.25, 0.003, 0.5, delay, 0.7, 0, pan);
  };
  const strike = (base: number, level: number, delay: number, pan = 0): void => {
    const parts: Array<[number, number, number]> = [[0.5, 0.5, 5.2], [1, 1, 4.2], [1.19, 0.5, 3.1], [1.5, 0.35, 2.4], [2, 0.5, 2.2], [2.74, 0.26, 1.2], [3.76, 0.14, 0.7]];
    for (const [ratio, share, length] of parts) voice('sine', base * ratio, level * share, 0.003, length, delay, 0.9, (Math.random() - 0.5) * 6, pan);
    puff('highpass', 3200, 0.5, level * 0.25, 0.002, 0.05, delay, 3200, 0.4, pan);
  };

  let clock = 0;
  let beat = 0;
  let round = 0;
  /** When the next beat falls, on the sound's own clock. 0 is not started. */
  let beatAt = 0;
  let nextChime = 1;
  let nextOwl = 9;
  let nextStep = 0;
  let nextGull = 5;
  let nextCricket = 2;
  let nextCreak = 2;
  let stroke = 0;
  let rung = 0;

  /** One beat of the waltz. What plays depends on how much of the harbour is lit. */
  const playBeat = (delay: number, s: SoundState): void => {
    const chord = CHORDS[Math.floor(beat / 6) % CHORDS.length];
    const wet = 1 - s.rain * 0.35;
    const warm = s.warmth;
    if (beat % 6 === 0) {
      chord.slice(1).forEach((n, i, all) => {
        const side = all.length > 1 ? (i / (all.length - 1) - 0.5) * 0.9 : 0;
        voice('sine', step(n), (0.024 + warm * 0.013) * wet, 1.5, 4.6, delay + i * 0.07, 0.6, -4, side);
        voice('triangle', step(n), (0.0095 + warm * 0.007) * wet, 1.9, 4.0, delay + i * 0.07, 0.7, 5, -side);
      });
    }
    // The bass joins when the first few lanterns are lit, and walks on the third bar's beat once half are.
    if (warm > 0.12 && beat % 3 === 0) {
      const again = beat % 6 === 3;
      if (!again || warm > 0.5 || s.show) voice('sine', step(chord[0] + (again ? 7 : 0)), (again ? 0.045 : 0.07) * wet, 0.03, 1.9, delay, 0.25);
    }
    // Broken chords on the lighter beats, side to side.
    if ((warm > 0.36 || s.show) && beat % 3 !== 0) {
      const n = chord[1 + ((beat * 2 + round) % (chord.length - 1))];
      pluck(n + 12, 0.017 + warm * 0.012, delay + Math.random() * 0.02, beat % 2 ? 0.4 : -0.4, 1.1);
      if (warm > 0.6) pluck(n + 12, 0.012, delay + BEAT / 2, beat % 2 ? -0.25 : 0.25, 0.8);
    }
    // The tune itself: only its first half to begin with, and the whole of it from dusk.
    const half = beat < 24;
    const sung = s.rain < 0.5 && (half ? round % 2 === 0 || warm > 0.25 : warm > 0.25 || round % 2 === 1);
    if (sung) for (const [at, n, length] of TUNE) {
      if (at < beat || at >= beat + 1) continue;
      const late = delay + (at - beat) * BEAT + Math.random() * 0.018;
      pluck(n, 0.052 + warm * 0.018, late, 0.12, 0.8 + length * 0.55);
      if (s.night > 0.4) glass(n + 24, 0.009 + s.night * 0.006, late + 0.02, -0.3);
      if (warm > 0.7) voice('sine', step(n - 12), 0.022, 0.12, length * BEAT + 0.4, late, 0.8, 3, -0.15);
    }
    beat += 1;
    if (beat >= BARS * 3) { beat = 0; round += 1; }
  };

  return {
    begin() { beat = 0; round = 0; beatAt = 0; rung = 0; },
    update(dt, state) {
      if (ctx.state !== 'running') return;
      clock += dt;
      const now = ctx.currentTime;
      const wave = 0.5 + 0.5 * Math.sin(clock * 0.62) * Math.sin(clock * 0.27 + 1);
      lap.gain.gain.setTargetAtTime(0.018 + wave * 0.034, now, 0.3);
      deep.gain.gain.setTargetAtTime(0.12 + wave * 0.05 + state.speed * 0.06, now, 0.4);
      wash.gain.gain.setTargetAtTime(state.speed * 0.052, now, 0.35);
      wash.filter.frequency.setTargetAtTime(620 + state.speed * 700, now, 0.4);
      rainfall.gain.gain.setTargetAtTime(state.rain * 0.026, now, 0.6);
      rainLow.gain.gain.setTargetAtTime(state.rain * 0.034, now, 0.6);
      if (state.rain > 0.2 && Math.random() < dt * 9 * state.rain) voice('sine', 900 + Math.random() * 1500, 0.008, 0.002, 0.05, 0, 0.5, 0, Math.random() * 1.6 - 0.8);
      air.gain.gain.setTargetAtTime(0.007 * (1 - state.night * 0.6), now, 1);

      // The oar: a soft push of water at each stroke, and the creak of its lock.
      const before = stroke;
      stroke += (dt * 2.6) / Math.PI;
      if (state.effort > 0.25 && Math.floor(stroke) !== Math.floor(before)) {
        puff('bandpass', 480 + Math.random() * 160, 0.8, 0.062 * state.effort, 0.12, 0.42, 0, 260, 0.2, Math.floor(stroke) % 2 ? 0.25 : -0.25);
        if (nextCreak <= 0) { nextCreak = 2.2 + Math.random() * 3; voice('sawtooth', 150 + Math.random() * 40, 0.007, 0.05, 0.16, 0.05, 0.3).frequency.linearRampToValueAtTime(230, now + 0.25); }
      }
      nextCreak -= dt;

      // Beats are set down a little ahead, on the sound's own clock, so a slow frame does not shake the time.
      if (beatAt === 0 || beatAt < now - 0.6) beatAt = now + 0.35;
      while (beatAt < now + 0.22) { playBeat(Math.max(0, beatAt - now), state); beatAt += BEAT * (state.show ? 0.94 : 1); }

      // The lanterns of a lit jetty knock together in the wind.
      nextChime -= dt;
      if (nextChime <= 0) {
        nextChime = 0.5 + Math.random() * 2.6;
        if (state.chimes > 0.05) for (let i = 0; i < 1 + Math.floor(Math.random() * 3); i += 1) glass(SCALE[4 + Math.floor(Math.random() * 6)] + 24, 0.011 * state.chimes * (0.5 + Math.random() * 0.5), i * (0.09 + Math.random() * 0.12), state.chimesPan);
      }
      // Steps on the planks of a jetty.
      nextStep -= dt;
      if (nextStep <= 0 && state.steps > 0.05) {
        nextStep = 0.39;
        puff('lowpass', 300 + Math.random() * 90, 1.6, 0.11 * state.steps, 0.004, 0.07, 0, 130, 0.25, state.stepsPan);
      }
      // An owl up in the hills, once it is dark.
      nextOwl -= dt;
      if (nextOwl <= 0) {
        nextOwl = 17 + Math.random() * 16;
        const side = Math.random() < 0.5 ? -0.7 : 0.7;
        if (state.night > 0.55 && !state.show) [[0, 0.22], [0.42, 0.14], [0.62, 0.55]].forEach(([at, length]) => {
          const hoot = voice('sine', 372, 0.014, 0.06, length, at, 1, 0, side);
          hoot.frequency.setValueAtTime(385, now + at);
          hoot.frequency.linearRampToValueAtTime(348, now + at + length);
        });
      }
      nextGull -= dt;
      if (nextGull <= 0) {
        nextGull = 7 + Math.random() * 11;
        const side = Math.random() * 1.6 - 0.8;
        if (state.night < 0.35 && state.rain < 0.3) for (let i = 0; i < 2 + Math.floor(Math.random() * 2); i += 1) {
          const cry = voice('sawtooth', 1150, 0.008, 0.04, 0.26, i * 0.34, 0.9, 0, side);
          cry.frequency.setValueAtTime(980, now + i * 0.34);
          cry.frequency.linearRampToValueAtTime(1420, now + i * 0.34 + 0.09);
          cry.frequency.linearRampToValueAtTime(860, now + i * 0.34 + 0.3);
        }
      }
      nextCricket -= dt;
      if (nextCricket <= 0) {
        nextCricket = 0.7 + Math.random() * 1.3;
        const side = Math.random() * 1.8 - 0.9;
        if (state.night > 0.3) for (let i = 0; i < 4; i += 1) voice('sine', 4150 + side * 160 + Math.random() * 40, 0.0055 * state.night, 0.012, 0.035, i * 0.06, 0.4, 0, side);
      }
    },
    play(name, pan = 0) {
      if (name === 'bell') { strike(587.33, 0.1, 0); strike(587.33, 0.055, 0.42); }
      else if (name === 'answer') { strike(293.66, 0.095, 0.7, pan); strike(293.66, 0.08, 2.0, pan); }
      else if (name === 'board') { pluck(4, 0.09, 0, pan); pluck(9, 0.08, 0.13, pan); puff('lowpass', 210, 0.8, 0.24, 0.01, 0.12, 0, 90, 0.3, pan); }
      else if (name === 'land') { pluck(7, 0.09, 0, pan); pluck(12, 0.09, 0.14, pan); pluck(16, 0.08, 0.28, pan); }
      else if (name === 'kindle') { const n = SCALE[rung % SCALE.length]; rung += 1; pluck(12 + n, 0.08, 0, pan); pluck(19 + (n % 12), 0.05, 0.16, pan); puff('bandpass', 1400, 0.7, 0.07, 0.06, 0.5, 0, 500, 0.4, pan); }
      else if (name === 'crate') { puff('lowpass', 260, 1, 0.34, 0.005, 0.16, 0, 90); puff('lowpass', 320, 1, 0.16, 0.005, 0.1, 0.13, 120); pluck(9, 0.06, 0.1); }
      else if (name === 'cast') { puff('bandpass', 400, 0.7, 0.1, 0.15, 0.6, 0, 240); }
      else if (name === 'bump') { puff('lowpass', 170, 1.2, 0.26, 0.005, 0.2, 0, 70, 0.3); }
      else if (name === 'rise') { puff('bandpass', 700, 3, 0.028, 0.5, 0.9, 0, 2300, 0.8, pan); }
      else if (name === 'gull') { nextGull = 0; }
      else if (name === 'net') { puff('bandpass', 900, 0.6, 0.11, 0.05, 0.3, 0.12, 380, 0.3); puff('highpass', 2400, 0.4, 0.03, 0.02, 0.22, 0.2, 1800, 0.3); }
      else if (name === 'catch') { pluck(16, 0.07); pluck(21, 0.06, 0.09); puff('lowpass', 420, 1, 0.12, 0.004, 0.08, 0, 160); }
      else if (name === 'plant') { puff('lowpass', 500, 0.9, 0.16, 0.01, 0.2, 0, 160); [0, 7, 14].forEach((n, i) => pluck(n + 4, 0.07, 0.08 + i * 0.12)); }
      else if (name === 'open') { [4, 9, 16, 21].forEach((n, i) => { voice('sine', step(n), 0.035, 0.5, 2.6, i * 0.16, 0.9, 0, pan); glass(n + 12, 0.012, 0.3 + i * 0.16, pan); }); }
      else if (name === 'aim') { [7, 12, 16, 19].forEach((n, i) => pluck(n, 0.085, i * 0.11)); strike(698.46, 0.03, 0.44); }
      else if (name === 'call') { [12, 16].forEach((n, i) => voice('triangle', step(n), 0.034, 0.05, 0.4, 0.9 + i * 0.28, 0.9, 0, pan)); }
      else if (name === 'tap') { pluck(-5, 0.05); }
      else if (name === 'hold') { puff('bandpass', 520, 0.7, 0.12, 0.08, 0.7, 0, 220, 0.3); }
      else if (name === 'release') { const n = SCALE[Math.floor(Math.random() * 5)]; pluck(n + 12, 0.04, 0, pan); puff('bandpass', 900, 0.8, 0.026, 0.2, 0.7, 0, 1500, 0.8, pan); }
      else if (name === 'pour') { for (let i = 0; i < 9; i += 1) voice('sine', 620 + i * 46 + Math.random() * 90, 0.012, 0.01, 0.07, i * 0.075 + Math.random() * 0.03, 0.4); pluck(9, 0.06, 0.7); pluck(12, 0.06, 0.86); }
      else if (name === 'last') { [0, 4, 7, 12, 16, 19, 24].forEach((n, i) => pluck(n, 0.1, i * 0.19)); strike(349.23, 0.09, 1.5); }
    },
    burst(size, pan) {
      // Sound is slower than light, and the barge is a way off.
      puff('lowpass', 240, 0.9, 0.52 * size, 0.004, 1.1, 0.3, 45, 0.9, pan * 0.6);
      for (let i = 0; i < 9; i += 1) puff('highpass', 2600, 0.6, 0.016 * size, 0.002, 0.04, 0.7 + Math.random() * 1.3, 2600, 0.7, pan + Math.random() * 0.5 - 0.25);
    },
  };
}
