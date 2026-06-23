/**
 * FocusFlow AI – Time Utilities
 */

'use strict';

/**
 * Format milliseconds as "Xh Ym" or "Ym Zs"
 * @param {number} ms
 * @returns {string}
 */
export function formatDuration(ms) {
  const totalSec = Math.floor(ms / 1000);
  const h   = Math.floor(totalSec / 3600);
  const m   = Math.floor((totalSec % 3600) / 60);
  const s   = totalSec % 60;

  if (h > 0) return `${h}h ${m}m`;
  if (m > 0) return `${m}m ${s}s`;
  return `${s}s`;
}

/**
 * Format a Date to "HH:MM AM/PM"
 * @param {Date} date
 * @returns {string}
 */
export function formatTime(date) {
  return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
}

/**
 * Format a Date to "Mon, 23 Jun"
 * @param {Date} date
 * @returns {string}
 */
export function formatDate(date) {
  return date.toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short' });
}

/**
 * Get the start of today (midnight) as a timestamp
 * @returns {number}
 */
export function startOfToday() {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}

/**
 * Format a countdown timer as MM:SS
 * @param {number} remainingSeconds
 * @returns {string}
 */
export function formatCountdown(remainingSeconds) {
  const m = Math.floor(remainingSeconds / 60).toString().padStart(2, '0');
  const s = (remainingSeconds % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

/**
 * Calculate streak from a sorted array of ISO date strings
 * @param {string[]} dates - Sorted ascending
 * @returns {number}
 */
export function calculateStreak(dates) {
  if (!dates.length) return 0;
  let streak = 1;
  const sorted = [...dates].sort().reverse(); // most recent first
  for (let i = 0; i < sorted.length - 1; i++) {
    const a = new Date(sorted[i]);
    const b = new Date(sorted[i + 1]);
    a.setHours(0,0,0,0);
    b.setHours(0,0,0,0);
    const diff = (a - b) / (1000 * 60 * 60 * 24);
    if (diff === 1) {
      streak++;
    } else {
      break;
    }
  }
  return streak;
}
