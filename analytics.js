/**
 * FocusFlow AI – Analytics Script
 */

'use strict';

/* ─── Sparklines ─────────────────────────────────────────── */
function renderSparklines() {
  const datasets = {
    'spark-hours':   [3.2, 4.1, 2.8, 5.0, 3.8, 4.5, 4.9],
    'spark-session': [32, 38, 28, 42, 36, 45, 40],
    'spark-score':   [88, 90, 85, 93, 91, 94, 92],
    'spark-dist':    [14, 12, 15, 8, 10, 7, 8],
  };

  Object.entries(datasets).forEach(([id, data]) => {
    const el = document.getElementById(id);
    if (!el) return;
    const max = Math.max(...data);
    data.forEach(v => {
      const bar = document.createElement('div');
      bar.className = 'spark-bar';
      bar.style.height = `${(v / max) * 100}%`;
      el.appendChild(bar);
    });
  });
}

/* ─── Bar Chart ─────────────────────────────────────────── */
function renderBarChart() {
  const chart = document.getElementById('bar-chart');
  if (!chart) return;

  const current  = [4.2, 3.1, 5.0, 2.8, 4.5, 3.8, 4.9];
  const previous = [3.5, 2.6, 4.2, 3.2, 3.8, 2.9, 4.1];
  const maxVal   = Math.max(...current, ...previous);

  current.forEach((val, i) => {
    const group = document.createElement('div');
    group.className = 'bar-group';

    const prev = document.createElement('div');
    prev.className = 'bar bar-prev';
    prev.style.height = `${(previous[i] / maxVal) * 100}%`;
    prev.title = `Last week: ${previous[i]}h`;

    const cur = document.createElement('div');
    cur.className = 'bar bar-current';
    cur.style.height = '0%';
    cur.title = `This week: ${val}h`;

    group.appendChild(prev);
    group.appendChild(cur);
    chart.appendChild(group);

    // Animate in
    setTimeout(() => {
      cur.style.transition = `height ${0.5 + i * 0.07}s cubic-bezier(0.4, 0, 0.2, 1)`;
      cur.style.height = `${(val / maxVal) * 100}%`;
    }, 100);
  });
}

/* ─── Focus Quality ─────────────────────────────────────── */
function renderQualityChart() {
  const grid   = document.getElementById('quality-grid');
  const labels = document.getElementById('quality-labels');
  if (!grid || !labels) return;

  const hours = Array.from({ length: 24 }, (_, i) => i);
  const quality = [0,0,0,0,0,0,20,45,92,98,95,85,60,55,72,80,88,70,50,30,20,10,0,0];
  const colors  = (q) => {
    if (q === 0)  return 'rgba(255,255,255,0.05)';
    if (q < 40)   return 'rgba(245,158,11,0.4)';
    if (q < 70)   return 'rgba(37,99,235,0.5)';
    return 'rgba(124,58,237,0.75)';
  };

  hours.forEach((h, i) => {
    const bar = document.createElement('div');
    bar.className = 'quality-bar';
    bar.style.background = colors(quality[i]);
    bar.style.height = '0%';
    bar.title = `${h}:00 – ${quality[i]}% focus quality`;
    grid.appendChild(bar);

    setTimeout(() => {
      bar.style.transition = `height 0.5s cubic-bezier(0.4,0,0.2,1) ${i * 20}ms`;
      bar.style.height = `${Math.max(quality[i], 4)}%`;
    }, 50);

    const lbl = document.createElement('span');
    lbl.className = 'quality-label';
    lbl.textContent = h % 6 === 0 ? `${h}:00` : '';
    labels.appendChild(lbl);
  });
}

/* ─── Tab Switcher ───────────────────────────────────────── */
function initTabs() {
  document.querySelectorAll('.nav-tab[data-range]').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.nav-tab[data-range]').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      // Placeholder: refresh data per range
    });
  });
}

/* ─── Init ───────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  renderSparklines();
  renderBarChart();
  renderQualityChart();
  initTabs();
});
