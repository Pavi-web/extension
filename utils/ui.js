/**
 * FocusFlow AI – DOM & UI Utilities
 */

'use strict';

/* ─── Selectors ──────────────────────────────────────────── */
export const $ = (sel, ctx = document) => ctx.querySelector(sel);
export const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

/* ─── Ripple Effect ──────────────────────────────────────── */
export function addRipple(element, event) {
  const rect = element.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);

  const x = event ? event.clientX - rect.left - size / 2 : rect.width / 2 - size / 2;
  const y = event ? event.clientY - rect.top  - size / 2 : rect.height / 2 - size / 2;

  const ripple = document.createElement('span');
  Object.assign(ripple.style, {
    position:     'absolute',
    width:        `${size}px`,
    height:       `${size}px`,
    left:         `${x}px`,
    top:          `${y}px`,
    background:   'rgba(255,255,255,0.14)',
    borderRadius: '50%',
    transform:    'scale(0)',
    animation:    'ff-ripple 0.55s ease-out forwards',
    pointerEvents:'none',
  });

  if (!document.getElementById('ff-ripple-style')) {
    const style = document.createElement('style');
    style.id = 'ff-ripple-style';
    style.textContent = '@keyframes ff-ripple { to { transform: scale(3); opacity: 0; } }';
    document.head.appendChild(style);
  }

  element.style.position = 'relative';
  element.style.overflow = 'hidden';
  element.appendChild(ripple);
  setTimeout(() => ripple.remove(), 600);
}

/* ─── Toast Notification ─────────────────────────────────── */
export function showToast(message, type = 'default', duration = 3000) {
  let container = document.getElementById('ff-toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'ff-toast-container';
    Object.assign(container.style, {
      position:   'fixed',
      bottom:     '24px',
      right:      '24px',
      zIndex:     '9999',
      display:    'flex',
      flexDirection: 'column',
      gap:        '10px',
      pointerEvents: 'none',
    });
    document.body.appendChild(container);
  }

  const colors = {
    default: '#7c3aed',
    success: '#10b981',
    warning: '#f59e0b',
    error:   '#ef4444',
  };

  const toast = document.createElement('div');
  Object.assign(toast.style, {
    padding:      '12px 18px',
    background:   'rgba(15, 15, 30, 0.92)',
    border:       `1px solid ${colors[type]}40`,
    borderLeft:   `3px solid ${colors[type]}`,
    borderRadius: '12px',
    color:        '#fff',
    fontSize:     '13px',
    fontFamily:   "'Inter', sans-serif",
    fontWeight:   '500',
    backdropFilter: 'blur(16px)',
    boxShadow:    '0 8px 32px rgba(0,0,0,0.5)',
    transform:    'translateX(120%)',
    transition:   'transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
    pointerEvents:'auto',
  });
  toast.textContent = message;
  container.appendChild(toast);

  requestAnimationFrame(() => {
    toast.style.transform = 'translateX(0)';
  });

  setTimeout(() => {
    toast.style.transform = 'translateX(120%)';
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

/* ─── Animate Elements in View ───────────────────────────── */
export function animateOnScroll(selector = '.animate-on-scroll') {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-fade-in-up');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll(selector).forEach(el => observer.observe(el));
}

/* ─── Debounce ───────────────────────────────────────────── */
export function debounce(fn, delay = 300) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

/* ─── Clamp ──────────────────────────────────────────────── */
export const clamp = (value, min, max) => Math.min(Math.max(value, min), max);
