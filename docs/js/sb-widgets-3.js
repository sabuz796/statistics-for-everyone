/* Basic Statistics: calculators for Parts 6 and 7. */
(() => {
  const SB = window.SB, M = SB.M, h = SB.h, s = SB.s;
  const stat = (label, hero) => { const d = h('div', { class: 'sb-stat' + (hero ? ' sb-stat--hero' : '') }, `<span>${label}</span><b>–</b>`); return { d, set: (v) => { d.lastElementChild.textContent = v; } }; };
  const btn = (icon, text, cls) => h('button', { type: 'button', class: 'sb-btn ' + (cls || '') }, SB.icon(icon) + text);

  /* ---------- Part 6: least squares playground ---------- */
  SB.widget('regression', () => {
    const START = [[1, 1.9], [2, 2.4], [3, 3.6], [4, 3.9], [5, 5.1], [6, 5.4], [7, 6.8], [8, 7.1], [9, 8.2]];
    let pts = START.map((p) => p.slice()), showRes = true, drag = -1;
    const W = 600, H = 340, X = SB.scale(0, 10, 40, 585), Y = SB.scale(0, 10, 315, 12), iX = SB.scale(40, 585, 0, 10), iY = SB.scale(315, 12, 0, 10);
    const svg = SB.svg(W, H, 'Scatter plot with least-squares line; click to add points, drag to move them');
    svg.style.cursor = 'crosshair';
    const sl = stat('Slope b1'), ic = stat('Intercept b0'), r = stat('Correlation r'), r2 = stat('R²', true), n = stat('Points n');
    const grid = h('div', { class: 'sb-stats' }); grid.append(r2.d, sl.d, ic.d, r.d, n.d);
    const resT = btn('list', 'Residuals: on'), outl = btn('alert', 'Add an outlier'), reset = btn('rotate', 'Reset', 'sb-btn--ghost'), clear = btn('rotate', 'Clear', 'sb-btn--ghost');
    const row = h('div', { class: 'sb-hero__meta' }); row.append(resT, outl, reset, clear);
    const note = h('p', { class: 'sb-note', 'aria-live': 'polite' });
    const body = h('div', { class: 'sb-controls' }); body.append(row, svg, grid, note, h('p', { class: 'sb-note' }, '<strong>Click</strong> empty space to add a point, <strong>drag</strong> a point to move it, <strong>double-click</strong> a point to remove it.'));
    function fit() {
      if (pts.length < 2) return null;
      const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), mx = M.mean(xs), my = M.mean(ys);
      let sxy = 0, sxx = 0, syy = 0; pts.forEach(([x, y]) => { sxy += (x - mx) * (y - my); sxx += (x - mx) ** 2; syy += (y - my) ** 2; });
      if (!sxx) return null;
      const b1 = sxy / sxx, b0 = my - b1 * mx, rr = syy ? sxy / Math.sqrt(sxx * syy) : 0;
      return { b0, b1, r: rr };
    }
    function paint() {
      svg.innerHTML = '';
      for (let v = 0; v <= 10; v += 2) { s(svg, 'line', { class: 'grid', x1: X(v), x2: X(v), y1: 12, y2: 315 }); s(svg, 'line', { class: 'grid', x1: 40, x2: 585, y1: Y(v), y2: Y(v) }); s(svg, 'text', { x: X(v), y: 332, 'text-anchor': 'middle' }, v); s(svg, 'text', { x: 32, y: Y(v) + 4, 'text-anchor': 'end' }, v); }
      const f = fit();
      if (f) {
        const y0 = f.b0, y10 = f.b0 + 10 * f.b1;
        s(svg, 'line', { class: 'main', x1: X(0), y1: Y(y0), x2: X(10), y2: Y(y10) });
        if (showRes) pts.forEach(([x, y]) => s(svg, 'line', { class: 'resid', x1: X(x), x2: X(x), y1: Y(y), y2: Y(f.b0 + f.b1 * x) }));
        sl.set(SB.fmt(f.b1, 3)); ic.set(SB.fmt(f.b0, 3)); r.set(SB.fmt(f.r, 3)); r2.set(SB.fmt(f.r * f.r, 3));
        note.innerHTML = `ŷ = ${SB.fmt(f.b0, 2)} ${f.b1 < 0 ? '−' : '+'} ${SB.fmt(Math.abs(f.b1), 2)}·x. The line makes the <strong>sum of squared residuals</strong> (the dashed red gaps) as small as possible: ${SB.fmt(pts.reduce((a, [x, y]) => a + (y - f.b0 - f.b1 * x) ** 2, 0), 2)}.`;
      } else { [sl, ic, r, r2].forEach((x) => x.set('–')); note.textContent = 'Add at least two points with different x values.'; }
      n.set(String(pts.length));
      pts.forEach(([x, y], i) => { const c = s(svg, 'circle', { class: 'pt', cx: X(x), cy: Y(y), r: 6 }); c.dataset.i = i; });
    }
    const pos = (e) => { const b = svg.getBoundingClientRect(); const px = (e.clientX - b.left) * W / b.width, py = (e.clientY - b.top) * H / b.height; return [Math.min(10, Math.max(0, iX(px))), Math.min(10, Math.max(0, iY(py)))]; };
    svg.addEventListener('pointerdown', (e) => {
      const i = e.target.dataset && e.target.dataset.i;
      if (i != null) { drag = +i; svg.setPointerCapture(e.pointerId); return; }
      pts.push(pos(e)); paint();
    });
    svg.addEventListener('pointermove', (e) => { if (drag < 0) return; pts[drag] = pos(e); paint(); });
    svg.addEventListener('pointerup', () => { drag = -1; });
    svg.addEventListener('dblclick', (e) => { const i = e.target.dataset && e.target.dataset.i; if (i != null) { pts.splice(+i, 1); paint(); } });
    resT.addEventListener('click', () => { showRes = !showRes; resT.lastChild.textContent = 'Residuals: ' + (showRes ? 'on' : 'off'); paint(); });
    outl.addEventListener('click', () => { pts.push([9.5, 1]); paint(); });
    reset.addEventListener('click', () => { pts = START.map((p) => p.slice()); paint(); });
    clear.addEventListener('click', () => { pts = []; paint(); });
    paint();
    return SB.frame('trend', 'Try it live: least squares', 'Move the points and watch the best-fit line, R² and the residuals respond.', [body], true);
  });

  /* ---------- Part 7: robust statistics ---------- */
  SB.widget('robust', () => {
    const BASE = [30, 35, 38, 40, 42, 45, 47, 50, 52];
    const x = h('input', { type: 'range', min: 0, max: 2000, step: 5, value: 55, 'aria-label': 'Value of the last data point' });
    SB.range(x);
    const f = h('label', { class: 'sb-field' }); const top = h('span', { class: 'sb-field__top' }, '<span>The tenth value</span>'); const o = h('output'); top.append(o); f.append(top, x, h('small', null, 'Nine fixed values from 30 to 52. Drag the tenth one as far as you like.'));
    const ms = [['Mean', (a) => M.mean(a)], ['Median', (a) => M.median(a)], ['10% trimmed mean', (a) => { const sAr = [...a].sort((p, q) => p - q), k = Math.floor(a.length * 0.1); return M.mean(sAr.slice(k, a.length - k)); }], ['SD', (a) => M.sd(a)], ['MAD', (a) => { const m = M.median(a); return M.median(a.map((v) => Math.abs(v - m))); }], ['IQR', (a) => M.quantile(a, 0.75) - M.quantile(a, 0.25)]];
    const S = ms.map(([l]) => stat(l));
    const grid = h('div', { class: 'sb-stats' }); grid.append(...S.map((q) => q.d));
    const svg = SB.svg(600, 120, 'The ten values with the mean and median marked');
    const legend = h('div', { class: 'sb-legend' }, '<span><i class="red"></i>mean</span><span><i class="alt"></i>median</span>');
    const body = h('div', { class: 'sb-controls' }); body.append(f, grid, svg, legend);
    function run() {
      const a = [...BASE, +x.value]; o.textContent = x.value;
      ms.forEach(([, fn], i) => S[i].set(SB.fmt(fn(a), 1)));
      svg.innerHTML = '';
      const mx = Math.max(100, +x.value) * 1.04, X = SB.scale(0, mx, 20, 580);
      for (let i = 0; i <= 4; i++) { const v = mx * i / 4; s(svg, 'line', { class: 'grid', x1: X(v), x2: X(v), y1: 10, y2: 92 }); s(svg, 'text', { x: X(v), y: 110, 'text-anchor': 'middle' }, Math.round(v)); }
      s(svg, 'line', { class: 'mark', x1: X(M.mean(a)), x2: X(M.mean(a)), y1: 14, y2: 92 });
      s(svg, 'line', { class: 'mark2', x1: X(M.median(a)), x2: X(M.median(a)), y1: 30, y2: 92 });
      a.forEach((v, i) => s(svg, 'circle', { class: 'pt' + (i === 9 ? ' out' : ''), cx: X(v), cy: 66 - (i % 3) * 9, r: 5 }));
    }
    x.addEventListener('input', run); run();
    return SB.frame('wrench', 'Try it live: the breakdown point', 'One value goes wild. Which summaries hold?', [body], true);
  });

  /* ---------- Part 7: bootstrap ---------- */
  SB.widget('bootstrap', () => {
    const ta = h('textarea', { rows: 2, 'aria-label': 'Your sample', spellcheck: 'false' });
    ta.value = '45, 50, 52, 53, 55, 55, 58, 60, 65, 72';
    const f = h('label', { class: 'sb-field' }, '<span class="sb-field__top"><span>Your sample</span></span>'); f.append(ta);
    let which = 0;
    const g = h('div', { class: 'sb-seg', role: 'group' });
    ['Mean', 'Median'].forEach((l, i) => { const b = h('button', { type: 'button', 'aria-pressed': i === 0 }, l); b.addEventListener('click', () => { g.querySelectorAll('button').forEach((q) => q.setAttribute('aria-pressed', q === b)); which = i; run(); }); g.append(b); });
    const go = btn('rotate', 'Resample 2,000 times', 'sb-btn--primary');
    const controls = h('div', { class: 'sb-controls' }); controls.append(f, g, go, h('p', { class: 'sb-note' }, 'Each resample draws n values <strong>with replacement</strong> from your sample and recomputes the statistic.'));
    const est = stat('Estimate', true), se = stat('Bootstrap SE'), ci = stat('95% percentile CI');
    const grid = h('div', { class: 'sb-stats' }); grid.append(est.d, se.d, ci.d);
    const svg = SB.svg(600, 200, 'Histogram of bootstrap estimates with the 95% interval marked');
    const out = h('div', { class: 'sb-controls' }); out.append(grid, svg);
    function run() {
      const xs = ta.value.split(/[\s,;]+/).map(Number).filter((v) => ta.value.trim() && Number.isFinite(v));
      svg.innerHTML = '';
      if (xs.length < 3) { [est, se, ci].forEach((q) => q.set('–')); return; }
      const fn = which ? M.median : M.mean, B = 2000, bs = [];
      for (let b = 0; b < B; b++) { const r = []; for (let i = 0; i < xs.length; i++) r.push(xs[Math.floor(Math.random() * xs.length)]); bs.push(fn(r)); }
      const lo = M.quantile(bs, 0.025), hi = M.quantile(bs, 0.975);
      est.set(SB.fmt(fn(xs))); se.set(SB.fmt(M.sd(bs))); ci.set(`${SB.fmt(lo)} to ${SB.fmt(hi)}`);
      const a = Math.min(...bs), z = Math.max(...bs), pad = (z - a || 1) * 0.05, L = a - pad, R = z + pad, bins = 40, c = new Array(bins).fill(0);
      bs.forEach((v) => { c[Math.min(bins - 1, Math.floor((v - L) / (R - L) * bins))]++; });
      const X = SB.scale(L, R, 30, 580), Y = SB.scale(0, Math.max(...c), 170, 12), bw = 550 / bins;
      c.forEach((n, i) => { const mid = L + (i + 0.5) * (R - L) / bins; if (n) s(svg, 'rect', { class: 'bar' + (mid >= lo && mid <= hi ? ' hi' : ''), x: 30 + i * bw + 0.5, y: Y(n), width: bw - 1, height: 170 - Y(n), rx: 1.5 }); });
      [lo, hi].forEach((v) => s(svg, 'line', { class: 'mark', x1: X(v), x2: X(v), y1: 8, y2: 170 }));
      for (let i = 0; i <= 4; i++) { const v = L + (R - L) * i / 4; s(svg, 'text', { x: X(v), y: 188, 'text-anchor': 'middle' }, SB.fmt(v, 1)); }
    }
    go.addEventListener('click', run); ta.addEventListener('change', run); run();
    return SB.frame('rotate', 'Try it live: the bootstrap', 'No formula needed: resample your own data to see how much an estimate wobbles.', [controls, out]);
  });
})();
