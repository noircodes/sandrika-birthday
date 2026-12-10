import { BACKSOUND_TRACK, Track } from "../data/mixtape";

export interface PlaybackSnapshot {
  trackId: string;
  isPlaying: boolean;
  elapsedSec: number;
  durationSec: number;
  mode: "synth" | "audio";
  errorMessage: string | null;
}

type Listener = (snapshot: PlaybackSnapshot) => void;

/**
 * Memutar file audio asli di src/assets/audio/ (jika tersedia) dalam mode loop,
 * atau memainkan arpeggio gitar/piano elektrik lembut via Web Audio API agar
 * backsound Billie Eilish - WILDFLOWER tetap berjalan mulus tanpa error 404.
 */
class MixtapeAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private htmlAudio: HTMLAudioElement | null = null;
  private currentTrack: Track = BACKSOUND_TRACK;
  private isPlaying = false;
  private elapsedSec = 0;
  private isMuted = false;
  private stepIndex = 0;
  private stepTimer: number | null = null;
  private progressTimer: number | null = null;
  private errorMessage: string | null = null;
  private listeners = new Set<Listener>();

  subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    listener(this.getSnapshot());
    return () => {
      this.listeners.delete(listener);
    };
  }

  setMuted(muted: boolean) {
    this.isMuted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(muted ? 0 : 0.22, this.ctx.currentTime, 0.04);
    }
    if (this.htmlAudio) {
      this.htmlAudio.muted = muted;
    }
  }

  getMuted(): boolean {
    return this.isMuted;
  }

  getSnapshot(): PlaybackSnapshot {
    return {
      trackId: this.currentTrack.id,
      isPlaying: this.isPlaying,
      elapsedSec: this.elapsedSec,
      durationSec:
        this.htmlAudio && Number.isFinite(this.htmlAudio.duration) && this.htmlAudio.duration > 0
          ? Math.floor(this.htmlAudio.duration)
          : this.currentTrack.previewDurationSec,
      mode: this.currentTrack.audioSrc ? "audio" : "synth",
      errorMessage: this.errorMessage,
    };
  }

  private emit() {
    const snap = this.getSnapshot();
    this.listeners.forEach((fn) => fn(snap));
  }

  private ensureAudioContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.isMuted ? 0 : 0.22;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private stopTimers() {
    if (this.stepTimer !== null) {
      window.clearInterval(this.stepTimer);
      this.stepTimer = null;
    }
    if (this.progressTimer !== null) {
      window.clearInterval(this.progressTimer);
      this.progressTimer = null;
    }
  }

  private stopHtmlAudio() {
    if (this.htmlAudio) {
      this.htmlAudio.pause();
      this.htmlAudio.src = "";
      this.htmlAudio = null;
    }
  }

  private playArpeggioBar(frequencies: number[]) {
    const ctx = this.ctx;
    const master = this.masterGain;
    if (!ctx || !master) return;

    const now = ctx.currentTime;
    const pattern = [0, 1, 2, 3, 2, 1];
    pattern.forEach((noteIdx, step) => {
      const freq = frequencies[noteIdx % frequencies.length];
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const noteGain = ctx.createGain();

      osc.type = step === 0 ? "triangle" : "sine";
      osc.frequency.setValueAtTime(freq, now);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(980, now);
      filter.Q.setValueAtTime(0.7, now);

      const startOffset = step * 0.42;
      const peak = step === 0 ? 0.24 : 0.14;

      noteGain.gain.setValueAtTime(0.0001, now + startOffset);
      noteGain.gain.exponentialRampToValueAtTime(peak, now + startOffset + 0.05);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, now + startOffset + 1.5);

      osc.connect(filter);
      filter.connect(noteGain);
      noteGain.connect(master);

      osc.start(now + startOffset);
      osc.stop(now + startOffset + 1.6);
    });
  }

  async playTrack(track: Track = BACKSOUND_TRACK, restart = true) {
    const isSameTrack = this.currentTrack.id === track.id;
    this.currentTrack = track;
    this.errorMessage = null;

    if (restart || !isSameTrack) {
      this.elapsedSec = 0;
      this.stepIndex = 0;
    }

    this.stopTimers();

    if (track.audioSrc) {
      if (!this.htmlAudio || restart || !isSameTrack) {
        this.stopHtmlAudio();
        const audio = new Audio(track.audioSrc);
        audio.loop = true;
        audio.muted = this.isMuted;
        audio.currentTime = this.elapsedSec;
        this.htmlAudio = audio;

        audio.addEventListener("timeupdate", () => {
          this.elapsedSec = Math.floor(audio.currentTime);
          this.emit();
        });
        audio.addEventListener("error", () => {
          this.errorMessage = "File audio gagal dimuat; beralih ke nada pratinjau.";
          this.stopHtmlAudio();
          this.startSynthLoop(track);
        });
      } else {
        this.htmlAudio.muted = this.isMuted;
      }

      try {
        await this.htmlAudio.play();
        this.isPlaying = true;
        this.emit();
        return;
      } catch {
        this.errorMessage = "Ketuk putar untuk memulai audio di browser.";
        this.isPlaying = false;
        this.emit();
        return;
      }
    }

    this.stopHtmlAudio();
    const ctx = this.ensureAudioContext();
    if (!ctx) {
      this.errorMessage = "Web Audio tidak didukung di browser ini.";
      this.isPlaying = false;
      this.emit();
      return;
    }

    this.startSynthLoop(track);
  }

  private startSynthLoop(track: Track) {
    this.isPlaying = true;
    const stepMs = Math.round((60 / track.synthBpm) * 3200);

    const triggerStep = () => {
      if (!this.isPlaying) return;
      const chord = track.synthChords[this.stepIndex % track.synthChords.length];
      this.playArpeggioBar(chord);
      this.stepIndex += 1;
    };

    triggerStep();
    this.stepTimer = window.setInterval(triggerStep, stepMs);
    this.progressTimer = window.setInterval(() => {
      if (!this.isPlaying) return;
      this.elapsedSec = (this.elapsedSec + 1) % track.previewDurationSec;
      this.emit();
    }, 1000);

    this.emit();
  }

  pause() {
    this.isPlaying = false;
    this.stopTimers();
    if (this.htmlAudio) {
      this.htmlAudio.pause();
    }
    this.emit();
  }

  async togglePlay(track: Track = BACKSOUND_TRACK) {
    if (this.currentTrack.id === track.id && this.isPlaying) {
      this.pause();
      return;
    }
    const shouldRestart = this.currentTrack.id !== track.id;
    await this.playTrack(track, shouldRestart);
  }

  /** Memainkan nada lembut saat lilin harapan ditiup. */
  playChime(pitchMultiplier = 1) {
    if (this.isMuted) return;
    const ctx = this.ensureAudioContext();
    if (!ctx || !this.masterGain) return;
    const notes = [523.25, 659.25, 783.99].map((f) => f * pitchMultiplier);
    const now = ctx.currentTime;
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + idx * 0.07);
      gain.gain.setValueAtTime(0.0001, now + idx * 0.07);
      gain.gain.exponentialRampToValueAtTime(0.18, now + idx * 0.07 + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.07 + 0.6);
      osc.connect(gain);
      gain.connect(this.masterGain!);
      osc.start(now + idx * 0.07);
      osc.stop(now + idx * 0.07 + 0.65);
    });
  }
}

export const mixtapePlayer = new MixtapeAudioEngine();

export function formatTime(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}
