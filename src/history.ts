// ===== Test History (localStorage) =====

import { TypingStats } from './stats';

const STORAGE_KEY = 'typerush_history';
const MAX_HISTORY = 50;

export interface HistoryEntry {
  id: string;
  date: string;
  wpm: number;
  accuracy: number;
  rawWpm: number;
  consistency: number;
  time: number;
  mode: string;
}

/**
 * Save a test result to localStorage
 */
export function saveToHistory(stats: TypingStats): void {
  const entry: HistoryEntry = {
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 5),
    date: new Date().toISOString(),
    wpm: stats.wpm,
    accuracy: stats.accuracy,
    rawWpm: stats.rawWpm,
    consistency: stats.consistency,
    time: stats.time,
    mode: stats.mode + (stats.wordCount ? ` ${stats.wordCount}` : stats.timeLimit ? ` ${stats.timeLimit}s` : ''),
  };

  const history = getHistory();
  history.unshift(entry);

  // Keep only the latest entries
  if (history.length > MAX_HISTORY) {
    history.length = MAX_HISTORY;
  }

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
  } catch {
    // localStorage full or unavailable
  }
}

/**
 * Load all history from localStorage
 */
export function getHistory(): HistoryEntry[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return [];
    return JSON.parse(data) as HistoryEntry[];
  } catch {
    return [];
  }
}

/**
 * Clear all history
 */
export function clearHistory(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}
