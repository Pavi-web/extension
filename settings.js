/**
 * FocusFlow AI – Settings Script
 */

'use strict';

/* ─── Timer Style Picker ─────────────────────────────────── */
function initTimerStylePicker() {
  document.querySelectorAll('.timer-style-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.timer-style-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });
}

/* ─── Block Mode Picker ──────────────────────────────────── */
function initBlockModePicker() {
  document.querySelectorAll('.block-mode-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.block-mode-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });
}

/* ─── Theme Picker ───────────────────────────────────────── */
function initThemePicker() {
  document.querySelectorAll('.theme-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.theme-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });
}

/* ─── Accent Color Picker ────────────────────────────────── */
function initAccentPicker() {
  document.querySelectorAll('.accent-swatch').forEach(swatch => {
    swatch.addEventListener('click', () => {
      document.querySelectorAll('.accent-swatch').forEach(s => s.classList.remove('active'));
      swatch.classList.add('active');
    });
  });
}

/* ─── Add/Remove Blocked Sites ───────────────────────────── */
function initSiteBlocker() {
  const input   = document.getElementById('add-site-input');
  const addBtn  = document.getElementById('add-site-btn');
  const list    = document.getElementById('blocked-sites-list');

  function addSite() {
    const val = input?.value.trim().toLowerCase().replace(/^https?:\/\//, '');
    if (!val || !list) return;

    const tag = document.createElement('div');
    tag.className = 'blocked-site-tag';
    tag.innerHTML = `<span>${val}</span><button class="remove-site" aria-label="Remove ${val}">×</button>`;
    tag.querySelector('.remove-site').addEventListener('click', () => {
      tag.style.transform = 'scale(0)';
      tag.style.opacity   = '0';
      tag.style.transition = 'all 0.2s ease';
      setTimeout(() => tag.remove(), 200);
    });
    list.appendChild(tag);
    if (input) input.value = '';
  }

  addBtn?.addEventListener('click', addSite);

  input?.addEventListener('keydown', e => {
    if (e.key === 'Enter') addSite();
  });

  // Wire up existing remove buttons
  list?.querySelectorAll('.remove-site').forEach(btn => {
    btn.addEventListener('click', () => {
      const tag = btn.closest('.blocked-site-tag');
      if (tag) {
        tag.style.transform  = 'scale(0)';
        tag.style.opacity    = '0';
        tag.style.transition = 'all 0.2s ease';
        setTimeout(() => tag.remove(), 200);
      }
    });
  });
}

/* ─── Save Button ────────────────────────────────────────── */
function initSaveButton() {
  const btn = document.getElementById('save-btn');
  if (!btn) return;

  btn.addEventListener('click', () => {
    const original = btn.innerHTML;
    btn.innerHTML = `
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="20 6 9 17 4 12"/>
      </svg>
      Saved!
    `;
    btn.style.background = 'linear-gradient(135deg, #10b981, #06b6d4)';
    setTimeout(() => {
      btn.innerHTML = original;
      btn.style.background = '';
    }, 2000);
  });
}

/* ─── Danger Zone Buttons ────────────────────────────────── */
function initDangerButtons() {
  document.getElementById('reset-data-btn')?.addEventListener('click', () => {
    // Placeholder confirmation
  });
  document.getElementById('clear-stats-btn')?.addEventListener('click', () => {
    // Placeholder confirmation
  });
}

/* ─── Init ───────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initTimerStylePicker();
  initBlockModePicker();
  initThemePicker();
  initAccentPicker();
  initSiteBlocker();
  initSaveButton();
  initDangerButtons();
});
