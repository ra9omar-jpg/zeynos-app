export type SoundName =
  | 'jump'
  | 'coin'
  | 'review'
  | 'stomp'
  | 'hurt'
  | 'powerup'
  | 'levelComplete'
  | 'gameOver'
  | 'victory'
  | 'bossHurt';

let audioCtx: AudioContext | null = null;
let muted = false;

export function initAudio(): void {
  if (audioCtx) return;
  try {
    audioCtx = new AudioContext();
  } catch (e) {
    // Audio not supported
  }
}

export function setMuted(isMuted: boolean): void {
  muted = isMuted;
}

function getCtx(): AudioContext | null {
  if (!audioCtx) return null;
  if (audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}

function playTone(
  freq: number,
  type: OscillatorType,
  duration: number,
  gain: number,
  startTime: number
): void {
  const ctx = getCtx();
  if (!ctx || muted) return;

  const osc = ctx.createOscillator();
  const gainNode = ctx.createGain();

  osc.connect(gainNode);
  gainNode.connect(ctx.destination);

  osc.type = type;
  osc.frequency.setValueAtTime(freq, startTime);
  gainNode.gain.setValueAtTime(gain, startTime);
  gainNode.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

  osc.start(startTime);
  osc.stop(startTime + duration);
}

function playFrequencySweep(
  freqStart: number,
  freqEnd: number,
  type: OscillatorType,
  duration: number,
  gain: number,
  startTime?: number
): void {
  const ctx = getCtx();
  if (!ctx || muted) return;

  const t = startTime ?? ctx.currentTime;
  const osc = ctx.createOscillator();
  const gainNode = ctx.createGain();

  osc.connect(gainNode);
  gainNode.connect(ctx.destination);

  osc.type = type;
  osc.frequency.setValueAtTime(freqStart, t);
  osc.frequency.linearRampToValueAtTime(freqEnd, t + duration);
  gainNode.gain.setValueAtTime(gain, t);
  gainNode.gain.exponentialRampToValueAtTime(0.001, t + duration);

  osc.start(t);
  osc.stop(t + duration);
}

function playNoiseBurst(duration: number, gain: number, startTime: number): void {
  const ctx = getCtx();
  if (!ctx || muted) return;

  const bufferSize = Math.ceil(ctx.sampleRate * duration);
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);

  for (let i = 0; i < bufferSize; i++) {
    data[i] = Math.random() * 2 - 1;
  }

  const source = ctx.createBufferSource();
  source.buffer = buffer;

  const gainNode = ctx.createGain();
  source.connect(gainNode);
  gainNode.connect(ctx.destination);

  gainNode.gain.setValueAtTime(gain, startTime);
  gainNode.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

  source.start(startTime);
  source.stop(startTime + duration);
}

function playJump(): void {
  playFrequencySweep(220, 440, 'square', 0.08, 0.3);
}

function playCoin(): void {
  const ctx = getCtx();
  if (!ctx || muted) return;

  const t = ctx.currentTime;
  playTone(880, 'sine', 0.06, 0.4, t);
  playTone(1320, 'sine', 0.06, 0.4, t + 0.07);
}

function playReview(): void {
  const ctx = getCtx();
  if (!ctx || muted) return;

  const t = ctx.currentTime;
  const notes = [523, 659, 784, 1047];
  const noteDuration = 0.08;

  notes.forEach((freq, i) => {
    playTone(freq, 'sine', noteDuration, 0.4, t + i * noteDuration);
  });
}

function playStormp(): void {
  const ctx = getCtx();
  if (!ctx || muted) return;

  const t = ctx.currentTime;
  playFrequencySweep(150, 80, 'square', 0.05, 0.5, t);
  playNoiseBurst(0.05, 0.3, t);
}

function playHurt(): void {
  const ctx = getCtx();
  if (!ctx || muted) return;

  const t = ctx.currentTime;
  const duration = 0.2;

  const osc = ctx.createOscillator();
  const gainNode = ctx.createGain();
  const tremoloOsc = ctx.createOscillator();
  const tremoloGain = ctx.createGain();

  tremoloOsc.type = 'sine';
  tremoloOsc.frequency.setValueAtTime(30, t);

  tremoloGain.gain.setValueAtTime(0.4, t);

  tremoloOsc.connect(tremoloGain.gain);
  osc.connect(gainNode);
  gainNode.connect(ctx.destination);

  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(440, t);
  osc.frequency.linearRampToValueAtTime(220, t + duration);

  gainNode.gain.setValueAtTime(0.4, t);
  gainNode.gain.exponentialRampToValueAtTime(0.001, t + duration);

  tremoloOsc.start(t);
  tremoloOsc.stop(t + duration);
  osc.start(t);
  osc.stop(t + duration);
}

function playPowerup(): void {
  const ctx = getCtx();
  if (!ctx || muted) return;

  const t = ctx.currentTime;
  const notes = [261, 329, 392, 523];
  const noteDuration = 0.06;

  notes.forEach((freq, i) => {
    playTone(freq, 'sine', noteDuration, 0.5, t + i * noteDuration);
  });
}

function playLevelComplete(): void {
  const ctx = getCtx();
  if (!ctx || muted) return;

  const t = ctx.currentTime;
  const melody = [523, 659, 784, 1047, 784, 1047];
  const noteDuration = 0.1;

  melody.forEach((freq, i) => {
    playTone(freq, 'square', noteDuration, 0.3, t + i * noteDuration);
  });
}

function playGameOver(): void {
  const ctx = getCtx();
  if (!ctx || muted) return;

  const t = ctx.currentTime;
  const notes = [440, 330, 220, 110];
  const noteDuration = 0.15;

  notes.forEach((freq, i) => {
    playTone(freq, 'sawtooth', noteDuration, 0.4, t + i * noteDuration);
  });
}

function playVictory(): void {
  const ctx = getCtx();
  if (!ctx || muted) return;

  const t = ctx.currentTime;
  const fanfare = [523, 659, 784, 1047, 784, 1047];
  const noteDuration = 0.12;

  fanfare.forEach((freq, i) => {
    const start = t + i * noteDuration;
    // Square layer
    const osc1 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    osc1.connect(gain1);
    gain1.connect(ctx.destination);
    osc1.type = 'square';
    osc1.frequency.setValueAtTime(freq, start);
    gain1.gain.setValueAtTime(0.2, start);
    gain1.gain.exponentialRampToValueAtTime(0.001, start + noteDuration);
    osc1.start(start);
    osc1.stop(start + noteDuration);

    // Sine layer
    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.connect(gain2);
    gain2.connect(ctx.destination);
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq, start);
    gain2.gain.setValueAtTime(0.2, start);
    gain2.gain.exponentialRampToValueAtTime(0.001, start + noteDuration);
    osc2.start(start);
    osc2.stop(start + noteDuration);
  });
}

function playBossHurt(): void {
  playFrequencySweep(220, 110, 'sawtooth', 0.15, 0.5);
}

export function playSound(name: SoundName): void {
  if (muted) return;

  switch (name) {
    case 'jump':
      playJump();
      break;
    case 'coin':
      playCoin();
      break;
    case 'review':
      playReview();
      break;
    case 'stomp':
      playStormp();
      break;
    case 'hurt':
      playHurt();
      break;
    case 'powerup':
      playPowerup();
      break;
    case 'levelComplete':
      playLevelComplete();
      break;
    case 'gameOver':
      playGameOver();
      break;
    case 'victory':
      playVictory();
      break;
    case 'bossHurt':
      playBossHurt();
      break;
  }
}
