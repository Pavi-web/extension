/**
 * FocusFlow AI – Background Service Worker (Manifest V3)
 * Handles alarms, tab management, and message routing.
 */

'use strict';

/* ─── Install / Update ───────────────────────────────────── */
chrome.runtime.onInstalled.addListener(({ reason }) => {
  if (reason === 'install') {
    console.log('[FocusFlow AI] Extension installed – welcome!');
    initDefaultSettings();
  } else if (reason === 'update') {
    console.log('[FocusFlow AI] Extension updated.');
  }
});

/* ─── Default Settings ───────────────────────────────────── */
function initDefaultSettings() {
  const defaults = {
    profile: {
      name: '',
      email: '',
      university: '',
    },
    session: {
      focusDuration:       25,
      shortBreak:           5,
      longBreak:           15,
      sessionsBeforeLong:   4,
      autoStart:        false,
      soundNotif:        true,
      timerStyle:   'pomodoro',
    },
    blocking: {
      mode:        'session', // 'session' | 'always' | 'schedule'
      blockedSites: ['facebook.com', 'tiktok.com', 'instagram.com'],
      strictMode:  false,
    },
    notifications: {
      sessionReminder: true,
      breakReminder:   true,
      dailySummary:   false,
      streakAlerts:    true,
    },
    appearance: {
      theme:       'dark',
      accentColor: 'purple',
      reduceMotion: false,
    },
    stats: {
      totalSessions:  0,
      totalFocusMs:   0,
      currentStreak:  0,
      longestStreak:  0,
      lastSessionDate: null,
    },
  };

  chrome.storage.local.set({ focusflow: defaults }, () => {
    console.log('[FocusFlow AI] Default settings initialized.');
  });
}

/* ─── Alarm Management ───────────────────────────────────── */
chrome.alarms.onAlarm.addListener(alarm => {
  switch (alarm.name) {
    case 'focusEnd':
      handleFocusEnd();
      break;
    case 'breakEnd':
      handleBreakEnd();
      break;
    case 'dailySummary':
      handleDailySummary();
      break;
  }
});

function handleFocusEnd() {
  // Placeholder: notify user, update stats, start break
  console.log('[FocusFlow AI] Focus session ended.');
}

function handleBreakEnd() {
  // Placeholder: notify user break is over
  console.log('[FocusFlow AI] Break ended.');
}

function handleDailySummary() {
  // Placeholder: compile and display daily stats
  console.log('[FocusFlow AI] Daily summary triggered.');
}

/* ─── Message Router ─────────────────────────────────────── */
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  switch (message.type) {
    case 'START_FOCUS':
      handleStartFocus(message.payload, sendResponse);
      return true;

    case 'STOP_FOCUS':
      handleStopFocus(sendResponse);
      return true;

    case 'GET_STATE':
      getState(sendResponse);
      return true;

    case 'UPDATE_SETTINGS':
      updateSettings(message.payload, sendResponse);
      return true;

    default:
      sendResponse({ error: 'Unknown message type' });
  }
});

/* ─── Focus Session Handlers (stubs) ─────────────────────── */
function handleStartFocus(payload, respond) {
  const duration = payload?.duration ?? 25;
  chrome.alarms.create('focusEnd', { delayInMinutes: duration });
  respond({ success: true, started: Date.now() });
}

function handleStopFocus(respond) {
  chrome.alarms.clear('focusEnd');
  chrome.alarms.clear('breakEnd');
  respond({ success: true });
}

function getState(respond) {
  chrome.storage.local.get('focusflow', data => {
    respond({ state: data.focusflow ?? null });
  });
}

function updateSettings(updates, respond) {
  chrome.storage.local.get('focusflow', data => {
    const current = data.focusflow ?? {};
    const merged  = deepMerge(current, updates);
    chrome.storage.local.set({ focusflow: merged }, () => {
      respond({ success: true });
    });
  });
}

/* ─── Utility ────────────────────────────────────────────── */
function deepMerge(target, source) {
  const out = { ...target };
  for (const key of Object.keys(source)) {
    if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
      out[key] = deepMerge(target[key] ?? {}, source[key]);
    } else {
      out[key] = source[key];
    }
  }
  return out;
}
