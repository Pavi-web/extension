/**
 * FocusFlow AI – Content Script
 * Injected into every page. Handles distraction detection
 * and blocking overlay rendering.
 */

'use strict';

/* ─── State ──────────────────────────────────────────────── */
let isBlocking = false;
let blockedSites = [];
let currentHostname = '';

/* ─── Init ───────────────────────────────────────────────── */
(function init() {
  currentHostname = window.location.hostname.replace(/^www\./, '');
  loadSettingsAndCheck();

  // Listen for messages from background
  chrome.runtime.onMessage.addListener((msg) => {
    if (msg.type === 'BLOCK_UPDATED') {
      blockedSites = msg.payload.sites ?? [];
      isBlocking   = msg.payload.active ?? false;
      checkCurrentSite();
    }
  });
})();

/* ─── Load Settings ──────────────────────────────────────── */
function loadSettingsAndCheck() {
  chrome.storage.local.get('focusflow', (data) => {
    const settings = data?.focusflow;
    if (!settings) return;
    blockedSites = settings.blocking?.blockedSites ?? [];
    isBlocking   = false; // Placeholder: set based on active session state
    checkCurrentSite();
  });
}

/* ─── Site Check ─────────────────────────────────────────── */
function checkCurrentSite() {
  const isBlocked = blockedSites.some(site => {
    const clean = site.replace(/^www\./, '');
    return currentHostname === clean || currentHostname.endsWith(`.${clean}`);
  });

  if (isBlocked && isBlocking) {
    showBlockOverlay();
  }
}

/* ─── Blocking Overlay ───────────────────────────────────── */
function showBlockOverlay() {
  if (document.getElementById('focusflow-overlay')) return;

  const overlay = document.createElement('div');
  overlay.id = 'focusflow-overlay';

  Object.assign(overlay.style, {
    position:        'fixed',
    inset:           '0',
    zIndex:          '2147483647',
    background:      'rgba(10, 10, 15, 0.97)',
    display:         'flex',
    alignItems:      'center',
    justifyContent:  'center',
    flexDirection:   'column',
    fontFamily:      "'Inter', sans-serif",
    backdropFilter:  'blur(20px)',
  });

  overlay.innerHTML = `
    <div style="text-align:center;max-width:400px;padding:40px">
      <div style="font-size:56px;margin-bottom:16px">🎯</div>
      <div style="font-size:28px;font-weight:800;color:#fff;margin-bottom:8px;font-family:'Plus Jakarta Sans',sans-serif">
        Stay Focused!
      </div>
      <div style="font-size:16px;color:rgba(255,255,255,0.5);margin-bottom:8px">
        <strong style="color:rgba(255,255,255,0.8)">${currentHostname}</strong> is blocked during your focus session.
      </div>
      <div style="font-size:14px;color:rgba(255,255,255,0.35);margin-bottom:32px">
        You're doing great. Keep going!
      </div>
      <div style="display:flex;gap:12px;justify-content:center">
        <button id="ff-go-back" style="
          padding:12px 24px;
          background:linear-gradient(135deg,#7c3aed,#2563eb);
          border:none;border-radius:14px;color:#fff;
          font-size:14px;font-weight:700;cursor:pointer;
          font-family:'Inter',sans-serif;
          box-shadow:0 0 24px rgba(124,58,237,0.4);
        ">← Go Back</button>
        <button id="ff-close-tab" style="
          padding:12px 24px;
          background:rgba(255,255,255,0.06);
          border:1px solid rgba(255,255,255,0.1);border-radius:14px;color:rgba(255,255,255,0.7);
          font-size:14px;font-weight:600;cursor:pointer;
          font-family:'Inter',sans-serif;
        ">Close Tab</button>
      </div>
    </div>
  `;

  document.body.appendChild(overlay);

  document.getElementById('ff-go-back')?.addEventListener('click', () => {
    history.back();
  });
  document.getElementById('ff-close-tab')?.addEventListener('click', () => {
    window.close();
  });
}
