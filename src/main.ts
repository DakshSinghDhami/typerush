// ===== TypeRush — Entry Point =====

import './style.css';
import { TypingEngine, TestConfig, CharState } from './typing';
import { TypingStats, getModeLabel } from './stats';
import { saveToHistory, getHistory, clearHistory, HistoryEntry } from './history';

// ===== DOM References =====
const wordsContainer = document.getElementById('words-container')!;
const cursorEl = document.getElementById('cursor')!;
const hiddenInput = document.getElementById('hidden-input') as HTMLTextAreaElement;
const focusHint = document.getElementById('focus-hint')!;

const wpmDisplay = document.getElementById('wpm-display')!;
const accuracyDisplay = document.getElementById('accuracy-display')!;
const timerDisplay = document.getElementById('timer-display')!;
const charDisplay = document.getElementById('char-display')!;

const resultScreen = document.getElementById('result-screen')!;
const resultWpm = document.getElementById('result-wpm')!;
const resultAccuracy = document.getElementById('result-accuracy')!;
const resultRaw = document.getElementById('result-raw')!;
const resultConsistency = document.getElementById('result-consistency')!;
const resultTime = document.getElementById('result-time')!;
const resultChars = document.getElementById('result-chars')!;
const resultMode = document.getElementById('result-mode')!;
const restartBtn = document.getElementById('btn-restart')!;

const historyChart = document.getElementById('history-chart') as HTMLCanvasElement;
const historyEmpty = document.getElementById('history-empty')!;
const historyList = document.getElementById('history-list')!;
const clearHistoryBtn = document.getElementById('btn-clear-history')!;

const soundToggle = document.getElementById('sound-toggle')!;
const soundIndicator = document.getElementById('sound-indicator')!;

const modeBtns = document.querySelectorAll('.mode-btn') as NodeListOf<HTMLElement>;

// ===== State =====
let currentConfig: TestConfig = { mode: 'words', wordCount: 10 };
let engine: TypingEngine;
let testActive = false;

// ===== Initialize =====
function init() {
  engine = new TypingEngine({
    onStatsUpdate: updateStats,
    onTestComplete: showResults,
    onCharUpdate: renderChars,
  });

  setupModeButtons();
  setupKeyboard();
  setupRestart();
  setupSoundToggle();
  setupClearHistory();
  renderHistory();

  // Start first test
  startTest(currentConfig);

  // Focus the input on any click in the test area
  document.getElementById('test-area')?.addEventListener('click', () => {
    focusInput();
  });

  // Focus on any key press
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab' || e.key === 'Escape') return;
    if (e.target === hiddenInput) return;
    if (resultScreen.classList.contains('hidden') === false) return;
    focusInput();
  });
}

function focusInput() {
  hiddenInput.focus();
  focusHint.style.opacity = '0';
}

function startTest(config: TestConfig) {
  currentConfig = config;
  engine.startTest(config);
  resultScreen.classList.add('hidden');
  testActive = true;
  cursorEl.classList.remove('blink');
  focusInput();
}

// ===== Mode Buttons =====
function setupModeButtons() {
  modeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.dataset.mode === 'words') {
        const count = parseInt(btn.dataset.count || '10', 10);
        currentConfig = { mode: 'words', wordCount: count };
      } else if (btn.dataset.mode === 'quotes') {
        currentConfig = { mode: 'quotes' };
      } else if (btn.dataset.mode === 'timed') {
        const time = parseInt(btn.dataset.time || '30', 10);
        currentConfig = { mode: 'timed', timeLimit: time };
      }

      // Update active state
      modeBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      startTest(currentConfig);
    });
  });
}

// ===== Keyboard Handling =====
function setupKeyboard() {
  hiddenInput.addEventListener('keydown', (e) => {
    // Tab to restart
    if (e.key === 'Tab') {
      e.preventDefault();
      startTest(currentConfig);
      return;
    }

    // Escape to reset (go back to beginning without restarting)
    if (e.key === 'Escape') {
      e.preventDefault();
      engine.startTest(currentConfig);
      return;
    }

    // Handle the keypress
    const handled = engine.handleKeyDown(e.key, e.ctrlKey, e.metaKey);

    // Prevent default for our handled keys
    if (handled || e.key === 'Backspace') {
      e.preventDefault();
    }

    // Clear input value
    (e.target as HTMLTextAreaElement).value = '';
  });

  // Prevent paste
  hiddenInput.addEventListener('paste', (e) => e.preventDefault());
}

// ===== Rendering =====
function renderChars() {
  const chars = engine.getChars();
  const cursorIndex = engine.getCursorIndex();

  let html = '';
  for (let i = 0; i < chars.length; i++) {
    const c = chars[i];
    let className = 'char';

    if (c.correct === true) {
      className += ' correct';
    } else if (c.correct === false) {
      className += ' incorrect';
    } else {
      className += ' upcoming';
    }

    if (c.char === ' ') {
      className += ' space';
      html += `<span class="${className}"> </span>`;
    } else {
      html += `<span class="${className}">${escapeHtml(c.char)}</span>`;
    }
  }

  wordsContainer.innerHTML = html;

  // Position cursor
  updateCursorPosition(cursorIndex);
}

function updateCursorPosition(index: number) {
  const chars = wordsContainer.querySelectorAll('.char');
  if (chars.length === 0) {
    cursorEl.style.left = '0px';
    cursorEl.style.top = '0px';
    return;
  }

  // The cursor is position:absolute inside #text-display, so its containing
  // block is #text-display's padding box. We need to compute positions
  // relative to that, using getBoundingClientRect and subtracting the border.
  const textDisplay = document.getElementById('text-display')!;
  const displayRect = textDisplay.getBoundingClientRect();
  const style = window.getComputedStyle(textDisplay);
  const borderLeft = parseFloat(style.borderLeftWidth) || 0;
  const borderTop = parseFloat(style.borderTopWidth) || 0;

  if (index >= chars.length) {
    // After last character — position cursor at the right edge of the last char
    const lastChar = chars[chars.length - 1] as HTMLElement;
    const lastRect = lastChar.getBoundingClientRect();
    cursorEl.style.left = `${lastRect.right - displayRect.left - borderLeft}px`;
    cursorEl.style.top = `${lastRect.top - displayRect.top - borderTop}px`;
    cursorEl.style.height = `${lastRect.height}px`;
    return;
  }

  const target = chars[index] as HTMLElement;
  const targetRect = target.getBoundingClientRect();

  cursorEl.style.left = `${targetRect.left - displayRect.left - borderLeft}px`;
  cursorEl.style.top = `${targetRect.top - displayRect.top - borderTop}px`;
  cursorEl.style.height = `${targetRect.height}px`;
}

function escapeHtml(text: string): string {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// ===== Stats Update =====
function updateStats(wpm: number, accuracy: number, time: number, chars: string) {
  wpmDisplay.textContent = wpm.toString();
  accuracyDisplay.textContent = accuracy.toString();
  timerDisplay.textContent = time.toFixed(1);
  charDisplay.textContent = chars;

  // Cursor blink during running phase
  if (engine.getPhase() === 'running') {
    cursorEl.classList.add('blink');
  }
}

// ===== Results =====
function showResults(stats: TypingStats) {
  testActive = false;
  resultScreen.classList.remove('hidden');
  cursorEl.classList.remove('blink');

  resultWpm.textContent = stats.wpm.toString();
  resultAccuracy.textContent = `${stats.accuracy}%`;
  resultRaw.textContent = stats.rawWpm.toString();
  resultConsistency.textContent = `${stats.consistency}%`;
  resultTime.textContent = `${stats.time.toFixed(1)}s`;
  resultChars.textContent = `${stats.correctChars}/${stats.totalChars} correct`;
  resultMode.textContent = getModeLabel(stats);

  // Save to history
  saveToHistory(stats);
  renderHistory();

  // Scroll to results
  resultScreen.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// ===== Restart =====
function setupRestart() {
  restartBtn.addEventListener('click', () => {
    startTest(currentConfig);
  });
}

// ===== Sound Toggle =====
function setupSoundToggle() {
  soundToggle.addEventListener('click', () => {
    const enabled = engine.toggleSound();
    soundToggle.classList.toggle('active', enabled);
    soundIndicator.textContent = enabled ? '♪' : '♩';
  });
}

// ===== History =====
function renderHistory() {
  const history = getHistory();

  if (history.length === 0) {
    historyEmpty.style.display = 'block';
    historyChart.style.display = 'none';
    historyList.innerHTML = '';
    return;
  }

  historyEmpty.style.display = 'none';
  historyChart.style.display = 'block';
  drawHistoryChart(history);
  renderHistoryList(history);
}

function drawHistoryChart(history: HistoryEntry[]) {
  const ctx = historyChart.getContext('2d');
  if (!ctx) return;

  const dpr = window.devicePixelRatio || 1;
  const rect = historyChart.getBoundingClientRect();
  const width = rect.width;
  const height = rect.height;

  historyChart.width = width * dpr;
  historyChart.height = height * dpr;
  ctx.scale(dpr, dpr);

  const padding = { top: 10, bottom: 20, left: 10, right: 10 };
  const chartW = width - padding.left - padding.right;
  const chartH = height - padding.top - padding.bottom;

  // Clear
  ctx.clearRect(0, 0, width, height);

  if (history.length === 0) return;

  const maxWpm = Math.max(...history.map((h) => h.wpm), 50);

  // Draw bars
  const barCount = Math.min(history.length, 50);
  const barWidth = Math.max(Math.min(chartW / barCount - 1, 14), 3);
  const gap = (chartW - barWidth * barCount) / (barCount + 1);

  for (let i = 0; i < barCount; i++) {
    const entry = history[i];
    const barH = Math.max((entry.wpm / maxWpm) * chartH, 1);
    const x = padding.left + gap + i * (barWidth + gap);
    const y = padding.top + chartH - barH;

    // Gradient bar
    const gradient = ctx.createLinearGradient(x, y, x, padding.top + chartH);
    const t = entry.accuracy / 100;
    gradient.addColorStop(0, `rgba(34, 211, 238, ${0.3 + t * 0.7})`);
    gradient.addColorStop(1, `rgba(34, 211, 238, ${0.1 + t * 0.4})`);
    ctx.fillStyle = gradient;

    // Draw rounded rect manually
    const r = Math.min(2, barWidth / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + barWidth - r, y);
    ctx.arcTo(x + barWidth, y, x + barWidth, y + r, r);
    ctx.lineTo(x + barWidth, y + barH);
    ctx.lineTo(x, y + barH);
    ctx.lineTo(x, y + r);
    ctx.arcTo(x, y, x + r, y, r);
    ctx.closePath();
    ctx.fill();

    // Label every 5th bar
    if (i % 5 === 0) {
      ctx.fillStyle = '#4a4a6a';
      ctx.font = '9px JetBrains Mono, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(entry.wpm.toString(), x + barWidth / 2, padding.top + chartH + 14);
    }
  }
}

function renderHistoryList(history: HistoryEntry[]) {
  // Show only the 10 most recent
  const recent = history.slice(0, 10);
  historyList.innerHTML = recent
    .map((entry) => {
      const date = new Date(entry.date);
      const timeStr = date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      return `
        <div class="history-item">
          <span class="h-mode">${entry.mode}</span>
          <span class="h-wpm">${entry.wpm} wpm</span>
          <span class="h-acc">${entry.accuracy}%</span>
          <span class="h-time">${timeStr}</span>
        </div>
      `;
    })
    .join('');
}

function setupClearHistory() {
  clearHistoryBtn.addEventListener('click', () => {
    if (confirm('Clear all history?')) {
      clearHistory();
      renderHistory();
    }
  });
}

// Handle window resize for chart
window.addEventListener('resize', () => {
  if (getHistory().length > 0) {
    drawHistoryChart(getHistory());
  }
});

// ===== Start =====
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
