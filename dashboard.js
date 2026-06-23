/**
 * FocusFlow AI – Dashboard Script
 */

'use strict';

/* ─── Heatmap Generation ─────────────────────────────────── */
function renderHeatmap() {
  const grid = document.getElementById('heatmap-grid');
  if (!grid) return;

  const levels = [0, 0, 1, 0, 2, 1, 3, 4, 2, 1, 0, 3, 4, 2, 1, 0, 2, 3, 4, 1, 0, 2, 3, 4, 2, 1, 3, 4,
                  0, 1, 2, 3, 0, 1, 2, 4, 3, 0, 1, 2, 3, 4, 0, 1, 2, 3, 4, 1, 0, 2, 3, 4, 1, 2, 0, 3];

  const days  = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const hours = ['2h', '1h', '4h', '3h', '5h', '2h', '0h', '3h', '4h', '5h', '3h', '2h', '4h', '5h',
                 '3h', '0h', '2h', '3h', '5h', '4h', '0h', '2h', '3h', '5h', '3h', '4h', '3h', '5h'];

  for (let i = 0; i < 28; i++) {
    const cell = document.createElement('div');
    const level = levels[i] ?? Math.floor(Math.random() * 5);
    cell.className = 'heatmap-cell';
    cell.dataset.level = level;
    cell.title = `${days[i % 7]} – ${hours[i] ?? '0h'} focused`;
    grid.appendChild(cell);
  }
}

/* ─── Session Animation ─────────────────────────────────── */
function initSessionHover() {
  document.querySelectorAll('.session-item').forEach(item => {
    item.addEventListener('mouseenter', () => {
      item.style.transform = 'translateX(4px)';
    });
    item.addEventListener('mouseleave', () => {
      item.style.transform = '';
    });
  });
}

/* ─── New Session Button ─────────────────────────────────── */
function initNewSessionBtn() {
  const btn = document.getElementById('new-session-btn');
  if (!btn) return;
  btn.addEventListener('click', () => {
    // Placeholder
  });
}

/* ─── Init ───────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  renderHeatmap();
  initSessionHover();
  initNewSessionBtn();
});
