// Every sound is made here from oscillators and noise: the water, the evening
// air, crickets after dark, slow music that warms as lanterns are lit, and a
// sound for each thing that happens. All of it goes to the kit's output.
import type { Kit } from '../platform/kit/types';

export type SoundName = 'bell' | 'answer' | 'board' | 'land' | 'kindle' | 'crate' | 'cast' | 'bump' | 'rise' | 'last' | 'gull' | 'net' | 'catch' | 'plant' | 'open' | 'aim' | 'call' | 'tap' | 'hold' | 'release';

export interface Sound {
  /** warmth: share of lanterns lit. speed: of the ferry, 0 to 1. effort: how hard the oar works, 0 to 1. */
  update(dt: number, state: { warmth: number; speed: number; effort: number; night: number; rain: number }): void;
  play(name: SoundName): void;
  burst(size: number): void;
}

const ROOT = 174.61; // F
const step = (n: number): number => ROOT * Math.pow(2, n / 12);
// Four slow chords, and the notes that may be plucked over them.
const CHORDS: number[][] = [[-12, -5, 4, 7], [-15, -8, 0, 4], [-19, -7, 0, 5], [-17, -5, 2, 7]];
const SCALE = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21];

export function createSound(kit: Kit): Sound {
  const { ctx, out } = kit.audio;
  const dry = ctx.createGain();
  dry.gain.value = 0.9;
  dry.connect(out);
  const room = ctx.createBuffer(2, Math.floor(ctx.sampleRate * 3), ctx.sampleRate);
  for (let ch = 0; ch < 2; ch += 1) {
    const data = room.getChannelData(ch);
    for (let i = 0; i < data.length; i += 1) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / data.length, 3);
  }
  const echo = ctx.createConvolver();
  echo.buffer = room;
  const wet = ctx.createGain();
  wet.gain.value = 0.34;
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

  const voice = (type: OscillatorType, frequency: number, level: number, attack: number, length: number, delay = 0, reverb = 0.5, detune = 0): OscillatorNode => {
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
    gain.connect(dry);
    if (reverb > 0) { const send = ctx.createGain(); send.gain.value = reverb; gain.connect(send).connect(echo); }
    osc.start(t);
    osc.stop(t + attack + length + 0.05);
    return osc;
  };
  const puff = (type: BiquadFilterType, frequency: number, q: number, level: number, attack: number, length: number, delay = 0, to = frequency, reverb = 0.4): void => {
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
    gain.connect(dry);
    const send = ctx.createGain();
    send.gain.value = reverb;
    gain.connect(send).connect(echo);
    source.start(t, Math.random() * 2);
    source.stop(t + attack + length + 0.05);
  };
  /** A plucked note, soft and wooden. */
  const pluck = (n: number, level: number, delay = 0): void => {
    voice('triangle', step(n), level, 0.006, 1.5, delay, 0.8);
    voice('sine', step(n) * 3.01, level * 0.22, 0.004, 0.28, delay, 0.4);
  };
  const strike = (base: number, level: number, delay: number): void => {
    const parts: Array<[number, number, number]> = [[0.5, 0.5, 5.2], [1, 1, 4.2], [1.19, 0.5, 3.1], [1.5, 0.35, 2.4], [2, 0.5, 2.2], [2.74, 0.26, 1.2], [3.76, 0.14, 0.7]];
    for (const [ratio, share, length] of parts) voice('sine', base * ratio, level * share, 0.003, length, delay, 0.9, (Math.random() - 0.5) * 6);
    puff('highpass', 3200, 0.5, level * 0.25, 0.002, 0.05, delay);
  };

  let clock = 0;
  let chord = 0;
  let nextChord = 1;
  let nextPluck = 3;
  let nextGull = 5;
  let nextCricket = 2;
  let nextCreak = 2;
  let stroke = 0;
  let rung = 0;

  return {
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
      if (state.rain > 0.2 && Math.random() < dt * 9 * state.rain) voice('sine', 900 + Math.random() * 1500, 0.006, 0.002, 0.05, 0, 0.5);
      air.gain.gain.setTargetAtTime(0.007 * (1 - state.night * 0.6), now, 1);

      // The oar: a soft push of water at each stroke, and the creak of its lock.
      const before = stroke;
      stroke += (dt * 2.6) / Math.PI;
      if (state.effort > 0.25 && Math.floor(stroke) !== Math.floor(before)) {
        puff('bandpass', 480 + Math.random() * 160, 0.8, 0.05 * state.effort, 0.12, 0.42, 0, 260, 0.2);
        if (nextCreak <= 0) { nextCreak = 2.2 + Math.random() * 3; voice('sawtooth', 150 + Math.random() * 40, 0.007, 0.05, 0.16, 0.05, 0.3).frequency.linearRampToValueAtTime(230, now + 0.25); }
      }
      nextCreak -= dt;

      nextChord -= dt;
      if (nextChord <= 0) {
        nextChord = 7.4;
        chord = (chord + 1) % CHORDS.length;
        const level = 0.021 + state.warmth * 0.017;
        CHORDS[chord].forEach((n, i) => {
          voice('sine', step(n), level * 1.25, 2.4, 6.6, i * 0.12, 0.6, -4);
          voice('triangle', step(n), level * 0.5, 2.8, 6, i * 0.12, 0.7, 5);
        });
      }
      nextPluck -= dt;
      if (nextPluck <= 0) {
        nextPluck = (0.62 + Math.floor(Math.random() * 4) * 0.62) * (2 - state.warmth);
        const n = SCALE[Math.floor(Math.random() * (5 + state.warmth * 5))];
        pluck(n, 0.034 + Math.random() * 0.018);
        if (Math.random() < 0.3) pluck(n + (Math.random() < 0.5 ? 7 : 12), 0.02, 0.31);
      }
      nextGull -= dt;
      if (nextGull <= 0) {
        nextGull = 7 + Math.random() * 11;
        if (state.night < 0.35 && state.rain < 0.3) for (let i = 0; i < 2 + Math.floor(Math.random() * 2); i += 1) {
          const cry = voice('sawtooth', 1150, 0.007, 0.04, 0.26, i * 0.34, 0.9);
          cry.frequency.setValueAtTime(980, now + i * 0.34);
          cry.frequency.linearRampToValueAtTime(1420, now + i * 0.34 + 0.09);
          cry.frequency.linearRampToValueAtTime(860, now + i * 0.34 + 0.3);
        }
      }
      nextCricket -= dt;
      if (nextCricket <= 0) {
        nextCricket = 0.7 + Math.random() * 1.3;
        if (state.night > 0.3) for (let i = 0; i < 4; i += 1) voice('sine', 4150 + Math.random() * 90, 0.0045 * state.night, 0.012, 0.035, i * 0.06, 0.4);
      }
    },
    play(name) {
      if (name === 'bell') { strike(587.33, 0.15, 0); strike(587.33, 0.08, 0.42); }
      else if (name === 'answer') { strike(293.66, 0.14, 0.7); strike(293.66, 0.12, 2.0); }
      else if (name === 'board') { pluck(4, 0.09); pluck(9, 0.08, 0.13); puff('lowpass', 210, 0.8, 0.22, 0.01, 0.12, 0, 90); }
      else if (name === 'land') { pluck(7, 0.09); pluck(12, 0.09, 0.14); pluck(16, 0.08, 0.28); }
      else if (name === 'kindle') { const n = SCALE[rung % SCALE.length]; rung += 1; pluck(12 + n, 0.08); pluck(19 + (n % 12), 0.05, 0.16); puff('bandpass', 1400, 0.7, 0.06, 0.06, 0.5, 0, 500); }
      else if (name === 'crate') { puff('lowpass', 260, 1, 0.34, 0.005, 0.16, 0, 90); puff('lowpass', 320, 1, 0.16, 0.005, 0.1, 0.13, 120); pluck(9, 0.06, 0.1); }
      else if (name === 'cast') { puff('bandpass', 400, 0.7, 0.1, 0.15, 0.6, 0, 240); }
      else if (name === 'bump') { puff('lowpass', 170, 1.2, 0.26, 0.005, 0.2, 0, 70, 0.3); }
      else if (name === 'rise') { puff('bandpass', 700, 3, 0.02, 0.5, 0.9, 0, 2300, 0.8); }
      else if (name === 'gull') { nextGull = 0; }
      else if (name === 'net') { puff('bandpass', 900, 0.6, 0.11, 0.05, 0.3, 0.12, 380, 0.3); puff('highpass', 2400, 0.4, 0.03, 0.02, 0.22, 0.2, 1800, 0.3); }
      else if (name === 'catch') { pluck(16, 0.07); pluck(21, 0.06, 0.09); puff('lowpass', 420, 1, 0.12, 0.004, 0.08, 0, 160); }
      else if (name === 'plant') { puff('lowpass', 500, 0.9, 0.16, 0.01, 0.2, 0, 160); [0, 7, 14].forEach((n, i) => pluck(n + 4, 0.07, 0.08 + i * 0.12)); }
      else if (name === 'open') { [4, 9, 16, 21].forEach((n, i) => voice('sine', step(n), 0.035, 0.5, 2.6, i * 0.16, 0.9)); }
      else if (name === 'aim') { [7, 12, 16, 19].forEach((n, i) => pluck(n, 0.085, i * 0.11)); strike(698.46, 0.03, 0.44); }
      else if (name === 'call') { [12, 16].forEach((n, i) => voice('triangle', step(n), 0.03, 0.05, 0.4, 0.9 + i * 0.28, 0.9)); }
      else if (name === 'tap') { pluck(-5, 0.05); }
      else if (name === 'hold') { puff('bandpass', 520, 0.7, 0.12, 0.08, 0.7, 0, 220, 0.3); }
      else if (name === 'release') { const n = SCALE[Math.floor(Math.random() * 5)]; pluck(n + 12, 0.04); puff('bandpass', 900, 0.8, 0.02, 0.2, 0.7, 0, 1500, 0.8); }
      else if (name === 'last') { [0, 4, 7, 12, 16, 19, 24].forEach((n, i) => pluck(n, 0.1, i * 0.19)); strike(349.23, 0.09, 1.5); }
    },
    burst(size) {
      // Sound is slower than light, and the barge is a way off.
      puff('lowpass', 240, 0.9, 0.34 * size, 0.004, 1.0, 0.3, 45, 0.9);
      for (let i = 0; i < 9; i += 1) puff('highpass', 2600, 0.6, 0.012 * size, 0.002, 0.04, 0.7 + Math.random() * 1.3, 2600, 0.7);
    },
  };
}
