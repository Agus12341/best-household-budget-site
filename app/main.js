// Ruang Anggaran: hash router and page rendering. Each route renders its
// page into #app, then runs that page's wiring (planner, months, goals or
// the dashboard charts). window.__shotReady is false while a page renders
// and true once it is on screen, so a screenshot script knows when to capture.

import { CATEGORIES } from './data.js';
import { dashboard, planner, monthly, goalsPage, examples, guide, missing, nav } from './views.js';
import { drawDonut } from './charts.js';
import { initPlanner } from './planner.js';
import { initMonths } from './months.js';
import { initGoals } from './goals.js';

const app = document.getElementById('app');
const headerNav = document.getElementById('site-nav');

const ROUTES = {
  '/': { title: 'Ruang Anggaran - Anggaran keluarga dalam rupiah', render: dashboard, init: initDashboard },
  '/perencana': { title: 'Perencana anggaran | Ruang Anggaran', render: planner, init: initPlanner },
  '/bulanan': { title: 'Enam bulan terakhir | Ruang Anggaran', render: monthly, init: initMonths },
  '/tabungan': { title: 'Target tabungan | Ruang Anggaran', render: goalsPage, init: initGoals },
  '/contoh': { title: 'Contoh anggaran tiga keluarga | Ruang Anggaran', render: examples, init: null },
  '/panduan': { title: 'Panduan singkat | Ruang Anggaran', render: guide, init: initGuide },
};

function initDashboard() {
  const canvas = document.getElementById('donut');
  if (canvas) {
    drawDonut(canvas, CATEGORIES.filter((c) => c.bucket !== 'save').map((c) => ({ value: c.amount })));
  }
}

function initGuide() {
  const count = document.getElementById('tip-count');
  const boxes = document.querySelectorAll('.tip-check');
  function update() {
    const done = [...boxes].filter((b) => b.checked).length;
    count.textContent = done + ' dari 5 kebiasaan dicentang.';
  }
  boxes.forEach((b) => b.addEventListener('change', update));
  update();
}

function route() {
  window.__shotReady = false;
  const hash = location.hash.replace(/^#/, '') || '/';
  const page = ROUTES[hash] || null;
  headerNav.innerHTML = nav(page ? hash : '/');
  document.title = page ? page.title : 'Halaman tidak ada | Ruang Anggaran';
  app.innerHTML = page ? page.render() : missing();
  if (page && page.init) page.init();
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', route);
route();
