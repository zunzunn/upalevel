// Sound system using Web Audio API
// No external dependencies — generates tones procedurally

let audioCtx: AudioContext | null = null;

function getCtx(): AudioContext {
  if (!audioCtx) {
    audioCtx = new AudioContext();
  }
  return audioCtx;
}

function playTone(
  frequency: number,
  duration: number,
  type: OscillatorType = 'sine',
  gain = 0.15,
  delay = 0
) {
  try {
    const ctx = getCtx();
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(frequency, ctx.currentTime + delay);

    gainNode.gain.setValueAtTime(gain, ctx.currentTime + delay);
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + duration);

    osc.connect(gainNode);
    gainNode.connect(ctx.destination);

    osc.start(ctx.currentTime + delay);
    osc.stop(ctx.currentTime + delay + duration + 0.1);
  } catch {
    // Audio not available
  }
}

export function playSound(type: 'xp' | 'questComplete' | 'levelup' | 'strike') {
  try {
    const ctx = getCtx();
    if (ctx.state === 'suspended') {
      ctx.resume();
    }
  } catch {
    return;
  }

  switch (type) {
    case 'xp':
      // Rising arpeggio
      playTone(440, 0.08, 'sine', 0.12, 0);
      playTone(523, 0.08, 'sine', 0.12, 0.06);
      playTone(659, 0.15, 'sine', 0.1, 0.12);
      break;

    case 'questComplete':
      // Three-note fanfare
      playTone(523, 0.12, 'sine', 0.14, 0);
      playTone(659, 0.12, 'sine', 0.14, 0.1);
      playTone(784, 0.2, 'sine', 0.12, 0.2);
      break;

    case 'levelup':
      // Triumphant fanfare with harmonics
      playTone(523, 0.1, 'sine', 0.15, 0);
      playTone(659, 0.1, 'sine', 0.15, 0.08);
      playTone(784, 0.1, 'sine', 0.15, 0.16);
      playTone(1047, 0.4, 'sine', 0.12, 0.24);
      // Sub-harmonic bass
      playTone(262, 0.3, 'triangle', 0.08, 0.24);
      break;

    case 'strike':
      // Impact hit sound
      playTone(180, 0.05, 'sawtooth', 0.1, 0);
      playTone(120, 0.08, 'square', 0.05, 0.03);
      break;
  }
}
