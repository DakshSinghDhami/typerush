// ===== Typing Statistics =====

import { TestMode } from './typing';

export interface TypingStats {
  wpm: number;
  rawWpm: number;
  accuracy: number;
  consistency: number;
  time: number;          // seconds
  correctChars: number;
  totalChars: number;
  totalKeystrokes: number;
  errors: number;
  mode: TestMode;
  wordCount?: number;
  timeLimit?: number;
}

/**
 * Format a duration in seconds to a readable string
 */
export function formatTime(seconds: number): string {
  if (seconds < 60) {
    return `${seconds.toFixed(1)}s`;
  }
  const m = Math.floor(seconds / 60);
  const s = Math.round(seconds % 60);
  return `${m}m ${s}s`;
}

/**
 * Get a mode label for display
 */
export function getModeLabel(stats: TypingStats): string {
  switch (stats.mode) {
    case 'words':
      return `words ${stats.wordCount || 10}`;
    case 'quotes':
      return 'quotes';
    case 'timed':
      return `${stats.timeLimit || 30}s`;
    default:
      return 'unknown';
  }
}
