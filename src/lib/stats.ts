// Small, dependency-free statistics helpers used by the playgrounds.
// Conventions match numpy/pandas defaults used in the guide: sample variance divides by n - 1,
// quantiles use linear interpolation (numpy's default "linear" method).

export const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0);
export const mean = (xs: number[]) => (xs.length ? sum(xs) / xs.length : NaN);

export function median(xs: number[]) {
  if (!xs.length) return NaN;
  const s = [...xs].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}

/** All values that appear most often. Empty when every value appears once. */
export function modes(xs: number[]) {
  const counts = new Map<number, number>();
  for (const x of xs) counts.set(x, (counts.get(x) ?? 0) + 1);
  const top = Math.max(0, ...counts.values());
  if (top <= 1) return [];
  return [...counts.entries()].filter(([, c]) => c === top).map(([v]) => v).sort((a, b) => a - b);
}

export function variance(xs: number[], ddof = 1) {
  if (xs.length - ddof <= 0) return NaN;
  const m = mean(xs);
  return sum(xs.map((x) => (x - m) ** 2)) / (xs.length - ddof);
}
export const sd = (xs: number[], ddof = 1) => Math.sqrt(variance(xs, ddof));

export function quantile(xs: number[], q: number) {
  if (!xs.length) return NaN;
  const s = [...xs].sort((a, b) => a - b);
  const pos = (s.length - 1) * q;
  const lo = Math.floor(pos);
  const hi = Math.ceil(pos);
  return s[lo] + (s[hi] - s[lo]) * (pos - lo);
}

export function fiveNumber(xs: number[]) {
  const q1 = quantile(xs, 0.25);
  const q3 = quantile(xs, 0.75);
  const iqr = q3 - q1;
  const lowFence = q1 - 1.5 * iqr;
  const highFence = q3 + 1.5 * iqr;
  const inside = xs.filter((x) => x >= lowFence && x <= highFence);
  return {
    min: Math.min(...xs),
    q1,
    median: median(xs),
    q3,
    max: Math.max(...xs),
    iqr,
    lowFence,
    highFence,
    whiskerLow: Math.min(...inside),
    whiskerHigh: Math.max(...inside),
    outliers: xs.filter((x) => x < lowFence || x > highFence),
  };
}

export function covariance(xs: number[], ys: number[]) {
  const mx = mean(xs);
  const my = mean(ys);
  return sum(xs.map((x, i) => (x - mx) * (ys[i] - my))) / (xs.length - 1);
}
export function pearson(xs: number[], ys: number[]) {
  return covariance(xs, ys) / (sd(xs) * sd(ys));
}

export function linearFit(xs: number[], ys: number[]) {
  const mx = mean(xs);
  const my = mean(ys);
  const sxx = sum(xs.map((x) => (x - mx) ** 2));
  const sxy = sum(xs.map((x, i) => (x - mx) * (ys[i] - my)));
  const b1 = sxy / sxx;
  const b0 = my - b1 * mx;
  const fitted = xs.map((x) => b0 + b1 * x);
  const residuals = ys.map((y, i) => y - fitted[i]);
  const sse = sum(residuals.map((r) => r * r));
  const sst = sum(ys.map((y) => (y - my) ** 2));
  return { b0, b1, fitted, residuals, sse, sst, r2: sst === 0 ? NaN : 1 - sse / sst };
}

// ---------- the normal distribution ----------
export const normalPdf = (x: number, mu = 0, sigma = 1) =>
  Math.exp(-0.5 * ((x - mu) / sigma) ** 2) / (sigma * Math.sqrt(2 * Math.PI));

/** Error function, Abramowitz and Stegun 7.1.26 refined (max error about 1.5e-7). */
function erf(x: number) {
  const sign = x < 0 ? -1 : 1;
  const ax = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * ax);
  const y = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-ax * ax);
  return sign * y;
}
export const normalCdf = (x: number, mu = 0, sigma = 1) => 0.5 * (1 + erf((x - mu) / (sigma * Math.SQRT2)));

/** Inverse standard normal CDF (Acklam's algorithm, relative error under 1.2e-9). */
export function normalInv(p: number) {
  if (p <= 0) return -Infinity;
  if (p >= 1) return Infinity;
  const a = [-39.69683028665376, 220.9460984245205, -275.9285104469687, 138.357751867269, -30.66479806614716, 2.506628277459239];
  const b = [-54.47609879822406, 161.5858368580409, -155.6989798598866, 66.80131188771972, -13.28068155288572];
  const c = [-0.007784894002430293, -0.3223964580411365, -2.400758277161838, -2.549732539343734, 4.374664141464968, 2.938163982698783];
  const d = [0.007784695709041462, 0.3224671290700398, 2.445134137142996, 3.754408661907416];
  const pl = 0.02425;
  if (p < pl) {
    const q = Math.sqrt(-2 * Math.log(p));
    return (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
  }
  if (p > 1 - pl) {
    const q = Math.sqrt(-2 * Math.log(1 - p));
    return -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
  }
  const q = p - 0.5;
  const r = q * q;
  return ((((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q) / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1);
}

// ---------- the binomial distribution ----------
function logFactorial(n: number) {
  let s = 0;
  for (let i = 2; i <= n; i++) s += Math.log(i);
  return s;
}
export function binomPmf(k: number, n: number, p: number) {
  if (k < 0 || k > n) return 0;
  if (p === 0) return k === 0 ? 1 : 0;
  if (p === 1) return k === n ? 1 : 0;
  const logC = logFactorial(n) - logFactorial(k) - logFactorial(n - k);
  return Math.exp(logC + k * Math.log(p) + (n - k) * Math.log(1 - p));
}

// ---------- seeded randomness, so every learner sees reproducible draws ----------
export function rng(seed = 1) {
  let s = seed >>> 0 || 1;
  return () => {
    // mulberry32
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export function randNormal(r: () => number, mu = 0, sigma = 1) {
  // Box-Muller
  let u = 0;
  while (u === 0) u = r();
  const v = r();
  return mu + sigma * Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}
export const randExp = (r: () => number, rate = 1) => -Math.log(1 - r()) / rate;

// ---------- formatting ----------
export function fmt(x: number, digits = 2) {
  if (!Number.isFinite(x)) return '–';
  const v = Number(x.toFixed(digits)) + 0; // + 0 turns -0 into 0
  return v.toLocaleString('en-GB', { maximumFractionDigits: digits, minimumFractionDigits: 0 });
}
export const pct = (x: number, digits = 1) => `${fmt(x * 100, digits)}%`;
export const clamp = (x: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, x));
