/* Basic Statistics: calculators for Parts 1 to 3. */
(() => {
  const SB = window.SB, M = SB.M, h = SB.h, s = SB.s;

  const field = (label, input, note) => {
    const f = h('label', { class: 'sb-field' });
    const top = h('span', { class: 'sb-field__top' }, `<span>${label}</span>`);
    const out = h('output'); top.append(out); f.append(top, input);
    if (note) f.append(h('small', null, note));
    if (input.type === 'range') SB.range(input);
    return { f, out };
  };
  const slider = (min, max, step, value, label) => h('input', { type: 'range', min, max, step, value, 'aria-label': label });
  const seg = (items, onPick, current = 0) => {
    const g = h('div', { class: 'sb-seg', role: 'group' });
    items.forEach(([label], i) => {
      const b = h('button', { type: 'button', 'aria-pressed': i === current }, label);
      b.addEventListener('click', () => { g.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', x === b)); onPick(i); });
      g.append(b);
    });
    return g;
  };
  const stat = (label, hero) => { const d = h('div', { class: 'sb-stat' + (hero ? ' sb-stat--hero' : '') }, `<span>${label}</span><b>–</b>`); return { d, set: (v) => { d.lastElementChild.textContent = v; } }; };

  /* ---------- Part 1: describe a column ---------- */
  SB.widget('describe', () => {
    const PRESETS = [
      ['Class marks', '45, 50, 52, 53, 55, 55, 58, 60, 65, 72'],
      ['Delivery times', '22, 25, 24, 23, 95'],
      ['Salaries (k)', '30, 35, 40, 45, 2000'],
    ];
    const ta = h('textarea', { rows: 3, 'aria-label': 'Numbers, separated by commas or spaces', spellcheck: 'false' });
    ta.value = PRESETS[0][1];
    const tf = field('Your numbers', ta, 'Separate with commas or spaces. Edit freely.');
    const pick = seg(PRESETS, (i) => { ta.value = PRESETS[i][1]; run(); });
    const S = ['n', 'Mean', 'Median', 'Mode', 'SD (sample)', 'IQR', 'Range'].map((l) => stat(l));
    const grid = h('div', { class: 'sb-stats' }); grid.append(...S.map((x) => x.d));
    const svg = SB.svg(600, 170, 'Box plot and dot plot of your numbers');
    const note = h('p', { class: 'sb-note', 'aria-live': 'polite' });
    const legend = h('div', { class: 'sb-legend' }, '<span><i class="red"></i>mean</span><span><i class="alt"></i>median</span><span><i></i>box = middle 50%, whiskers to the fences</span>');
    const controls = h('div', { class: 'sb-controls' }); controls.append(pick, tf.f);
    const out = h('div', { class: 'sb-controls' }); out.append(grid, svg, legend, note);

    function run() {
      const xs = ta.value.split(/[\s,;]+/).map(Number).filter((v) => ta.value.trim() && Number.isFinite(v));
      svg.innerHTML = '';
      if (xs.length < 2) { S.forEach((x) => x.set('–')); note.textContent = 'Enter at least two numbers.'; return; }
      const mean = M.mean(xs), med = M.median(xs), sd = M.sd(xs), q1 = M.quantile(xs, 0.25), q3 = M.quantile(xs, 0.75), iqr = q3 - q1;
      const lo = q1 - 1.5 * iqr, hi = q3 + 1.5 * iqr;
      const counts = {}; xs.forEach((v) => { counts[v] = (counts[v] || 0) + 1; });
      const top = Math.max(...Object.values(counts));
      const mode = top > 1 ? Object.keys(counts).filter((k) => counts[k] === top).join(', ') : 'none';
      const mn = Math.min(...xs), mx = Math.max(...xs);
      [xs.length, SB.fmt(mean), SB.fmt(med), mode, SB.fmt(sd), SB.fmt(iqr), SB.fmt(mx - mn)].forEach((v, i) => S[i].set(String(v)));
      const pad = (mx - mn || 1) * 0.06, X = SB.scale(mn - pad, mx + pad, 24, 576);
      for (let i = 0; i <= 4; i++) { const v = mn - pad + (mx - mn + 2 * pad) * i / 4; s(svg, 'line', { class: 'grid', x1: X(v), x2: X(v), y1: 10, y2: 150 }); s(svg, 'text', { x: X(v), y: 166, 'text-anchor': 'middle' }, SB.fmt(v, Math.abs(v) < 10 ? 1 : 0)); }
      const inl = xs.filter((v) => v >= lo && v <= hi), wl = Math.min(...inl), wh = Math.max(...inl);
      s(svg, 'line', { class: 'axis', x1: X(wl), x2: X(q1), y1: 55, y2: 55 }); s(svg, 'line', { class: 'axis', x1: X(q3), x2: X(wh), y1: 55, y2: 55 });
      s(svg, 'line', { class: 'axis', x1: X(wl), x2: X(wl), y1: 45, y2: 65 }); s(svg, 'line', { class: 'axis', x1: X(wh), x2: X(wh), y1: 45, y2: 65 });
      s(svg, 'rect', { class: 'box', x: X(q1), y: 35, width: Math.max(1, X(q3) - X(q1)), height: 40, rx: 6 });
      s(svg, 'line', { class: 'mark2', x1: X(med), x2: X(med), y1: 30, y2: 80 });
      s(svg, 'line', { class: 'mark', x1: X(mean), x2: X(mean), y1: 22, y2: 140 });
      const stack = {};
      xs.forEach((v) => { const k = Math.round(X(v) / 9); stack[k] = (stack[k] || 0) + 1; s(svg, 'circle', { class: 'pt' + (v < lo || v > hi ? ' out' : ''), cx: X(v), cy: 132 - (stack[k] - 1) * 11, r: 5 }); });
      const outs = xs.filter((v) => v < lo || v > hi);
      const gap = Math.abs(mean - med) / (sd || 1);
      note.innerHTML = (outs.length ? `<strong>${outs.length} outlier${outs.length > 1 ? 's' : ''}</strong> past the fences (${SB.fmt(lo)} to ${SB.fmt(hi)}): ${outs.join(', ')}. ` : 'No points past the 1.5 × IQR fences. ')
        + (gap > 0.25 ? `The mean sits ${mean > med ? 'above' : 'below'} the median, a sign of ${mean > med ? 'right' : 'left'} skew. Report the <strong>median and IQR</strong>.` : 'Mean and median agree, so the mean and SD describe it well.');
    }
    ta.addEventListener('input', run); run();
    return SB.frame('bars', 'Try it live: describe a column', 'Type any numbers and watch every Part 1 summary update.', [controls, out]);
  });

  /* ---------- Part 2: the base-rate trap ---------- */
  SB.widget('bayes', () => {
    const RATES = [0.001, 0.002, 0.005, 0.01, 0.02, 0.05, 0.1, 0.2, 0.3, 0.5];
    const rate = slider(0, RATES.length - 1, 1, 3, 'Base rate'), sens = slider(50, 99.9, 0.1, 99, 'Sensitivity'), spec = slider(50, 99.9, 0.1, 99, 'Specificity');
    const fr = field('Base rate (share who are sick)', rate), fs = field('Sensitivity (sick caught)', sens), fp = field('Specificity (healthy cleared)', spec);
    const reset = h('button', { type: 'button', class: 'sb-btn' }, SB.icon('rotate') + 'Book’s numbers');
    const controls = h('div', { class: 'sb-controls' }); controls.append(fr.f, fs.f, fp.f, reset);
    const post = stat('P(sick | positive)', true), tp = stat('Sick and positive'), fpos = stat('Healthy but positive'), two = stat('After two positives');
    const grid = h('div', { class: 'sb-stats' }); grid.append(post.d, tp.d, fpos.d, two.d);
    const svg = SB.svg(600, 230, 'Chance of being sick after a positive test across base rates');
    const note = h('p', { class: 'sb-note', 'aria-live': 'polite' });
    const out = h('div', { class: 'sb-controls' }); out.append(grid, svg, note);
    const lo = Math.log10(0.001), hiL = Math.log10(0.5), X = (r) => 50 + 530 * (Math.log10(r) - lo) / (hiL - lo), Y = SB.scale(0, 1, 200, 14);
    const ppv = (r, se, sp) => (se * r) / (se * r + (1 - sp) * (1 - r));
    function run() {
      const r = RATES[+rate.value], se = sens.value / 100, sp = spec.value / 100, N = 100000;
      fr.out.textContent = SB.pct(r, r < 0.01 ? 1 : 0); fs.out.textContent = (+sens.value).toFixed(1) + '%'; fp.out.textContent = (+spec.value).toFixed(1) + '%';
      rate.setAttribute('aria-valuetext', fr.out.textContent);
      const p = ppv(r, se, sp), a = N * r * se, b = N * (1 - r) * (1 - sp);
      post.set(SB.pct(p)); tp.set(SB.int(a)); fpos.set(SB.int(b)); two.set(SB.pct(ppv(p, se, sp), 2));
      svg.innerHTML = '';
      [0, 0.25, 0.5, 0.75, 1].forEach((v) => { s(svg, 'line', { class: 'grid', x1: 50, x2: 580, y1: Y(v), y2: Y(v) }); s(svg, 'text', { x: 42, y: Y(v) + 4, 'text-anchor': 'end' }, v * 100 + '%'); });
      [0.001, 0.01, 0.1, 0.5].forEach((v) => s(svg, 'text', { x: X(v), y: 222, 'text-anchor': 'middle' }, SB.pct(v, v < 0.01 ? 1 : 0)));
      let d = ''; for (let i = 0; i <= 120; i++) { const x = 10 ** (lo + (hiL - lo) * i / 120); d += (i ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(ppv(x, se, sp)).toFixed(1); }
      s(svg, 'path', { class: 'main', d });
      s(svg, 'line', { class: 'axis', x1: X(r), x2: X(r), y1: Y(p), y2: 200 });
      s(svg, 'circle', { class: 'pt', cx: X(r), cy: Y(p), r: 6 });
      s(svg, 'text', { class: 'label', x: X(r) + (X(r) > 480 ? -10 : 10), y: Y(p) + (p > 0.85 ? 18 : -10), 'text-anchor': X(r) > 480 ? 'end' : 'start' }, SB.pct(p));
      note.innerHTML = `Out of 100,000 people, <strong>${SB.int(a)}</strong> sick people and <strong>${SB.int(b)}</strong> healthy people test positive. A positive is right ${SB.pct(p)} of the time. Re-test, and the first answer becomes the new base rate.`;
    }
    [rate, sens, spec].forEach((i) => i.addEventListener('input', run));
    reset.addEventListener('click', () => { rate.value = 3; sens.value = 99; spec.value = 99; [rate, sens, spec].forEach((i) => i.dispatchEvent(new Event('input'))); });
    run();
    return SB.frame('dice', 'Try it live: the base-rate trap', 'The medical test from 2.5. Move the base rate and see the posterior swing.', [controls, out]);
  });

  /* ---------- Part 3: binomial ---------- */
  SB.widget('binomial', () => {
    const n = slider(1, 60, 1, 10, 'Trials n'), p = slider(0.01, 0.99, 0.01, 0.5, 'Success chance p'), k = slider(0, 60, 1, 5, 'k');
    const fn = field('Trials n', n), fpp = field('Success chance p', p), fk = field('Highlight k', k);
    let mode = 0;
    const pick = seg([['P(X = k)'], ['P(X ≤ k)'], ['P(X ≥ k)']], (i) => { mode = i; run(); });
    const controls = h('div', { class: 'sb-controls' }); controls.append(fn.f, fpp.f, fk.f, pick);
    const prob = stat('Probability', true), mu = stat('Mean np'), sd = stat('SD √(np(1−p))');
    const grid = h('div', { class: 'sb-stats' }); grid.append(prob.d, mu.d, sd.d);
    const svg = SB.svg(600, 220, 'Binomial probability bars');
    const out = h('div', { class: 'sb-controls' }); out.append(grid, svg);
    function run() {
      const N = +n.value, P = +p.value; k.max = N; if (+k.value > N) k.value = N; k.dispatchEvent(new Event('sb'));
      k.style.setProperty('--p', (k.value / N) * 100 + '%');
      const K = +k.value;
      fn.out.textContent = N; fpp.out.textContent = P.toFixed(2); fk.out.textContent = K;
      const pm = Array.from({ length: N + 1 }, (_, i) => M.binomPmf(i, N, P));
      const hit = (i) => (mode === 0 ? i === K : mode === 1 ? i <= K : i >= K);
      prob.set(M.sum(pm.filter((_, i) => hit(i))).toFixed(4)); mu.set(SB.fmt(N * P)); sd.set(SB.fmt(Math.sqrt(N * P * (1 - P))));
      svg.innerHTML = '';
      const top = Math.max(...pm), Y = SB.scale(0, top * 1.1, 190, 10), bw = 540 / (N + 1);
      [0, 0.5, 1].forEach((f) => { s(svg, 'line', { class: 'grid', x1: 44, x2: 590, y1: Y(top * f), y2: Y(top * f) }); s(svg, 'text', { x: 38, y: Y(top * f) + 4, 'text-anchor': 'end' }, (top * f).toFixed(2)); });
      pm.forEach((v, i) => {
        s(svg, 'rect', { class: 'bar' + (hit(i) ? ' hi' : ''), x: 48 + i * bw + bw * 0.12, y: Y(v), width: Math.max(1, bw * 0.76), height: 190 - Y(v), rx: 2 });
        if (N <= 20 || i % Math.ceil(N / 12) === 0) s(svg, 'text', { x: 48 + i * bw + bw / 2, y: 208, 'text-anchor': 'middle' }, i);
      });
    }
    [n, p, k].forEach((i) => i.addEventListener('input', run)); run();
    return SB.frame('bars', 'Try it live: the binomial', 'n independent trials, each a success with chance p. Count the successes.', [controls, out]);
  });

  /* ---------- Part 3: normal areas ---------- */
  SB.widget('normal', () => {
    const mu = slider(-50, 150, 1, 100, 'Mean'), sg = slider(1, 40, 0.5, 15, 'SD'), a = slider(-4, 4, 0.05, -1, 'From z'), b = slider(-4, 4, 0.05, 1, 'To z');
    const fm = field('Mean μ', mu), fsd = field('SD σ', sg), fa = field('From (z)', a), fb = field('To (z)', b);
    const PRE = [['±1σ', -1, 1], ['±2σ', -2, 2], ['±3σ', -3, 3], ['Top 5%', 1.645, 4]];
    const pick = seg(PRE, (i) => { a.value = PRE[i][1]; b.value = PRE[i][2]; [a, b].forEach((x) => x.dispatchEvent(new Event('input'))); });
    const controls = h('div', { class: 'sb-controls' }); controls.append(pick, fm.f, fsd.f, fa.f, fb.f);
    const area = stat('Shaded area', true), xs = stat('In raw units');
    const grid = h('div', { class: 'sb-stats' }); grid.append(area.d, xs.d);
    const svg = SB.svg(600, 220, 'Normal curve with a shaded area');
    const out = h('div', { class: 'sb-controls' }); out.append(grid, svg, h('p', { class: 'sb-note' }, 'IQ-style scale by default (mean 100, SD 15). The shaded share is P(from < X < to); it is the same for any mean and SD once you work in z.'));
    function run() {
      let A = +a.value, B = +b.value; if (A > B) [A, B] = [B, A];
      const m = +mu.value, sd = +sg.value;
      fm.out.textContent = m; fsd.out.textContent = sd; fa.out.textContent = (+a.value).toFixed(2); fb.out.textContent = (+b.value).toFixed(2);
      const pr = M.normCdf(B) - M.normCdf(A);
      area.set(SB.pct(pr, 2));
      xs.set(`${SB.fmt(m + A * sd, 1)} to ${SB.fmt(m + B * sd, 1)}`);
      svg.innerHTML = '';
      const X = SB.scale(-4, 4, 30, 570), Y = SB.scale(0, 0.42, 188, 10);
      for (let z = -4; z <= 4; z++) { s(svg, 'line', { class: 'grid', x1: X(z), x2: X(z), y1: 10, y2: 188 }); s(svg, 'text', { x: X(z), y: 204, 'text-anchor': 'middle' }, SB.fmt(m + z * sd, sd < 5 ? 1 : 0)); s(svg, 'text', { x: X(z), y: 217, 'text-anchor': 'middle' }, (z > 0 ? '+' : '') + z + 'σ'); }
      let d = `M${X(A)} 188`; for (let z = A; z <= B + 1e-9; z += 0.02) d += `L${X(z).toFixed(1)} ${Y(M.normPdf(z)).toFixed(1)}`; d += `L${X(B)} 188Z`;
      s(svg, 'path', { class: 'area', d });
      let c = ''; for (let z = -4; z <= 4.001; z += 0.04) c += (c ? 'L' : 'M') + X(z).toFixed(1) + ' ' + Y(M.normPdf(z)).toFixed(1);
      s(svg, 'path', { class: 'main', d: c });
      s(svg, 'text', { class: 'label', x: X((A + B) / 2), y: Y(M.normPdf((A + B) / 2)) - 10, 'text-anchor': 'middle' }, SB.pct(pr, 1));
    }
    [mu, sg, a, b].forEach((i) => i.addEventListener('input', run)); run();
    return SB.frame('bell', 'Try it live: areas under the normal curve', 'Pick a range in z-scores. The area is the probability.', [controls, out]);
  });
})();
