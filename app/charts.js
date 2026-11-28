// Hand-drawn SVG charts, built from the household's own figures. No chart
// library, no network: every number in the picture comes from store.js.

import { money } from './format.js';

// Six-month grouped bars: income beside spending for each month.
export function monthlyBars(history) {
  const width = 640;
  const height = 260;
  const padLeft = 46;
  const padBottom = 26;
  const padTop = 14;
  const max = Math.max(...history.flatMap((h) => [h.income, h.spent]));
  const plotH = height - padTop - padBottom;
  const plotW = width - padLeft - 10;
  const slot = plotW / history.length;
  const barW = Math.min(34, (slot - 18) / 2);
  const y = (v) => padTop + plotH - (v / max) * plotH;

  let bars = '';
  history.forEach((h, i) => {
    const cx = padLeft + slot * i + slot / 2;
    bars += `<rect x="${(cx - barW - 3).toFixed(1)}" y="${y(h.income).toFixed(1)}" width="${barW}" height="${(padTop + plotH - y(h.income)).toFixed(1)}" rx="3" fill="#0e5f56"><title>${h.month} income ${money(h.income)}</title></rect>`;
    bars += `<rect x="${(cx + 3).toFixed(1)}" y="${y(h.spent).toFixed(1)}" width="${barW}" height="${(padTop + plotH - y(h.spent)).toFixed(1)}" rx="3" fill="#e8a33d"><title>${h.month} spending ${money(h.spent)}</title></rect>`;
    bars += `<text x="${cx.toFixed(1)}" y="${height - 8}" text-anchor="middle" font-size="12" fill="#4c5b58">${h.month}</text>`;
  });

  const grid = [0.25, 0.5, 0.75, 1].map((f) => {
    const gy = padTop + plotH - f * plotH;
    return `<line x1="${padLeft}" y1="${gy.toFixed(1)}" x2="${width - 10}" y2="${gy.toFixed(1)}" stroke="#e3dac6" stroke-width="1" /><text x="${padLeft - 6}" y="${(gy + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="#4c5b58">${money(Math.round(max * f))}</text>`;
  }).join('');

  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Bar chart of monthly income and spending, June to November 2026">
${grid}
${bars}
</svg>`;
}

// Donut of where this month's money went, by category, biggest slice first.
export function spendingDonut(slices) {
  const total = slices.reduce((s, x) => s + x.amount, 0);
  const size = 240;
  const cx = size / 2;
  const cy = size / 2;
  const r = 82;
  const hole = 52;
  let angle = -Math.PI / 2;
  let paths = '';
  for (const s of slices) {
    if (s.amount <= 0 || total <= 0) continue;
    const frac = s.amount / total;
    const a0 = angle;
    const a1 = angle + frac * Math.PI * 2;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0);
    const y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1);
    const y1 = cy + r * Math.sin(a1);
    paths += `<path d="M ${cx} ${cy} L ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} Z" fill="${s.color}"><title>${s.name}: ${money(s.amount)}</title></path>`;
    angle = a1;
  }
  const center = `<circle cx="${cx}" cy="${cy}" r="${hole}" fill="#fffdf7" />
<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="13" fill="#4c5b58">Spent so far</text>
<text x="${cx}" y="${cy + 18}" text-anchor="middle" font-size="19" font-weight="800" fill="#22302e">${money(total)}</text>`;
  return `<svg viewBox="0 0 ${size} ${size}" width="240" height="240" role="img" aria-label="Donut chart of November spending by category">${paths}${center}</svg>`;
}
