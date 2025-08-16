// Audio configuration
export const SAMPLE_RATE = 44100; // audio quality
export const DURATION = 0.6; // seconds per note

// Intervals mapping
export const intervals = {
  "Minor 2nd": 1,
  "Major 2nd": 2,
  "Minor 3rd": 3,
  "Major 3rd": 4,
  "Perfect 4th": 5,
  Tritone: 6,
  "Perfect 5th": 7,
  "Minor 6th": 8,
  "Major 6th": 9,
  "Minor 7th": 10,
  "Major 7th": 11,
  Octave: 12,
} as const;

// Reference note frequencies (A4 = 440Hz)
export const noteFrequencies = {
  C4: 261.63,
  "C#4": 277.18,
  D4: 293.66,
  "D#4": 311.13,
  E4: 329.63,
  F4: 349.23,
  "F#4": 369.99,
  G4: 392.0,
  "G#4": 415.3,
  A4: 440.0,
  "A#4": 466.16,
  B4: 493.88,
} as const;

export type Interval = keyof typeof intervals;
export type Note = keyof typeof noteFrequencies;

class AudioEngine {
  private audioContext: AudioContext | null = null;

  private initAudioContext() {
    if (!this.audioContext) {
      this.audioContext = new AudioContext();
    }
    return this.audioContext;
  }

  async playTone(
    frequency: number,
    duration: number = DURATION
  ): Promise<void> {
    const context = this.initAudioContext();

    const oscillator = context.createOscillator();
    const gainNode = context.createGain();

    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(frequency, context.currentTime);

    // Add fade in/out to avoid clicks
    gainNode.gain.setValueAtTime(0, context.currentTime);
    gainNode.gain.linearRampToValueAtTime(0.5, context.currentTime + 0.01);
    gainNode.gain.linearRampToValueAtTime(0, context.currentTime + duration);

    oscillator.connect(gainNode);
    gainNode.connect(context.destination);

    oscillator.start(context.currentTime);
    oscillator.stop(context.currentTime + duration);

    return new Promise((resolve) => {
      setTimeout(resolve, duration * 1000);
    });
  }

  transposeFreq(freq: number, semitones: number): number {
    return freq * 2 ** (semitones / 12);
  }

  async playInterval(
    rootFreq: number,
    intervalSemitones: number
  ): Promise<void> {
    await this.playTone(rootFreq);
    await new Promise((resolve) => setTimeout(resolve, 300)); // 300ms pause between notes
    await this.playTone(this.transposeFreq(rootFreq, intervalSemitones));
  }

  async playWinSound(): Promise<void> {
    const context = this.initAudioContext();
    const now = context.currentTime;

    // Create oscillator and gain nodes
    const oscillator = context.createOscillator();
    const gainNode = context.createGain();

    // Happy sound settings
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(587.33, now); // D5
    oscillator.frequency.setValueAtTime(880, now + 0.1); // A5

    // Envelope
    gainNode.gain.setValueAtTime(0, now);
    gainNode.gain.linearRampToValueAtTime(0.5, now + 0.01);
    gainNode.gain.linearRampToValueAtTime(0, now + 0.3);

    // Connect and play
    oscillator.connect(gainNode);
    gainNode.connect(context.destination);
    oscillator.start(now);
    oscillator.stop(now + 0.3);

    return new Promise(resolve => setTimeout(resolve, 300));
  }

  async playLoseSound(): Promise<void> {
    const context = this.initAudioContext();
    const now = context.currentTime;

    // Create oscillator and gain nodes
    const oscillator = context.createOscillator();
    const gainNode = context.createGain();

    // Sad sound settings
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(349.23, now); // F4
    oscillator.frequency.setValueAtTime(233.08, now + 0.1); // Bb3

    // Envelope
    gainNode.gain.setValueAtTime(0, now);
    gainNode.gain.linearRampToValueAtTime(0.5, now + 0.01);
    gainNode.gain.linearRampToValueAtTime(0, now + 0.3);

    // Connect and play
    oscillator.connect(gainNode);
    gainNode.connect(context.destination);
    oscillator.start(now);
    oscillator.stop(now + 0.3);

    return new Promise(resolve => setTimeout(resolve, 300));
  }
}

export const audioEngine = new AudioEngine();
