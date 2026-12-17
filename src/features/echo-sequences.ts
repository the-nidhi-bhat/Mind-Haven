import { gsap } from "gsap";
import confetti from "canvas-confetti";
import { element } from "../lib/session";
export function mount() {
  // --- AUDIO ENGINE V3 (Crystalline) ---
  class AudioEngine {
    ctx: AudioContext;
    master: GainNode;
    convolver: ConvolverNode;
    reverbGain: GainNode;
    constructor() {
      this.ctx = new AudioContext();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.3;
      this.master.connect(this.ctx.destination);

      // Reverb
      this.convolver = this.ctx.createConvolver();
      this.buildImpulse();
      this.reverbGain = this.ctx.createGain();
      this.reverbGain.gain.value = 0.6;
      this.convolver.connect(this.reverbGain);
      this.reverbGain.connect(this.master);
    }

    buildImpulse() {
      const rate = this.ctx.sampleRate;
      const length = rate * 2.5; // 2.5s tail
      const buffer = this.ctx.createBuffer(2, length, rate);
      for (let i = 0; i < length; i++) {
        const decay = Math.pow(1 - i / length, 3);
        buffer.getChannelData(0)[i] = (Math.random() * 2 - 1) * decay;
        buffer.getChannelData(1)[i] = (Math.random() * 2 - 1) * decay;
      }
      this.convolver.buffer = buffer;
    }

    playBowl(freq: number) {
      if (this.ctx.state === "suspended")
        void this.ctx.resume().catch(() => {});
      const t = this.ctx.currentTime;

      // Fundamental
      const osc = this.ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, t);

      // Overtone
      const osc2 = this.ctx.createOscillator();
      osc2.type = "triangle";
      osc2.frequency.setValueAtTime(freq * 2.02, t); // Slightly detuned harmonic

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0, t);
      gain.gain.linearRampToValueAtTime(0.4, t + 0.1); // Attack
      gain.gain.exponentialRampToValueAtTime(0.001, t + 2.5); // Long release

      const gain2 = this.ctx.createGain();
      gain2.gain.setValueAtTime(0, t);
      gain2.gain.linearRampToValueAtTime(0.05, t + 0.1);
      gain2.gain.exponentialRampToValueAtTime(0.001, t + 2.0);

      osc.connect(gain);
      osc2.connect(gain2);

      gain.connect(this.master);
      gain.connect(this.convolver);
      gain2.connect(this.master);
      gain2.connect(this.convolver);

      osc.start(t);
      osc.stop(t + 3);
      osc2.start(t);
      osc2.stop(t + 3);
    }

    playFail() {
      // Dissonant sound
      this.playBowl(100);
      window.setTimeout(() => this.playBowl(104), 50);
    }
  }

  let engine: AudioEngine | undefined;
  function sound() {
    if (!window.AudioContext) return;
    try {
      return (engine ??= new AudioEngine());
    } catch {
      return;
    }
  }
  window.addEventListener(
    "pagehide",
    (event) => {
      if (!event.persisted) void engine?.ctx.close().catch(() => {});
    },
    { once: true },
  );

  // --- GAME LOGIC ---
  let sequence: number[] = [];
  let inputIndex = 0;
  let isPlaying = false;
  let isListening = false;

  // Pentatonic Scale
  const freqs = [261.63, 293.66, 329.63, 392.0, 440.0];

  const statusEl = element("status");
  const startBtn = element<HTMLButtonElement>("startBtn");
  const levelEl = element("level");
  const bgRipple = element("bgRipple");

  function visualPulse(idx: number) {
    const btn = element(`btn-${idx}`);
    btn.classList.add("active");
    window.setTimeout(() => btn.classList.remove("active"), 400);

    // Bg ripple color match
    const color = getComputedStyle(btn).getPropertyValue("--color").trim();

    // Confetti Burst
    const rect = btn.getBoundingClientRect();
    const x = (rect.left + rect.width / 2) / window.innerWidth;
    const y = (rect.top + rect.height / 2) / window.innerHeight;

    confetti({
      particleCount: 12,
      spread: 30,
      origin: { x: x, y: y },
      colors: [color],
      disableForReducedMotion: true,
      scalar: 0.8,
      ticks: 60,
    });

    gsap.fromTo(
      bgRipple,
      {
        opacity: 0.4,
        scale: 0,
        background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
      },
      { opacity: 0, scale: 2, duration: 1.5, ease: "power2.out" },
    );
  }

  async function playSequence() {
    isPlaying = true;
    isListening = false;
    statusEl.textContent = "Listen";
    statusEl.style.borderColor = "var(--glass-border)";

    await new Promise((r) => window.setTimeout(r, 1000));

    for (let i = 0; i < sequence.length; i++) {
      const idx = sequence[i];
      sound()?.playBowl(freqs[idx]);
      visualPulse(idx);
      await new Promise((r) => window.setTimeout(r, 800)); // Slower pace for zen feel
    }

    isPlaying = false;
    isListening = true;
    statusEl.textContent = "Echo";
    statusEl.style.borderColor = "var(--accent)";
  }

  function startGame() {
    sequence = [];
    startBtn.style.display = "none";
    addToSequence();
  }

  function addToSequence() {
    inputIndex = 0;
    sequence.push(Math.floor(Math.random() * 5));
    levelEl.textContent = String(sequence.length);
    playSequence();
  }

  // Attach listeners
  for (let i = 0; i < 5; i++) {
    const btn = element(`btn-${i}`);
    btn.addEventListener("mousedown", () => handleInput(i));
    btn.addEventListener("touchstart", (e) => {
      e.preventDefault();
      handleInput(i);
    });
  }

  function handleInput(idx: number) {
    if (!isListening || isPlaying) return;

    // Interaction visual
    visualPulse(idx);
    sound()?.playBowl(freqs[idx]);

    if (sequence[inputIndex] === idx) {
      inputIndex++;
      if (inputIndex >= sequence.length) {
        // Success for this round
        isListening = false;
        statusEl.textContent = "Harmonize";
        window.setTimeout(addToSequence, 1200);
      }
    } else {
      // Fail
      isListening = false;
      sound()?.playFail();
      statusEl.textContent = "Dissonance";
      startBtn.style.display = "block";
      startBtn.textContent = "Retry Echo";
    }
  }

  return { startGame };
}
