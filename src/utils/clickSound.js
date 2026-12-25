// Web Audio API tactile click synthesizer (zero external audio files, instant latency)
let audioCtx = null;
let enabled = true;

function getCtx() {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function isClickSoundEnabled() {
  return enabled;
}

export function setClickSoundEnabled(val) {
  enabled = Boolean(val);
}

export function playClickSound() {
  if (!enabled) return;
  const ctx = getCtx();
  if (!ctx) return;

  const now = ctx.currentTime;

  // Primary crisp tactile pop (pitch sweep 920Hz -> 280Hz in 22ms)
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(920, now);
  osc.frequency.exponentialRampToValueAtTime(280, now + 0.024);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.09, now + 0.003);
  gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.032);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.036);

  // Subtle glassy high transient (2400Hz -> 1200Hz in 12ms)
  const tick = ctx.createOscillator();
  const tickGain = ctx.createGain();
  tick.type = 'sine';
  tick.frequency.setValueAtTime(2400, now);
  tick.frequency.exponentialRampToValueAtTime(1200, now + 0.012);

  tickGain.gain.setValueAtTime(0.001, now);
  tickGain.gain.linearRampToValueAtTime(0.035, now + 0.002);
  tickGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.015);

  tick.connect(tickGain);
  tickGain.connect(ctx.destination);
  tick.start(now);
  tick.stop(now + 0.018);
}
