// ===== Typing Test Engine =====

import { getTestContent } from './words';
import { TypingStats } from './stats';

export type TestMode = 'words' | 'quotes' | 'timed';

export interface CharState {
  char: string;
  typed: string | null;   // null = not yet typed
  correct: boolean | null; // null = not yet judged
}

export interface TestConfig {
  mode: TestMode;
  wordCount?: number;
  timeLimit?: number;     // seconds for timed mode
}

export interface TypingCallbacks {
  onStatsUpdate: (wpm: number, accuracy: number, time: number, chars: string) => void;
  onTestComplete: (stats: TypingStats) => void;
  onCharUpdate: () => void;
}

type TestPhase = 'idle' | 'running' | 'finished';

export class TypingEngine {
  private chars: CharState[] = [];
  private currentIndex = 0;
  private errors = 0;
  private correctChars = 0;
  private totalKeystrokes = 0;
  private startTime = 0;
  private elapsedTime = 0;
  private phase: TestPhase = 'idle';
  private config: TestConfig = { mode: 'words', wordCount: 10 };
  private callbacks: TypingCallbacks;
  private timerHandle = 0;
  private soundEnabled = true;
  private audioCtx: AudioContext | null = null;

  // Per-word tracking for consistency
  private wordTimings: number[] = [];
  private currentWordErrors = 0;
  private currentWordCorrect = 0;

  constructor(callbacks: TypingCallbacks) {
    this.callbacks = callbacks;
  }

  /**
   * Initialize a new test with the given config
   */
  public startTest(config: TestConfig): void {
    this.config = config;
    this.chars = [];
    this.currentIndex = 0;
    this.errors = 0;
    this.correctChars = 0;
    this.totalKeystrokes = 0;
    this.startTime = 0;
    this.elapsedTime = 0;
    this.phase = 'idle';
    this.wordTimings = [];
    this.currentWordErrors = 0;
    this.currentWordCorrect = 0;

    if (this.timerHandle) {
      clearInterval(this.timerHandle);
      this.timerHandle = 0;
    }

    // Generate content
    let content: string;
    if (config.mode === 'words') {
      content = getTestContent('words', config.wordCount || 10);
    } else if (config.mode === 'quotes') {
      content = getTestContent('quotes');
    } else {
      content = getTestContent('timed', 200);
    }

    // Create char array
    for (let i = 0; i < content.length; i++) {
      this.chars.push({
        char: content[i],
        typed: null,
        correct: null,
      });
    }

    this.renderChars();
    this.callbacks.onStatsUpdate(0, 100, 0, `0/${this.chars.length}`);
  }

  /**
   * Handle a keydown event
   */
  public handleKeyDown(key: string, ctrlKey: boolean, metaKey: boolean): boolean {
    // Ignore if finished
    if (this.phase === 'finished') return false;

    // Start the timer on first keypress
    if (this.phase === 'idle') {
      this.phase = 'running';
      this.startTime = performance.now();

      // Start timer for timed mode
      if (this.config.mode === 'timed' && this.config.timeLimit) {
        this.timerHandle = window.setInterval(() => {
          this.checkTimedEnd();
        }, 100);
      }
    }

    // Handle the keypress
    if (key === 'Backspace') {
      return this.handleBackspace();
    }

    // Ignore non-printable keys and control characters
    if (key.length !== 1 || ctrlKey || metaKey) return false;

    // Don't process if we've finished all chars
    if (this.currentIndex >= this.chars.length) return false;

    this.totalKeystrokes++;
    const expected = this.chars[this.currentIndex].char;
    const isCorrect = key === expected;

    this.chars[this.currentIndex].typed = key;
    this.chars[this.currentIndex].correct = isCorrect;

    if (isCorrect) {
      this.correctChars++;
      this.currentWordCorrect++;
      this.playSound(true);
    } else {
      this.errors++;
      this.currentWordErrors++;
      this.playSound(false);
    }

    this.currentIndex++;

    // Check word boundary for timing
    if (expected === ' ' || this.currentIndex >= this.chars.length) {
      // Record word timing (correctness ratio for this word)
      const wordTotal = this.currentWordCorrect + this.currentWordErrors;
      if (wordTotal > 0) {
        this.wordTimings.push(this.currentWordCorrect / wordTotal);
      }
      this.currentWordErrors = 0;
      this.currentWordCorrect = 0;
    }

    this.updateStats();
    this.renderChars();

    // Check if test is complete
    if (this.currentIndex >= this.chars.length) {
      this.finishTest();
    }

    return true;
  }

  private handleBackspace(): boolean {
    if (this.currentIndex <= 0) return false;

    this.currentIndex--;
    const prev = this.chars[this.currentIndex];

    // Undo the keystroke
    if (prev.typed !== null) {
      if (prev.correct) {
        this.correctChars--;
        this.currentWordCorrect--;
      } else {
        this.errors--;
        this.currentWordErrors--;
      }
      this.totalKeystrokes--;
    }

    prev.typed = null;
    prev.correct = null;

    this.updateStats();
    this.renderChars();
    return true;
  }

  private checkTimedEnd(): void {
    if (this.phase !== 'running') return;
    const elapsed = (performance.now() - this.startTime) / 1000;
    if (this.config.timeLimit && elapsed >= this.config.timeLimit) {
      this.finishTest();
    }
  }

  private finishTest(): void {
    this.phase = 'finished';
    if (this.timerHandle) {
      clearInterval(this.timerHandle);
      this.timerHandle = 0;
    }
    this.elapsedTime = (performance.now() - this.startTime) / 1000;

    const stats = this.computeStats();
    this.callbacks.onTestComplete(stats);
    this.callbacks.onStatsUpdate(
      stats.wpm,
      stats.accuracy,
      this.elapsedTime,
      `${this.correctChars}/${this.chars.length}`
    );
  }

  private computeStats(): TypingStats {
    const timeMin = this.elapsedTime / 60;
    // Standard WPM: 5 chars = 1 word
    const grossWpm = timeMin > 0 ? (this.totalKeystrokes / 5) / timeMin : 0;
    // Net WPM: (all typed - errors) / 5 / time
    const netWpm = timeMin > 0 ? ((this.totalKeystrokes - this.errors) / 5) / timeMin : 0;
    // Raw WPM: total chars typed / 5 / time
    const rawWpm = timeMin > 0 ? (this.currentIndex / 5) / timeMin : 0;
    const accuracy = this.totalKeystrokes > 0
      ? (this.correctChars / this.totalKeystrokes) * 100
      : 100;

    // Consistency: standard deviation of word accuracies
    let consistency = 100;
    if (this.wordTimings.length > 1) {
      const mean = this.wordTimings.reduce((a, b) => a + b, 0) / this.wordTimings.length;
      const variance = this.wordTimings.reduce((sum, t) => sum + (t - mean) ** 2, 0) / this.wordTimings.length;
      const stdDev = Math.sqrt(variance);
      consistency = Math.max(0, (1 - stdDev) * 100);
    }

    return {
      wpm: Math.round(netWpm),
      rawWpm: Math.round(rawWpm),
      accuracy: Math.round(accuracy),
      consistency: Math.round(consistency),
      time: this.elapsedTime,
      correctChars: this.correctChars,
      totalChars: this.chars.length,
      totalKeystrokes: this.totalKeystrokes,
      errors: this.errors,
      mode: this.config.mode,
      wordCount: this.config.wordCount,
      timeLimit: this.config.timeLimit,
    };
  }

  private updateStats(): void {
    if (this.phase === 'idle') return;
    const elapsed = (performance.now() - this.startTime) / 1000;
    this.elapsedTime = elapsed;

    const timeMin = elapsed / 60;
    const grossWpm = timeMin > 0 ? (this.totalKeystrokes / 5) / timeMin : 0;
    const accuracy = this.totalKeystrokes > 0
      ? (this.correctChars / this.totalKeystrokes) * 100
      : 100;

    this.callbacks.onStatsUpdate(
      Math.round(grossWpm),
      Math.round(accuracy),
      elapsed,
      `${this.currentIndex}/${this.chars.length}`
    );
  }

  /**
   * Get current test phase
   */
  public getPhase(): TestPhase {
    return this.phase;
  }

  /**
   * Get the characters for rendering
   */
  public getChars(): CharState[] {
    return this.chars;
  }

  /**
   * Get current cursor position (character index)
   */
  public getCursorIndex(): number {
    return this.currentIndex;
  }

  /**
   * Render characters to the DOM
   */
  private renderChars(): void {
    this.callbacks.onCharUpdate();
  }

  /**
   * Toggle sound on/off
   */
  public toggleSound(): boolean {
    this.soundEnabled = !this.soundEnabled;
    return this.soundEnabled;
  }

  public isSoundEnabled(): boolean {
    return this.soundEnabled;
  }

  /**
   * Play a keypress sound using Web Audio API
   */
  private playSound(correct: boolean): void {
    if (!this.soundEnabled) return;

    try {
      if (!this.audioCtx) {
        this.audioCtx = new AudioContext();
      }

      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      osc.connect(gain);
      gain.connect(this.audioCtx.destination);

      osc.type = 'sine';
      // Correct: higher pitch (880Hz), incorrect: lower pitch (220Hz)
      osc.frequency.value = correct ? 880 : 220;
      gain.gain.value = 0.05; // Very quiet
      gain.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + 0.08);

      osc.start(this.audioCtx.currentTime);
      osc.stop(this.audioCtx.currentTime + 0.08);
    } catch {
      // Audio not available
    }
  }

  /**
   * Clean up
   */
  public destroy(): void {
    if (this.timerHandle) {
      clearInterval(this.timerHandle);
    }
    if (this.audioCtx) {
      this.audioCtx.close();
    }
  }
}
