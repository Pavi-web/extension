/**
 * FocusFlow AI – Popup Script
 * Handles popup UI interactions and navigation
 */

'use strict';

/* ─── DOM Helpers ─────────────────────────────────────────── */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

/* ─── Navigation ─────────────────────────────────────────── */
function initNavigation() {
  $$('.nav-item').forEach(btn => {
    btn.addEventListener('click', () => {
      const page = btn.dataset.page;
      if (!page) return;

      // Ripple effect
      addRipple(btn);

      // Short delay then open tab
      setTimeout(() => {
        chrome.tabs.create({ url: chrome.runtime.getURL(page) });
      }, 150);
    });
  });
}

/* ─── Start Focus Button ─────────────────────────────────── */
function initFocusButton() {
  const btn = $('#start-focus-btn');
  if (!btn) return;

  btn.addEventListener('click', () => {
    addRipple(btn);
    btn.disabled = true;
    btn.innerHTML = `
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="animation:spin 1s linear infinite">
        <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
      </svg>
      Starting session…
    `;

    // Placeholder: restore after timeout (no real logic yet)
    setTimeout(() => {
      btn.disabled = false;
      btn.innerHTML = `
        <span class="focus-btn-icon">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <polygon points="5 3 19 12 5 21 5 3"/>
          </svg>
        </span>
        Start Focus Session
        <span class="focus-btn-tag">25 min</span>
      `;
    }, 2000);
  });
}

/* ─── Ripple Effect ──────────────────────────────────────── */
function addRipple(element) {
  const ripple = document.createElement('span');
  const rect = element.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);

  Object.assign(ripple.style, {
    position: 'absolute',
    width:  `${size}px`,
    height: `${size}px`,
    left:   `${rect.width  / 2 - size / 2}px`,
    top:    `${rect.height / 2 - size / 2}px`,
    background: 'rgba(255,255,255,0.15)',
    borderRadius: '50%',
    transform: 'scale(0)',
    animation: 'ripple-out 0.55s ease-out forwards',
    pointerEvents: 'none',
  });

  if (!document.getElementById('ripple-style')) {
    const style = document.createElement('style');
    style.id = 'ripple-style';
    style.textContent = `
      @keyframes ripple-out {
        to { transform: scale(2.5); opacity: 0; }
      }
    `;
    document.head.appendChild(style);
  }

  element.style.position = 'relative';
  element.style.overflow = 'hidden';
  element.appendChild(ripple);
  setTimeout(() => ripple.remove(), 600);
}

/* ─── Animate Ring on Load ───────────────────────────────── */
function animateRing() {
  const ring = $('.ring-progress');
  if (!ring) return;

  // Start from full dashoffset (no progress), animate to target
  const circumference = 314;
  const progress = 0.65; // 65%
  const targetOffset = circumference * (1 - progress);

  ring.style.strokeDashoffset = circumference;
  ring.style.transition = 'none';

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      ring.style.transition = 'stroke-dashoffset 1.4s cubic-bezier(0.4, 0, 0.2, 1)';
      ring.style.strokeDashoffset = targetOffset;
    });
  });
}

/* ─── Stagger Card Animations ────────────────────────────── */
function initAnimations() {
  const animated = $$('.animate-fade-in-up');
  animated.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(14px)';
    setTimeout(() => {
      el.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }, i * 60);
  });
}

/* ─── Topbar Buttons ─────────────────────────────────────── */
function initTopbar() {
  const notifBtn = $('#notif-btn');
  const moreBtn  = $('#more-btn');

  notifBtn?.addEventListener('click', () => {
    addRipple(notifBtn);
    // Placeholder notification handler
  });

  moreBtn?.addEventListener('click', () => {
    addRipple(moreBtn);
    // Placeholder menu handler
  });
}

/* ─── Init ───────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initAnimations();
  animateRing();
  initNavigation();
  initFocusButton();
  initTopbar();
});
