"use client";

export interface TropicalTrack {
  id: string;
  title: string;
  artist: string;
  bpm: number;
  durationSec: number;
  notes: number[];
  bassNotes: number[];
  mood: string;
}

export const TROPICAL_PLAYLIST: TropicalTrack[] = [
  {
    id: "aloha-sunset",
    title: "Aloha Sunset Ukulele",
    artist: "Island Breeze Ensemble",
    bpm: 108,
    durationSec: 120,
    notes: [523.25, 659.25, 783.99, 880, 1046.5, 880, 783.99, 659.25],
    bassNotes: [130.81, 130.81, 196.0, 196.0, 220.0, 220.0, 174.61, 174.61],
    mood: "Golden Hour Chill",
  },
  {
    id: "coral-lagoon-party",
    title: "Coral Lagoon Celebration",
    artist: "Waikiki Starlight DJ",
    bpm: 122,
    durationSec: 132,
    notes: [587.33, 739.99, 880, 1174.66, 987.77, 880, 739.99, 659.25],
    bassNotes: [146.83, 146.83, 220.0, 220.0, 196.0, 196.0, 164.81, 164.81],
    mood: "Sunset Beach Party",
  },
  {
    id: "lanterns-and-waves",
    title: "Lanterns Over Turquoise Waves",
    artist: "Maui Dream Orchestra",
    bpm: 96,
    durationSec: 128,
    notes: [440, 523.25, 659.25, 783.99, 1046.5, 783.99, 659.25, 523.25],
    bassNotes: [110.0, 110.0, 164.81, 164.81, 196.0, 196.0, 130.81, 130.81],
    mood: "Romantic Dinner Vibe",
  },
  {
    id: "starlight-fireworks",
    title: "Starlight Fireworks Finale",
    artist: "Tropical Paradise Band",
    bpm: 126,
    durationSec: 140,
    notes: [523.25, 659.25, 783.99, 1046.5, 1318.5, 1046.5, 880, 783.99],
    bassNotes: [130.81, 164.81, 196.0, 261.63, 220.0, 196.0, 174.61, 196.0],
    mood: "Grand Finale Groove",
  },
];

let sharedCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const AudioContextClass =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioContextClass) return null;
  if (!sharedCtx) {
    sharedCtx = new AudioContextClass();
  }
  if (sharedCtx.state === "suspended") {
    void sharedCtx.resume();
  }
  return sharedCtx;
}

export type ChimeVariant =
  | "gift"
  | "wish"
  | "envelope"
  | "celebrate"
  | "pop"
  | "star"
  | "wheel"
  | "clink"
  | "cake";

export function playMagicalChime(variant: ChimeVariant = "gift", muted = false): void {
  if (muted) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const noteSets: Record<ChimeVariant, number[]> = {
      gift: [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98],
      wish: [783.99, 987.77, 1174.66, 1567.98],
      envelope: [587.33, 739.99, 880, 1174.66],
      celebrate: [523.25, 659.25, 783.99, 1046.5, 1174.66, 1567.98, 2093.0],
      pop: [620, 920],
      star: [880, 1174.66, 1567.98],
      wheel: [523.25, 659.25, 783.99, 1046.5, 1318.5],
      clink: [1760, 2349.32, 2637.02],
      cake: [523.25, 587.33, 659.25, 783.99, 1046.5],
    };

    const notes = noteSets[variant];
    const now = ctx.currentTime;
    const step = variant === "pop" ? 0.035 : variant === "clink" ? 0.025 : 0.08;
    const duration = variant === "pop" ? 0.16 : variant === "clink" ? 0.5 : 0.85;

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = idx % 2 === 0 ? "sine" : "triangle";
      osc.frequency.setValueAtTime(freq, now + idx * step);

      gain.gain.setValueAtTime(0.0001, now + idx * step);
      gain.gain.exponentialRampToValueAtTime(0.055, now + idx * step + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * step + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * step);
      osc.stop(now + idx * step + duration + 0.05);
    });
  } catch {
    // Ignore audio errors when autoplay/audio context is restricted
  }
}

class TropicalMusicEngine {
  private timerId: number | null = null;
  private masterGain: GainNode | null = null;
  private stepIndex = 0;
  private currentTrack: TropicalTrack = TROPICAL_PLAYLIST[0];
  private isPlaying = false;
  private volume = 0.5;

  public setVolume(vol: number) {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.masterGain && sharedCtx) {
      this.masterGain.gain.setTargetAtTime(this.volume * 0.22, sharedCtx.currentTime, 0.05);
    }
  }

  public start(track: TropicalTrack, vol: number) {
    this.currentTrack = track;
    this.volume = vol;
    this.stop();
    const ctx = getAudioContext();
    if (!ctx) return;

    this.masterGain = ctx.createGain();
    this.masterGain.gain.value = this.volume * 0.22;
    this.masterGain.connect(ctx.destination);
    this.isPlaying = true;

    const beatMs = (60 / track.bpm / 2) * 1000;
    this.scheduleStep();
    this.timerId = window.setInterval(() => {
      if (this.isPlaying) {
        this.scheduleStep();
      }
    }, beatMs);
  }

  private scheduleStep() {
    const ctx = getAudioContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;
    const idx = this.stepIndex % this.currentTrack.notes.length;
    const melodyFreq = this.currentTrack.notes[idx];
    const bassFreq = this.currentTrack.bassNotes[idx];

    // Warm marimba / ukulele pluck
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = idx % 3 === 0 ? "triangle" : "sine";
    osc.frequency.setValueAtTime(melodyFreq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.32, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.45);

    // Gentle island bass on even beats
    if (this.stepIndex % 2 === 0) {
      const bass = ctx.createOscillator();
      const bassGain = ctx.createGain();
      bass.type = "sine";
      bass.frequency.setValueAtTime(bassFreq, now);
      bassGain.gain.setValueAtTime(0.001, now);
      bassGain.gain.exponentialRampToValueAtTime(0.26, now + 0.03);
      bassGain.gain.exponentialRampToValueAtTime(0.001, now + 0.55);
      bass.connect(bassGain);
      bassGain.connect(this.masterGain);
      bass.start(now);
      bass.stop(now + 0.6);
    }

    // Soft shaker percussion
    if (this.stepIndex % 2 === 1) {
      const bufferSize = ctx.sampleRate * 0.04;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.35));
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      const filter = ctx.createBiquadFilter();
      filter.type = "highpass";
      filter.frequency.value = 4800;
      const nGain = ctx.createGain();
      nGain.gain.value = 0.06;
      noise.connect(filter);
      filter.connect(nGain);
      nGain.connect(this.masterGain);
      noise.start(now);
    }

    this.stepIndex += 1;
  }

  public stop() {
    this.isPlaying = false;
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
    if (this.masterGain) {
      try {
        this.masterGain.disconnect();
      } catch {
        // Ignore disconnect error
      }
      this.masterGain = null;
    }
  }
}

export const musicEngine = new TropicalMusicEngine();
