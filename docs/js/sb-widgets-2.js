/* Basic Statistics: calculators for Parts 4 and 5. */
(() => {
  const SB = window.SB, M = SB.M, h = SB.h, s = SB.s;
  const slider = (min, max, step, value, label) => h('input', { type: 'range', min, max, step, value, 'aria-label': label });
  const field = (label, input) => { const f = h('label', { class: 'sb-field' }); const top = h('span', { class: 'sb-field__top' }, `<span>${label}</span>`); const out = h('output'); top.append(out); f.append(top, input); if (input.type === 'range') SB.range(input); return { f, out }; };
  const stat = (label, hero) => { const d = h('div', { class: 'sb-stat' + (hero ? ' sb-stat--hero' : '') }, `<span>${label}</span><b>–</b>`); return { d, set: (v) => { d.lastElementChild.textContent = v; } }; };
  const seg = (items, onPick, current = 0) => { const g = h('div', { class: 'sb-seg', role: 'group' }); items.forEach((label, i) => { const b = h('button', { type: 'button', 'aria-pressed': i === current }, label); b.addEventListener('click', () => { g.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', x === b)); onPick(i); }); g.append(b); }); return g; };
  const hist = (svg, vals, lo, hi, bins, Y0, Y1, cls) => {
    const c = new Array(bins).fill(0), w = (hi - lo) / bins;
    vals.forEach((v) => { const i = Math.floor((v - lo) / w); if (i >= 0 && i < bins) c[i]++; });
    const top = Math.max(1, ...c), X = SB.scale(lo, hi, 30, 580), bw = 550 / bins;
    c.forEach((n, i) => { if (n) s(svg, 'rect', { class: cls, x: X(lo + i * w) + 0.5, y: Y1 + (Y0 - Y1) * (1 - n / top), width: bw - 1, height: (Y0 - Y1) * n / top, rx: 1.5 }); });
    return X;
  };

  /* ---------- Part 4: central limit theorem ---------- */
  SB.widget('clt', () => {
    const POPS = [
      { name: 'Skewed', mu: 2.2, sd: 2.2, draw: () => -2.2 * Math.log(1 - Math.random()) },
      { name: 'Uniform', mu: 5, sd: 10 / Math.sqrt(12), draw: () => 10 * Math.random() },
      { name: 'Two humps', mu: 5, sd: Math.sqrt(0.64 + 6.25), draw: () => (Math.random() < 0.5 ? 2.5 : 7.5) + 0.8 * M.randn(Math.random) },
    ];
    let pop = POPS[0], means = [], busy = 0;
    const n = slider(1, 100, 1, 5, 'Sample size n'), fn = field('Sample size n', n);
    const pick = seg(POPS.map((p) => p.name), (i) => { pop = POPS[i]; clear(); });
    const one = h('button', { type: 'button', class: 'sb-btn' }, SB.icon('play') + 'Draw 1 sample');
    const many = h('button', { type: 'button', class: 'sb-btn sb-btn--primary' }, SB.icon('play') + 'Draw 1,000');
    const reset = h('button', { type: 'button', class: 'sb-btn sb-btn--ghost' }, SB.icon('rotate') + 'Reset');
    const row = h('div', { class: 'sb-hero__meta' }); row.append(one, many, reset);
    const controls = h('div', { class: 'sb-controls' }); controls.append(h('span', { class: 'sb-field__top' }, 'Population'), pick, fn.f, row);
    const cnt = stat('Samples drawn'), mm = stat('Mean of the means'), sdm = stat('SD of the means', true), th = stat('Theory σ / √n');
    const grid = h('div', { class: 'sb-stats' }); grid.append(cnt.d, mm.d, sdm.d, th.d);
    const svg = SB.svg(600, 300, 'Population histogram above, histogram of sample means below');
    const out = h('div', { class: 'sb-controls' }); out.append(grid, svg, h('p', { class: 'sb-note' }, 'Top: the population. Bottom: one bar per sample mean. Raise n and watch the bottom turn into a narrow bell, whatever the top looks like.'));
    const popSample = () => Array.from({ length: 4000 }, pop.draw);
    let popVals = popSample();
    function paint() {
      const N = +n.value; fn.out.textContent = N;
      svg.innerHTML = '';
      s(svg, 'text', { x: 30, y: 14 }, 'population'); s(svg, 'text', { x: 30, y: 152 }, `means of samples of ${N}`);
      hist(svg, popVals, 0, 12, 48, 120, 22, 'bar');
      const X = hist(svg, means, 0, 12, 60, 272, 160, 'bar hi');
      s(svg, 'line', { class: 'mark2', x1: X(pop.mu), x2: X(pop.mu), y1: 20, y2: 272 });
      for (let v = 0; v <= 12; v += 2) s(svg, 'text', { x: X(v), y: 292, 'text-anchor': 'middle' }, v);
      cnt.set(SB.int(means.length));
      mm.set(means.length ? SB.fmt(M.mean(means)) : '–');
      sdm.set(means.length > 1 ? SB.fmt(M.sd(means)) : '–');
      th.set(SB.fmt(pop.sd / Math.sqrt(N)));
    }
    const sample = () => { const N = +n.value; let t = 0; for (let i = 0; i < N; i++) t += pop.draw(); return t / N; };
    function clear() { cancelAnimationFrame(busy); busy = 0; means = []; popVals = popSample(); paint(); }
    one.addEventListener('click', () => { means.push(sample()); paint(); });
    many.addEventListener('click', () => {
      if (SB.reduced()) { for (let i = 0; i < 1000; i++) means.push(sample()); paint(); return; }
      let left = 1000; cancelAnimationFrame(busy);
      const step = () => { for (let i = 0; i < 40 && left > 0; i++, left--) means.push(sample()); paint(); if (left > 0) busy = requestAnimationFrame(step); };
      step();
    });
    reset.addEventListener('click', clear);
    n.addEventListener('input', () => { means = []; paint(); });
    paint();
    return SB.frame('target', 'Try it live: the central limit theorem', 'Draw samples, average each one, and pile up the averages.', [controls, out]);
  });

  /* ---------- Part 4: confidence interval coverage ---------- */
  SB.widget('ci', () => {
    const LV = [0.9, 0.95, 0.99]; let lv = 1;
    const n = slider(3, 100, 1, 20, 'Sample size n'), fn = field('Sample size n', n);
    const pick = seg(['90%', '95%', '99%'], (i) => { lv = i; run(); }, 1);
    const again = h('button', { type: 'button', class: 'sb-btn sb-btn--primary' }, SB.icon('rotate') + 'New 100 samples');
    const controls = h('div', { class: 'sb-controls' }); controls.append(h('span', { class: 'sb-field__top' }, 'Confidence level'), pick, fn.f, again,
      h('p', { class: 'sb-note' }, 'Each line is one study: a sample of n from a population with true mean <strong>50</strong> and SD 10, and its t-interval.'));
    const cov = stat('Intervals that caught 50', true), wid = stat('Average width');
    const grid = h('div', { class: 'sb-stats' }); grid.append(cov.d, wid.d);
    const svg = SB.svg(600, 330, '100 confidence intervals against the true mean');
    const legend = h('div', { class: 'sb-legend' }, '<span><i style="background:var(--color-muted)"></i>caught the true mean</span><span><i class="red"></i>missed</span><span><i class="alt"></i>true mean 50</span>');
    const out = h('div', { class: 'sb-controls' }); out.append(grid, svg, legend);
    function run() {
      const N = +n.value; fn.out.textContent = N;
      const tc = M.tInv(1 - (1 - LV[lv]) / 2, N - 1);
      const X = SB.scale(35, 65, 20, 580);
      svg.innerHTML = '';
      [35, 40, 45, 50, 55, 60, 65].forEach((v) => { s(svg, 'line', { class: 'grid', x1: X(v), x2: X(v), y1: 6, y2: 308 }); s(svg, 'text', { x: X(v), y: 324, 'text-anchor': 'middle' }, v); });
      let hits = 0, wsum = 0;
      for (let i = 0; i < 100; i++) {
        const xs = Array.from({ length: N }, () => 50 + 10 * M.randn(Math.random));
        const m = M.mean(xs), e = tc * M.sd(xs) / Math.sqrt(N), ok = m - e <= 50 && 50 <= m + e;
        hits += ok; wsum += 2 * e;
        s(svg, 'line', { class: ok ? 'ci-hit' : 'ci-miss', x1: X(Math.max(35, m - e)), x2: X(Math.min(65, m + e)), y1: 8 + i * 3, y2: 8 + i * 3 });
      }
      s(svg, 'line', { class: 'mark2', x1: X(50), x2: X(50), y1: 4, y2: 310 });
      cov.set(`${hits} of 100`); wid.set(SB.fmt(wsum / 100));
    }
    n.addEventListener('input', run); again.addEventListener('click', run); run();
    return SB.frame('target', 'Try it live: what “95% confident” means', 'Run 100 studies at once and count how many intervals catch the truth.', [controls, out]);
  });

  /* ---------- Part 5: two-sample t-test ---------- */
  SB.widget('ttest', () => {
    const num = (v, step, label) => h('input', { type: 'number', value: v, step, 'aria-label': label });
    const I = { m1: num(100, 0.1, 'Mean of group A'), s1: num(15, 0.1, 'SD of group A'), n1: num(200, 1, 'Size of group A'), m2: num(104, 0.1, 'Mean of group B'), s2: num(25, 0.1, 'SD of group B'), n2: num(200, 1, 'Size of group B') };
    let welch = true;
    const pick = seg(["Welch's", "Student's (pooled)"], (i) => { welch = i === 0; run(); });
    const tbl = h('table', { class: 'sb-table' });
    tbl.innerHTML = '<thead><tr><th></th><th style="text-align:right">Mean</th><th style="text-align:right">SD</th><th style="text-align:right">n</th></tr></thead>';
    const tb = h('tbody'); [['Group A', 'm1', 's1', 'n1'], ['Group B', 'm2', 's2', 'n2']].forEach(([lab, ...ks]) => { const tr = h('tr', null, `<th>${lab}</th>`); ks.forEach((k) => { const td = h('td'); td.append(I[k]); tr.append(td); }); tb.append(tr); }); tbl.append(tb);
    const wrapT = h('div', { class: 'sb-field' }); wrapT.append(tbl);
    const controls = h('div', { class: 'sb-controls' }); controls.append(pick, wrapT, h('small', { class: 'sb-note' }, 'Defaults are the populations in the book’s example: N(100, 15) against N(104, 25), 200 each.'));
    const T = stat('t statistic'), DF = stat('df'), P = stat('p-value (two-sided)', true), D = stat("Cohen's d"), CI = stat('95% CI for B − A');
    const grid = h('div', { class: 'sb-stats' }); grid.append(P.d, T.d, DF.d, D.d, CI.d);
    const svg = SB.svg(600, 200, 't distribution with the observed t and its two-sided tail areas');
    const verdict = h('p', { class: 'sb-note', 'aria-live': 'polite' });
    const out = h('div', { class: 'sb-controls' }); out.append(grid, svg, verdict);
    Object.values(I).forEach((e) => { e.style.width = '100%'; e.style.minWidth = '4rem'; });
    function run() {
      const v = Object.fromEntries(Object.entries(I).map(([k, e]) => [k, +e.value]));
      if (!(v.n1 >= 2 && v.n2 >= 2 && v.s1 > 0 && v.s2 > 0)) { verdict.textContent = 'Each group needs n of at least 2 and an SD above 0.'; return; }
      const a = v.s1 ** 2 / v.n1, b = v.s2 ** 2 / v.n2, diff = v.m2 - v.m1;
      const sp = Math.sqrt(((v.n1 - 1) * v.s1 ** 2 + (v.n2 - 1) * v.s2 ** 2) / (v.n1 + v.n2 - 2));
      const se = welch ? Math.sqrt(a + b) : sp * Math.sqrt(1 / v.n1 + 1 / v.n2);
      const df = welch ? (a + b) ** 2 / (a * a / (v.n1 - 1) + b * b / (v.n2 - 1)) : v.n1 + v.n2 - 2;
      const t = diff / se, p = 2 * (1 - M.tCdf(Math.abs(t), df)), tc = M.tInv(0.975, df), d = diff / sp;
      T.set(SB.fmt(t, 3)); DF.set(SB.fmt(df, 1)); P.set(SB.p(p)); D.set(SB.fmt(d, 2)); CI.set(`${SB.fmt(diff - tc * se)} to ${SB.fmt(diff + tc * se)}`);
      const size = Math.abs(d) < 0.2 ? 'negligible' : Math.abs(d) < 0.5 ? 'small' : Math.abs(d) < 0.8 ? 'medium' : 'large';
      verdict.innerHTML = p < 0.05
        ? `<strong>Reject H0 at α = 0.05.</strong> The groups differ by ${SB.fmt(diff)} (a ${size} effect). Report the interval, not just the p-value.`
        : `<strong>Fail to reject H0 at α = 0.05.</strong> That is not proof the means are equal: the interval ${SB.fmt(diff - tc * se)} to ${SB.fmt(diff + tc * se)} still allows a difference.`;
      svg.innerHTML = '';
      const lim = Math.max(4, Math.min(12, Math.abs(t) + 1)), X = SB.scale(-lim, lim, 20, 580), Y = SB.scale(0, 0.42, 172, 10);
      const pdf = (x) => Math.exp(M.lgamma((df + 1) / 2) - M.lgamma(df / 2)) / Math.sqrt(df * Math.PI) * (1 + x * x / df) ** (-(df + 1) / 2);
      const T0 = Math.abs(t);
      [[-lim, -T0], [T0, lim]].forEach(([u, w]) => { if (w <= u) return; let d2 = `M${X(u)} 172`; for (let x = u; x <= w; x += (w - u) / 60) d2 += `L${X(x).toFixed(1)} ${Y(pdf(x)).toFixed(1)}`; s(svg, 'path', { class: 'area', d: d2 + `L${X(w)} 172Z` }); });
      let c = ''; for (let x = -lim; x <= lim; x += lim / 100) c += (c ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(pdf(x)).toFixed(1);
      s(svg, 'path', { class: 'main', d: c }); s(svg, 'line', { class: 'axis', x1: 20, x2: 580, y1: 172, y2: 172 });
      s(svg, 'line', { class: 'mark', x1: X(t), x2: X(t), y1: 14, y2: 172 });
      s(svg, 'text', { class: 'label', x: X(t) + (t > 0 ? -6 : 6), y: 26, 'text-anchor': t > 0 ? 'end' : 'start' }, `t = ${SB.fmt(t, 2)}`);
      for (let k = -Math.floor(lim); k <= lim; k += Math.ceil(lim / 4)) s(svg, 'text', { x: X(k), y: 190, 'text-anchor': 'middle' }, k);
    }
    Object.values(I).forEach((e) => e.addEventListener('input', run)); run();
    return SB.frame('flask', 'Try it live: two-sample t-test', 'Enter summary statistics for two groups. The shaded tails are the p-value.', [controls, out]);
  });
})();
