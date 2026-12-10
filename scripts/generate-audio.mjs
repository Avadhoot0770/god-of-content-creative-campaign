/**
 * Programmatic, royalty-free, original audio generator for God of Content Reel.
 * Generates a 15-second (450 frames @ 30fps) stereo 44.1kHz 16-bit PCM WAV file:
 * - Warm minimal modern SaaS instrumental bed (soft electric-piano/pad chords + subtle pulse)
 * - Frame-accurate sound effects synchronized to the storyboard:
 *   - 0.00s: Subtle opening air swell
 *   - 3.00s (f90): Scene 2 transition whoosh
 *   - 3.27s, 3.73s, 4.20s (f98, f112, f126): Soft card movement ticks
 *   - 6.00s (f180): Transformation swoosh + warm harmonic chime
 *   - 7.13s, 7.60s, 8.07s (f214, f228, f242): Clean calendar row snaps
 *   - 10.00s (f300): Scene 4 transition + uplifting resolution chord
 *   - 12.10s (f363): Subtle CTA reveal shimmer
 *
 * Output: public/assets/audio-bed.wav
 */
import fs from 'fs';
import path from 'path';

const SAMPLE_RATE = 44100;
const DURATION_SEC = 15.0;
const TOTAL_SAMPLES = Math.floor(SAMPLE_RATE * DURATION_SEC);
const NUM_CHANNELS = 2;

const left = new Float32Array(TOTAL_SAMPLES);
const right = new Float32Array(TOTAL_SAMPLES);

// Deterministic PRNG for clean noise-based whooshes
let seed = 1337;
function rand() {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return (seed / 4294967296) * 2 - 1;
}

function addSample(idx, lVal, rVal) {
  if (idx >= 0 && idx < TOTAL_SAMPLES) {
    left[idx] += lVal;
    right[idx] += rVal;
  }
}

// 1. Minimal modern ambient SaaS chord progression (Fmaj7 -> Dm9 -> Bbmaj7 -> C6)
// Warm, understated, keeps focus on visual typography
const chords = [
  { start: 0.0, end: 3.0, freqs: [174.61, 220.0, 261.63, 329.63] }, // Fmaj7
  { start: 3.0, end: 6.0, freqs: [146.83, 220.0, 261.63, 329.63] }, // Dm9
  { start: 6.0, end: 10.0, freqs: [116.54, 174.61, 220.0, 293.66] }, // Bbmaj7
  { start: 10.0, end: 15.0, freqs: [130.81, 196.0, 220.0, 261.63] }, // C6
];

for (const chord of chords) {
  const startSample = Math.floor(chord.start * SAMPLE_RATE);
  const endSample = Math.min(TOTAL_SAMPLES, Math.floor(chord.end * SAMPLE_RATE));
  const len = endSample - startSample;

  for (let i = 0; i < len; i++) {
    const t = i / SAMPLE_RATE;
    const norm = i / len;
    // Smooth attack and release envelope
    const attack = Math.min(1, t / 0.35);
    const release = norm > 0.8 ? Math.max(0, (1 - norm) / 0.2) : 1;
    const env = attack * release;

    let lSum = 0;
    let rSum = 0;
    chord.freqs.forEach((f, idx) => {
      const detune = (idx % 2 === 0 ? 1 : -1) * 0.35;
      const s1 = Math.sin(2 * Math.PI * (f + detune) * t);
      const s2 = 0.25 * Math.sin(2 * Math.PI * (f * 2) * t) * Math.exp(-t * 0.6);
      const pan = 0.5 + (idx - 1.5) * 0.12;
      lSum += (s1 + s2) * (1 - pan);
      rSum += (s1 + s2) * pan;
    });

    const gain = 0.055 * env;
    addSample(startSample + i, lSum * gain, rSum * gain);
  }
}

// 2. Subtle rhythmic pulse (soft muted pluck every 0.5s starting at 3.0s)
for (let beatTime = 3.0; beatTime < 14.5; beatTime += 0.5) {
  const startIdx = Math.floor(beatTime * SAMPLE_RATE);
  const durSamples = Math.floor(0.18 * SAMPLE_RATE);
  const baseFreq = beatTime >= 6.0 && beatTime < 10.0 ? 220 : 196;
  for (let i = 0; i < durSamples; i++) {
    const t = i / SAMPLE_RATE;
    const env = Math.exp(-t * 28) * Math.min(1, t / 0.004);
    const val = Math.sin(2 * Math.PI * baseFreq * t) * env * 0.045;
    addSample(startIdx + i, val, val);
  }
}

// 3. Helper: Filtered whoosh transition
function addWhoosh(centerSec, durationSec, amp = 0.14) {
  const half = Math.floor((durationSec * SAMPLE_RATE) / 2);
  const centerIdx = Math.floor(centerSec * SAMPLE_RATE);
  let lp = 0;
  let lp2 = 0;
  for (let i = -half; i <= half; i++) {
    const norm = (i + half) / (2 * half);
    const env = Math.sin(Math.PI * norm) ** 2;
    const cutoff = 0.02 + 0.12 * Math.sin(Math.PI * norm);
    const n = rand();
    lp = lp + cutoff * (n - lp);
    lp2 = lp2 + cutoff * 0.7 * (lp - lp2);
    const val = lp2 * env * amp;
    addSample(centerIdx + i, val * 0.95, val * 1.05);
  }
}

// 4. Helper: Soft UI card / row snap
function addSoftSnap(timeSec, freq = 520, amp = 0.09) {
  const startIdx = Math.floor(timeSec * SAMPLE_RATE);
  const durSamples = Math.floor(0.12 * SAMPLE_RATE);
  for (let i = 0; i < durSamples; i++) {
    const t = i / SAMPLE_RATE;
    const env = Math.exp(-t * 42) * Math.min(1, t / 0.003);
    const sweepFreq = freq * (1 + 0.25 * Math.exp(-t * 60));
    const val = Math.sin(2 * Math.PI * sweepFreq * t) * env * amp;
    addSample(startIdx + i, val, val);
  }
}

// 5. Helper: Warm harmonic chime (transformation & CTA reveal)
function addChime(timeSec, freqs, amp = 0.07) {
  const startIdx = Math.floor(timeSec * SAMPLE_RATE);
  const durSamples = Math.floor(1.4 * SAMPLE_RATE);
  for (let i = 0; i < durSamples; i++) {
    const t = i / SAMPLE_RATE;
    const env = Math.exp(-t * 2.8) * Math.min(1, t / 0.012);
    let lSum = 0;
    let rSum = 0;
    freqs.forEach((f, idx) => {
      const s = Math.sin(2 * Math.PI * f * t);
      const pan = idx % 2 === 0 ? 0.42 : 0.58;
      lSum += s * (1 - pan);
      rSum += s * pan;
    });
    addSample(startIdx + i, lSum * env * amp, rSum * env * amp);
  }
}

// Synchronize SFX with storyboard frames (30 fps)
addWhoosh(0.15, 0.45, 0.08); // Opening air
addWhoosh(3.0, 0.5, 0.14); // Scene 1 -> Scene 2
addSoftSnap(98 / 30, 420, 0.08); // Card 1
addSoftSnap(112 / 30, 460, 0.08); // Card 2
addSoftSnap(126 / 30, 500, 0.08); // Card 3

addWhoosh(6.0, 0.55, 0.16); // Scene 2 -> Scene 3 transformation
addChime(6.15, [523.25, 659.25, 783.99], 0.065); // Clarity chime
addSoftSnap(214 / 30, 620, 0.08); // MON row
addSoftSnap(228 / 30, 680, 0.08); // WED row
addSoftSnap(242 / 30, 740, 0.08); // FRI row

addWhoosh(10.0, 0.5, 0.13); // Scene 3 -> Scene 4
addChime(12.05, [587.33, 783.99, 1046.5], 0.06); // CTA button reveal shimmer

// Master fade in/out & soft limiter
const fadeOutStart = Math.floor(14.3 * SAMPLE_RATE);
for (let i = 0; i < TOTAL_SAMPLES; i++) {
  if (i < SAMPLE_RATE * 0.08) {
    const f = i / (SAMPLE_RATE * 0.08);
    left[i] *= f;
    right[i] *= f;
  }
  if (i > fadeOutStart) {
    const f = Math.max(0, 1 - (i - fadeOutStart) / (TOTAL_SAMPLES - fadeOutStart));
    left[i] *= f;
    right[i] *= f;
  }
  left[i] = Math.tanh(left[i]);
  right[i] = Math.tanh(right[i]);
}

// Write 16-bit PCM WAV
const dataSize = TOTAL_SAMPLES * NUM_CHANNELS * 2;
const buffer = Buffer.alloc(44 + dataSize);

buffer.write('RIFF', 0);
buffer.writeUInt32LE(36 + dataSize, 4);
buffer.write('WAVE', 8);
buffer.write('fmt ', 12);
buffer.writeUInt32LE(16, 16); // PCM chunk size
buffer.writeUInt16LE(1, 20); // PCM format
buffer.writeUInt16LE(NUM_CHANNELS, 22);
buffer.writeUInt32LE(SAMPLE_RATE, 24);
buffer.writeUInt32LE(SAMPLE_RATE * NUM_CHANNELS * 2, 28);
buffer.writeUInt16LE(NUM_CHANNELS * 2, 32);
buffer.writeUInt16LE(16, 34); // bits per sample
buffer.write('data', 36);
buffer.writeUInt32LE(dataSize, 40);

let offset = 44;
for (let i = 0; i < TOTAL_SAMPLES; i++) {
  const l = Math.max(-1, Math.min(1, left[i]));
  const r = Math.max(-1, Math.min(1, right[i]));
  buffer.writeInt16LE(Math.round(l * 32767), offset);
  buffer.writeInt16LE(Math.round(r * 32767), offset + 2);
  offset += 4;
}

const outPath = path.resolve('public/assets/audio-bed.wav');
fs.writeFileSync(outPath, buffer);
console.log(`Generated ${outPath} (${(buffer.length / 1024).toFixed(1)} KB)`);
