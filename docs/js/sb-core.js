/* Basic Statistics: core of the learning layer.
   Shared store, icons, maths and helpers. Page enhancement is in sb-page.js;
   everything starts from SB.start() at the end of sb-dashboard.js. */
window.SB = (() => {
  const SB = {};
  document.documentElement.classList.add('sb-js');

  /* ---------- where the site lives ---------- */
  let BASE;
  try {
    const cfg = JSON.parse(document.getElementById('__config').textContent);
    BASE = new URL(cfg.base.replace(/\/?$/, '/'), location.href);
  } catch (e) { BASE = new URL('./', location.href); }
  SB.base = BASE;
  SB.slugOf = (href) => {
    const u = new URL(href, location.href);
    let p = decodeURI(u.pathname);
    const b = decodeURI(BASE.pathname);
    if (p.startsWith(b)) p = p.slice(b.length);
    p = p.replace(/index\.html$/, '').replace(/\.html$/, '').replace(/\/$/, '');
    return p || 'index';
  };
  SB.slug = () => SB.slugOf(location.href);
  SB.url = (slug, hash) => new URL((slug === 'index' ? '' : slug + '/') + (hash ? '#' + hash : ''), BASE).href;

  /* ---------- the course ---------- */
  SB.PAGES = [
    { slug: 'getting-started', kicker: 'Start here', title: 'Getting Started', desc: 'How each idea is presented', icon: 'flag' },
    { slug: 'part-00-orientation', kicker: 'Part 0', title: 'Orientation', desc: 'What statistics is, and why', icon: 'compass' },
    { slug: 'part-01-descriptive', kicker: 'Part 1', title: 'Descriptive Statistics', desc: 'Mean, spread, box plots, correlation', icon: 'bars' },
    { slug: 'part-02-probability', kicker: 'Part 2', title: 'Probability', desc: 'Axioms, counting, Bayes', icon: 'dice' },
    { slug: 'part-03-distributions', kicker: 'Part 3', title: 'Probability Distributions', desc: 'Discrete and continuous', icon: 'bell' },
    { slug: 'part-04-sampling', kicker: 'Part 4', title: 'Sampling and Estimation', desc: 'Bias, CLT, confidence intervals', icon: 'target' },
    { slug: 'part-05-testing', kicker: 'Part 5', title: 'Hypothesis Testing', desc: 'p-values, t-tests, ANOVA', icon: 'flask' },
    { slug: 'part-06-regression', kicker: 'Part 6', title: 'Regression Analysis', desc: 'Least squares, R², diagnostics', icon: 'trend' },
    { slug: 'part-07-practical', kicker: 'Part 7', title: 'Practical Topics', desc: 'Rank tests, robust stats, time series, churn case study', icon: 'wrench' },
    { slug: 'appendices', kicker: 'Reference', title: 'Appendices', desc: 'Formula sheet, cheat tables, practice questions, glossary, top-20 mistakes', icon: 'sigma' },
    { slug: 'closing', kicker: 'Wrap-up', title: 'Closing Note', desc: 'The three ideas that run through it all', icon: 'sparkles' },
  ];
  SB.page = (slug) => SB.PAGES.find((p) => p.slug === slug);

  /* ---------- progress store (this browser only) ---------- */
  const KEY = 'sb-progress-v1';
  let state;
  const blank = () => ({ pages: {}, quiz: {}, practice: {}, last: null });
  try { state = Object.assign(blank(), JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) { state = blank(); }
  SB.state = () => state;
  SB.save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* private mode: progress lasts this visit */ } };
  SB.pageState = (slug) => (state.pages[slug] = state.pages[slug] || { done: false, seen: [], total: 0 });
  SB.pagePct = (slug) => {
    const p = state.pages[slug];
    if (!p) return 0;
    if (p.done) return 1;
    return p.total ? Math.min(1, p.seen.length / p.total) : 0;
  };
  SB.reset = () => { state = blank(); SB.save(); };

  /* ---------- icons (24px stroke set) ---------- */
  const P = {
    flag: '<path d="M4 22V4"/><path d="M4 4h12l-2 4 2 4H4"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
    bars: '<path d="M4 20h16"/><rect x="5" y="11" width="3" height="7" rx="1"/><rect x="10.5" y="6" width="3" height="12" rx="1"/><rect x="16" y="13" width="3" height="5" rx="1"/>',
    dice: '<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="9" cy="9" r="1.2" fill="currentColor"/><circle cx="15" cy="15" r="1.2" fill="currentColor"/><circle cx="15" cy="9" r="1.2" fill="currentColor"/><circle cx="9" cy="15" r="1.2" fill="currentColor"/>',
    bell: '<path d="M3 19c4 0 5-13 9-13s5 13 9 13"/><path d="M3 21h18"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/>',
    flask: '<path d="M9 3h6"/><path d="M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3"/><path d="M7.5 15h9"/>',
    trend: '<path d="M4 20 20 6"/><circle cx="7" cy="14" r="1.2" fill="currentColor"/><circle cx="11" cy="9" r="1.2" fill="currentColor"/><circle cx="14" cy="14" r="1.2" fill="currentColor"/><circle cx="18" cy="5" r="1.2" fill="currentColor"/>',
    wrench: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17l3 3 5.3-5.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z"/>',
    sigma: '<path d="M18 5H6l6 7-6 7h12"/>',
    sparkles: '<path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
    tick: '<path d="M4 13.2c2 1.4 3.5 3 4.7 5.3 2.6-6 6.3-10.7 11.9-14.6"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    check: '<path d="M5 12.5 10 17 19 7"/>',
    bulb: '<path d="M9 18h6"/><path d="M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
    alert: '<path d="M12 4 2.5 20h19z"/><path d="M12 10v4"/><circle cx="12" cy="17" r="0.8" fill="currentColor"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><circle cx="12" cy="8" r="0.8" fill="currentColor"/>',
    play: '<path d="M7 5v14l12-7z"/>',
    rotate: '<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4h4"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    list: '<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1" fill="currentColor"/><circle cx="4.5" cy="12" r="1" fill="currentColor"/><circle cx="4.5" cy="18" r="1" fill="currentColor"/>',
    code: '<path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>',
    image: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.8"/><path d="m21 16-5-5-8 8"/>',
    chev: '<path d="m6 9 6 6 6-6"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    calc: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8"/><circle cx="9" cy="12" r="0.8" fill="currentColor"/><circle cx="12" cy="12" r="0.8" fill="currentColor"/><circle cx="15" cy="12" r="0.8" fill="currentColor"/><circle cx="9" cy="16" r="0.8" fill="currentColor"/><circle cx="12" cy="16" r="0.8" fill="currentColor"/><circle cx="15" cy="16" r="0.8" fill="currentColor"/>',
    cards: '<rect x="3" y="7" width="13" height="13" rx="2"/><path d="M8 4h11a2 2 0 0 1 2 2v11"/>',
    book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21a2 2 0 0 1 2-2h13"/>',
    question: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6"/><circle cx="12" cy="17" r="0.8" fill="currentColor"/>',
  };
  SB.icon = (name, cls) => `<svg class="${cls || ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[name] || P.info}</svg>`;

  /* ---------- DOM ---------- */
  SB.h = (tag, attrs, html) => {
    const e = document.createElement(tag);
    if (attrs) for (const [k, v] of Object.entries(attrs)) {
      if (v == null || v === false) continue;
      if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else e.setAttribute(k, v === true ? '' : v);
    }
    if (html != null) e.innerHTML = html;
    return e;
  };
  SB.esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  SB.reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  SB.collapse = (inner) => { const c = SB.h('div', { class: 'sb-collapse' }); const d = SB.h('div'); d.append(...[].concat(inner)); c.append(d); return c; };
  SB.toggle = (btn, panel, open) => {
    const on = open != null ? open : btn.getAttribute('aria-expanded') !== 'true';
    btn.setAttribute('aria-expanded', on);
    panel.classList.toggle('is-open', on);
    panel.firstElementChild.inert = !on;
    return on;
  };

  /* ---------- numbers ---------- */
  SB.fmt = (x, d = 2) => (Number.isFinite(x) ? x.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d }) : '–');
  SB.int = (x) => Math.round(x).toLocaleString('en-US');
  SB.pct = (x, d = 1) => (x * 100).toFixed(d) + '%';
  SB.p = (p) => (p < 0.0001 ? '< 0.0001' : p.toFixed(4));

  /* ---------- maths ---------- */
  const M = {};
  M.sum = (a) => a.reduce((s, x) => s + x, 0);
  M.mean = (a) => M.sum(a) / a.length;
  M.variance = (a) => { const m = M.mean(a); return M.sum(a.map((x) => (x - m) ** 2)) / (a.length - 1); };
  M.sd = (a) => Math.sqrt(M.variance(a));
  M.quantile = (a, q) => { // numpy's default (linear) method
    const s = [...a].sort((x, y) => x - y), h = (s.length - 1) * q, lo = Math.floor(h);
    return s[lo] + (h - lo) * ((s[lo + 1] ?? s[lo]) - s[lo]);
  };
  M.median = (a) => M.quantile(a, 0.5);
  M.erf = (x) => { // Abramowitz and Stegun 7.1.26, error < 1.5e-7
    const t = 1 / (1 + 0.3275911 * Math.abs(x));
    const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
    return x >= 0 ? y : -y;
  };
  M.normPdf = (x, mu = 0, s = 1) => Math.exp(-0.5 * ((x - mu) / s) ** 2) / (s * Math.sqrt(2 * Math.PI));
  M.normCdf = (x, mu = 0, s = 1) => 0.5 * (1 + M.erf((x - mu) / (s * Math.SQRT2)));
  M.normInv = (p) => { // Acklam's rational approximation
    const a = [-39.69683028665376, 220.9460984245205, -275.9285104469687, 138.357751867269, -30.66479806614716, 2.506628277459239];
    const b = [-54.47609879822406, 161.5858368580409, -155.6989798598866, 66.80131188771972, -13.28068155288572];
    const c = [-0.007784894002430293, -0.3223964580411365, -2.400758277161838, -2.549732539343734, 4.374664141464968, 2.938163982698783];
    const d = [0.007784695709041462, 0.3224671290700398, 2.445134137142996, 3.754408661907416];
    const lo = 0.02425;
    if (p < lo) { const q = Math.sqrt(-2 * Math.log(p)); return (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); }
    if (p > 1 - lo) return -M.normInv(1 - p);
    const q = p - 0.5, r = q * q;
    return (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1);
  };
  M.lgamma = (z) => { // Lanczos
    const g = 7, c = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
    if (z < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * z)) - M.lgamma(1 - z);
    z -= 1; let x = c[0];
    for (let i = 1; i < g + 2; i++) x += c[i] / (z + i);
    const t = z + g + 0.5;
    return 0.5 * Math.log(2 * Math.PI) + (z + 0.5) * Math.log(t) - t + Math.log(x);
  };
  const betacf = (a, b, x) => {
    let qab = a + b, qap = a + 1, qam = a - 1, c = 1, d = 1 - qab * x / qap;
    if (Math.abs(d) < 1e-300) d = 1e-300;
    d = 1 / d; let h = d;
    for (let m = 1; m <= 300; m++) {
      const m2 = 2 * m;
      let aa = m * (b - m) * x / ((qam + m2) * (a + m2));
      d = 1 + aa * d; if (Math.abs(d) < 1e-300) d = 1e-300; c = 1 + aa / c; if (Math.abs(c) < 1e-300) c = 1e-300; d = 1 / d; h *= d * c;
      aa = -(a + m) * (qab + m) * x / ((a + m2) * (qap + m2));
      d = 1 + aa * d; if (Math.abs(d) < 1e-300) d = 1e-300; c = 1 + aa / c; if (Math.abs(c) < 1e-300) c = 1e-300; d = 1 / d;
      const del = d * c; h *= del;
      if (Math.abs(del - 1) < 3e-14) break;
    }
    return h;
  };
  M.ibeta = (x, a, b) => { // regularised incomplete beta
    if (x <= 0) return 0; if (x >= 1) return 1;
    const bt = Math.exp(M.lgamma(a + b) - M.lgamma(a) - M.lgamma(b) + a * Math.log(x) + b * Math.log(1 - x));
    return x < (a + 1) / (a + b + 2) ? bt * betacf(a, b, x) / a : 1 - bt * betacf(b, a, 1 - x) / b;
  };
  M.tCdf = (t, df) => { const x = df / (df + t * t), p = 0.5 * M.ibeta(x, df / 2, 0.5); return t > 0 ? 1 - p : p; };
  M.tInv = (p, df) => { // bisection, plenty for a teaching tool
    let lo = -50, hi = 50;
    for (let i = 0; i < 100; i++) { const mid = (lo + hi) / 2; if (M.tCdf(mid, df) < p) lo = mid; else hi = mid; }
    return (lo + hi) / 2;
  };
  M.binomPmf = (k, n, p) => Math.exp(M.lgamma(n + 1) - M.lgamma(k + 1) - M.lgamma(n - k + 1) + k * Math.log(p) + (n - k) * Math.log(1 - p));
  M.poisPmf = (k, l) => Math.exp(k * Math.log(l) - l - M.lgamma(k + 1));
  M.rng = (seed) => { let s = seed >>> 0 || 1; return () => { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return ((s >>> 0) % 1e9) / 1e9; }; };
  M.randn = (r) => { let u = 0; while (!u) u = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * r()); };
  SB.M = M;

  /* ---------- SVG plotting ---------- */
  SB.svg = (w, h, label) => {
    const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.setAttribute('viewBox', `0 0 ${w} ${h}`); s.setAttribute('class', 'sb-plot'); s.setAttribute('role', 'img');
    if (label) s.setAttribute('aria-label', label);
    return s;
  };
  SB.s = (parent, tag, attrs, text) => {
    const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [k, v] of Object.entries(attrs || {})) e.setAttribute(k, v);
    if (text != null) e.textContent = text;
    parent.appendChild(e); return e;
  };
  SB.scale = (d0, d1, r0, r1) => (v) => r0 + (r1 - r0) * (v - d0) / (d1 - d0);
  SB.range = (input) => { // paints the filled part of a slider track
    const set = () => input.style.setProperty('--p', ((input.value - input.min) / (input.max - input.min)) * 100 + '%');
    input.addEventListener('input', set); set();
  };

  /* ---------- widget and quiz registries ---------- */
  SB.widgets = {};
  SB.widget = (name, fn) => { SB.widgets[name] = fn; };
  SB.quizzes = {};
  SB.frame = (icon, title, sub, body, stack) => {
    const w = SB.h('section', { class: 'sb-widget sb-reveal', 'aria-label': title });
    w.innerHTML = `<div class="sb-widget__head"><span class="sb-hero__icon">${SB.icon(icon)}</span><div><p class="sb-widget__title">${title}</p><p class="sb-widget__sub">${sub}</p></div></div>`;
    const b = SB.h('div', { class: 'sb-widget__body' + (stack ? ' sb-widget__body--stack' : '') });
    b.append(...[].concat(body)); w.append(b);
    return w;
  };
  return SB;
})();
