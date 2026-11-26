// Plain canvas charts, no library: a donut for the spending split and bars
// for the monthly comparison. Every chart also ships a table beside it, so
// the numbers are readable without the picture.

import { rupiahShort } from './format.js';

const PALETTE = ['#14663f', '#2e8b57', '#d97706', '#2563eb', '#7c3aed', '#db2777', '#0891b2', '#65a30d', '#b45309'];

function setupCanvas(canvas) {
  const ratio = window.devicePixelRatio || 1;
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  const ctx = canvas.getContext('2d');
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  return { ctx, width, height };
}

export function drawDonut(canvas, slices) {
  const { ctx, width, height } = setupCanvas(canvas);
  const total = slices.reduce((sum, s) => sum + s.value, 0);
  if (!total) return;
  const cx = width / 2;
  const cy = height / 2;
  const outer = Math.min(width, height) / 2 - 8;
  const inner = outer * 0.58;
  let angle = -Math.PI / 2;
  slices.forEach((slice, i) => {
    const sweep = (slice.value / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, outer, angle, angle + sweep);
    ctx.closePath();
    ctx.fillStyle = PALETTE[i % PALETTE.length];
    ctx.fill();
    angle += sweep;
  });
  ctx.globalCompositeOperation = 'destination-out';
  ctx.beginPath();
  ctx.arc(cx, cy, inner, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = '#1c2420';
  ctx.font = '700 15px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('Belanja', cx, cy - 10);
  ctx.font = '700 17px system-ui, sans-serif';
  ctx.fillText(rupiahShort(total), cx, cy + 12);
}

export function drawBars(canvas, bars, opts) {
  const { ctx, width, height } = setupCanvas(canvas);
  const padLeft = opts.padLeft ?? 64;
  const padBottom = 28;
  const padTop = 14;
  const plotWidth = width - padLeft - 12;
  const plotHeight = height - padTop - padBottom;
  const max = Math.max(...bars.flatMap((b) => b.values), 1);
  const groupWidth = plotWidth / bars.length;
  const barWidth = Math.min(34, (groupWidth - 16) / bars[0].values.length);

  ctx.font = '12px system-ui, sans-serif';
  ctx.fillStyle = '#5b6660';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  for (let i = 0; i <= 4; i += 1) {
    const value = (max / 4) * i;
    const y = padTop + plotHeight - (plotHeight * value) / max;
    ctx.strokeStyle = '#e5e0d5';
    ctx.beginPath();
    ctx.moveTo(padLeft, y);
    ctx.lineTo(width - 12, y);
    ctx.stroke();
    ctx.fillText(rupiahShort(value), padLeft - 8, y);
  }

  bars.forEach((bar, gi) => {
    const groupX = padLeft + gi * groupWidth;
    bar.values.forEach((value, vi) => {
      const h = (plotHeight * value) / max;
      const x = groupX + (groupWidth - barWidth * bar.values.length) / 2 + vi * barWidth;
      ctx.fillStyle = PALETTE[(vi * 2 + (opts.offset ?? 0)) % PALETTE.length];
      ctx.fillRect(x, padTop + plotHeight - h, barWidth - 2, h);
    });
    ctx.fillStyle = '#1c2420';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText(bar.label, groupX + groupWidth / 2, padTop + plotHeight + 8);
  });
}

export function drawHbars(canvas, rows) {
  const { ctx, width, height } = setupCanvas(canvas);
  const max = Math.max(...rows.map((r) => r.value), 1);
  const rowHeight = height / rows.length;
  ctx.font = '13px system-ui, sans-serif';
  rows.forEach((row, i) => {
    const y = i * rowHeight;
    const barX = 150;
    const barW = width - barX - 90;
    const w = Math.max(2, (barW * row.value) / max);
    ctx.fillStyle = '#1c2420';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(row.label, 4, y + rowHeight / 2);
    ctx.fillStyle = row.color;
    ctx.fillRect(barX, y + rowHeight / 2 - 9, w, 18);
    ctx.fillStyle = '#5b6660';
    ctx.fillText(rupiahShort(row.value), barX + w + 8, y + rowHeight / 2);
  });
}
