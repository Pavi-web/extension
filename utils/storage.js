/**
 * FocusFlow AI – Storage Utilities
 * Typed wrappers around chrome.storage.local
 */

'use strict';

const STORAGE_KEY = 'focusflow';

/**
 * Get the full FocusFlow state object.
 * @returns {Promise<object>}
 */
export async function getState() {
  return new Promise(resolve => {
    chrome.storage.local.get(STORAGE_KEY, data => {
      resolve(data[STORAGE_KEY] ?? {});
    });
  });
}

/**
 * Update a nested key in state (shallow merge at root level).
 * @param {string} section  - Top-level key (e.g. 'session', 'blocking')
 * @param {object} updates  - Fields to merge into that section
 * @returns {Promise<void>}
 */
export async function updateSection(section, updates) {
  const state = await getState();
  const merged = {
    ...state,
    [section]: {
      ...(state[section] ?? {}),
      ...updates,
    },
  };
  return new Promise(resolve => {
    chrome.storage.local.set({ [STORAGE_KEY]: merged }, resolve);
  });
}

/**
 * Reset state to defaults.
 * @returns {Promise<void>}
 */
export async function clearState() {
  return new Promise(resolve => {
    chrome.storage.local.remove(STORAGE_KEY, resolve);
  });
}

/**
 * Subscribe to storage changes.
 * @param {function} callback - Called with (newState) whenever storage changes
 * @returns {function} Unsubscribe function
 */
export function onStateChange(callback) {
  const listener = (changes, area) => {
    if (area === 'local' && changes[STORAGE_KEY]) {
      callback(changes[STORAGE_KEY].newValue);
    }
  };
  chrome.storage.onChanged.addListener(listener);
  return () => chrome.storage.onChanged.removeListener(listener);
}
