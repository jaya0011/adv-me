/**
 * The score for the world, synthesised live: no audio files, nothing to download or license.
 * A pad that changes harmony with each chapter, wind that follows scroll speed, the odd
 * star-chime, and a quiet chiptune once you reach the arcade. Every function here is safe
 * to call before it has started or after it has stopped; it simply does nothing.
 */

const hz = (midi: number) => 440 * 2 ** ((midi - 69) / 12);

/** Four voices per chapter, as MIDI notes. Each chord leads smoothly into the next. */
const CHORDS: Record<string, [number, number, number, number]> = {
  top: [45, 52, 59, 60], // A minor, open
  about: [41, 48, 57, 64], // F major 7: the idea arrives
  skills: [38, 45, 53, 60], // D minor 7: going down
  work: [40, 47, 55, 62], // E minor 7: moving
  services: [48, 55, 64, 71], // C major 7: daylight
  process: [45, 52, 60, 67], // A minor 7: back on the loop
  arcade: [45, 52, 57, 64],
  contact: [43, 50, 59, 69], // G add 9: sunrise
};

/** How open the pad sounds in each chapter. */
const BRIGHTNESS: Record<string, number> = { top: 520, about: 760, skills: 420, work: 640, services: 1500, process: 620, arcade: 300, contact: 1050 };

const ARP = [69, 72, 76, 81, 76, 72, 69, 64, 67, 72, 76, 79, 76, 72, 67, 64];

type Scape = {
  ctx: AudioContext;
  master: GainNode;
  voices: OscillatorNode[][];
  pad: BiquadFilterNode;
  wash: GainNode;
  air: BiquadFilterNode;
  airGain: GainNode;
  arp: GainNode;
  noise: AudioBuffer;
};

let scape: Scape | null = null;
let chapter = "top";
let ducked = false;
let timers: number[] = [];
const LEVEL = 0.6;

function noiseBuffer(ctx: AudioContext, seconds: number) {
  const buffer = ctx.createBuffer(1, ctx.sampleRate * seconds, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  return buffer;
}

/** A long hall, generated rather than sampled. */
function hall(ctx: AudioContext) {
  const seconds = 3.6;
  const buffer = ctx.createBuffer(2, ctx.sampleRate * seconds, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const data = buffer.getChannelData(ch);
    for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length) ** 3;
  }
  const verb = ctx.createConvolver();
  verb.buffer = buffer;
  return verb;
}

function build(): Scape {
  const ctx = new AudioContext();
  const limiter = ctx.createDynamicsCompressor();
  limiter.threshold.value = -14;
  limiter.ratio.value = 6;
  limiter.connect(ctx.destination);

  const master = ctx.createGain();
  master.gain.value = 0;
  master.connect(limiter);

  const verb = hall(ctx);
  const wet = ctx.createGain();
  wet.gain.value = 0.55;
  verb.connect(wet).connect(master);

  /* pad: each voice is two slightly detuned oscillators, breathing through one filter */
  const pad = ctx.createBiquadFilter();
  pad.type = "lowpass";
  pad.frequency.value = BRIGHTNESS[chapter];
  pad.Q.value = 0.6;
  const wash = ctx.createGain();
  wash.gain.value = 0.11;
  pad.connect(wash);
  wash.connect(master);
  wash.connect(verb);

  const breath = ctx.createOscillator();
  const depth = ctx.createGain();
  breath.frequency.value = 0.07;
  depth.gain.value = 130;
  breath.connect(depth).connect(pad.frequency);
  breath.start();

  const voices = CHORDS[chapter].map((note, i) => {
    const pair = [-4, 5].map((cents, n) => {
      const osc = ctx.createOscillator();
      osc.type = n ? "sine" : "triangle";
      osc.frequency.value = hz(note);
      osc.detune.value = cents;
      const g = ctx.createGain();
      g.gain.value = (i === 0 ? 0.32 : 0.2) * (n ? 1 : 0.6);
      osc.connect(g).connect(pad);
      osc.start();
      return osc;
    });
    return pair;
  });

  /* air: a constant soft wind, which rises with scroll speed */
  const noise = noiseBuffer(ctx, 4);
  const source = ctx.createBufferSource();
  source.buffer = noise;
  source.loop = true;
  const air = ctx.createBiquadFilter();
  air.type = "bandpass";
  air.frequency.value = 420;
  air.Q.value = 0.7;
  const airGain = ctx.createGain();
  airGain.gain.value = 0.012;
  source.connect(air).connect(airGain);
  airGain.connect(master);
  airGain.connect(verb);
  source.start();

  const arp = ctx.createGain();
  arp.gain.value = 0;
  const arpTone = ctx.createBiquadFilter();
  arpTone.type = "lowpass";
  arpTone.frequency.value = 1500;
  arp.connect(arpTone);
  arpTone.connect(master);
  arpTone.connect(verb);

  const built: Scape = { ctx, master, voices, pad, wash, air, airGain, arp, noise };

  /* a star, now and then */
  const star = () => {
    if (scape !== built) return;
    if (ctx.state === "running") {
      const notes = CHORDS[chapter];
      bell(built, hz(notes[1 + Math.floor(Math.random() * 3)] + (Math.random() < 0.5 ? 24 : 36)), 0.024 + Math.random() * 0.016);
    }
    timers.push(window.setTimeout(star, 2600 + Math.random() * 4400));
  };
  timers.push(window.setTimeout(star, 2200));

  /* the arcade's little tune: runs always, only audible in that chapter */
  let step = 0;
  timers.push(
    window.setInterval(() => {
      if (scape !== built || ctx.state !== "running" || chapter !== "arcade") return;
      const t = ctx.currentTime + 0.02;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "square";
      osc.frequency.value = hz(ARP[step++ % ARP.length]);
      g.gain.setValueAtTime(0.5, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.11);
      osc.connect(g).connect(arp);
      osc.start(t);
      osc.stop(t + 0.12);
    }, 125),
  );

  return built;
}

function bell(s: Scape, freq: number, level: number) {
  const { ctx, master } = s;
  const t = ctx.currentTime + 0.01;
  [1, 2.76].forEach((ratio, i) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.frequency.value = freq * ratio;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(level * (i ? 0.25 : 1), t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + (i ? 0.9 : 2.6));
    osc.connect(g);
    g.connect(master);
    g.connect(s.wash);
    osc.start(t);
    osc.stop(t + 2.7);
  });
}

function whoosh(s: Scape) {
  const { ctx } = s;
  const t = ctx.currentTime + 0.01;
  const src = ctx.createBufferSource();
  src.buffer = s.noise;
  const f = ctx.createBiquadFilter();
  f.type = "bandpass";
  f.Q.value = 1.1;
  f.frequency.setValueAtTime(240, t);
  f.frequency.exponentialRampToValueAtTime(2200, t + 0.7);
  f.frequency.exponentialRampToValueAtTime(320, t + 1.6);
  const g = ctx.createGain();
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(0.05, t + 0.6);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 1.7);
  src.connect(f).connect(g);
  g.connect(s.master);
  g.connect(s.wash);
  src.start(t, Math.random() * 2);
  src.stop(t + 1.8);
}

const applyLevel = (s: Scape) => s.master.gain.setTargetAtTime(ducked ? LEVEL * 0.3 : LEVEL, s.ctx.currentTime, 0.6);

export function startScape() {
  try {
    scape ??= build();
    void scape.ctx.resume();
    applyLevel(scape);
  } catch {
    scape = null; // sound is a nice-to-have; the page carries on without it
  }
}

export function stopScape() {
  const s = scape;
  if (!s) return;
  scape = null;
  timers.forEach((t) => {
    window.clearTimeout(t);
    window.clearInterval(t);
  });
  timers = [];
  s.master.gain.setTargetAtTime(0, s.ctx.currentTime, 0.2);
  window.setTimeout(() => void s.ctx.close(), 900);
}

/** Browsers only allow audio after a gesture; this retries on one. */
export function resumeScape() {
  if (scape?.ctx.state === "suspended") void scape.ctx.resume();
}

export function pauseScape(hidden: boolean) {
  if (!scape) return;
  void (hidden ? scape.ctx.suspend() : scape.ctx.resume());
}

export function setChapter(next: string) {
  if (next === chapter || !CHORDS[next]) return;
  chapter = next;
  const s = scape;
  if (!s) return;
  const t = s.ctx.currentTime;
  CHORDS[next].forEach((note, i) => s.voices[i].forEach((osc) => osc.frequency.setTargetAtTime(hz(note), t, 1.1)));
  s.pad.frequency.setTargetAtTime(BRIGHTNESS[next], t, 1.4);
  s.arp.gain.setTargetAtTime(next === "arcade" ? 0.05 : 0, t, 0.3);
  whoosh(s);
}

/** 0 at rest, 1 at full fling. */
export function setSpeed(v: number) {
  const s = scape;
  if (!s) return;
  const t = s.ctx.currentTime;
  s.air.frequency.setTargetAtTime(420 + v * 2000, t, 0.12);
  s.airGain.gain.setTargetAtTime(0.012 + v * 0.1, t, 0.12);
}

/** Pull the music back while a game is open, so its sound effects read clearly. */
export function setDuck(on: boolean) {
  ducked = on;
  if (scape) applyLevel(scape);
}

/** One note from the current chord, for skill layers, process steps and projects. */
export function chime(index: number) {
  const s = scape;
  if (!s || s.ctx.state !== "running") return;
  const notes = CHORDS[chapter];
  bell(s, hz(notes[index % 4] + 24 + (index % 3) * 12), 0.05);
}
