> ⚠️ **Generated file — do not edit here.** Edit `basic-statistics.md` at the
> repo root instead, then run `python3 split.py`.

## 🛠️ PART 7: Non-Parametric Methods and Practical Data Science Topics

*Real data breaks rules. This part covers what to do then.*

By the end of this part you can pick a test that survives skew and outliers, describe messy data without letting one bad row win, report a lift the honest way, avoid the usual time-series traps, put an interval on any statistic with the bootstrap, and walk a churn question from raw rows to a decision.

### 7.1 When the Normal Assumption Fails

The t-test wants roughly normal residuals. Real data often refuses.

![Histogram of a long-tailed right-skewed distribution with the mean marked well to the right of the median](statistics-figures/skewed-histogram.svg)

> **In words:** A few very large values stretch the tail right, dragging the mean past the median.

Signs a t-test may fail:

- The Q-Q plot's points curve away from the straight line
- The histogram has a long tail on one side
- The box plot has a long whisker
- You have a handful of extreme values
- The sample is small (n < 30) *and* the data looks skewed

Options, best first:

| Option | When to use it |
|---|---|
| **Transform** the data (`log`, `sqrt`, `box-cox`) | Right-skewed positive data; almost always works, and keeps the parametric test's higher power |
| **Use a non-parametric test** | Ordinal data, heavy outliers, or a transformation that does not help |
| **Use a robust method** (median/MAD) | Describing the data rather than testing it |
| **Bootstrap** (resampling) | When nothing else is valid, see 7.6 |

The log transform fixes right skew most days:

```text
  x  ->  log(x)
```

![A right-skewed income distribution before and after a log transform, which makes it approximately symmetric](statistics-figures/log-transform.svg)

> **In words:** A log compresses the long right tail, so one normal model now
> covers the bulk of the data.

It works because the log squeezes large values and stretches small ones. Growth that multiplies becomes growth that adds. A 10% rise then means the same at any scale.

```text
  log transforms "a value doubled" into "a value added a constant":
      log(2x) - log(x) = log(2)   -- the same, whatever x is
```

```python
import numpy as np, pandas as pd
from scipy import stats

rng = np.random.default_rng(4)
income = rng.lognormal(mean=10, sigma=1.0, size=5000)   # right-skewed

print(f"raw    : skew={pd.Series(income).skew():.2f}")
log_inc = np.log(income)
print(f"logged : skew={pd.Series(log_inc).skew():.2f}")   # much closer to 0

# does a t-test survive the transform?
a = rng.exponential(scale=2, size=60)
b = rng.exponential(scale=2.5, size=60)
print("raw t-test   p =", stats.ttest_ind(a, b, equal_var=False).pvalue)       # 0.21
print("log t-test   p =", stats.ttest_ind(np.log(a), np.log(b), equal_var=False).pvalue)  # 0.71

# and a non-parametric one, which needs no transformation at all
print("Mann-Whitney p =", stats.mannwhitneyu(a, b, alternative="two-sided").pvalue)  # 0.41
```

Raw skew 4.15 becomes -0.07 after the log. As for the tests: none of them finds the gap, even though b's true mean is 25% higher. Sixty per group is too few for data this noisy, and a power analysis (5.2) would have said so up front. Note also that three tests on the same data gave three different p-values. Choose the test before you look, never the one with the smallest p.

---

### 7.2 Non-Parametric (Rank-Based) Tests

Core idea: drop the values, keep only their ranks, test the ranks.

Instead of exact salaries, compare how many people earn
more than you. If Bob outranks Alice, Paula, and everyone else, that is powerful
information even if you do not know the exact amounts.

Why ranking helps: ranks have no outliers, no skew and no units. A
billionaire's salary and a student's salary become merely the 500th and 12th
places. The test is therefore far less sensitive to exactly the problems that
broke your parametric assumption.

The cost: you throw away real information, namely the actual magnitudes.
Non-parametric tests are typically a little **less powerful** when the parametric
assumptions *do* hold. That is the trade-off, robustness for power.

```text
  Values:            12   5000   15    9000   13
  Their ranks:        1      4    3      5    2
  ---------------------- the whole test works on this row only
```

#### The main tests

| Test | Question | Replaces | Assumes |
|---|---|---|---|
| **Wilcoxon signed-rank** | are paired differences centred on 0? | paired t-test | differences symmetric |
| **Mann-Whitney U** | do two independent groups differ? | independent t-test | similar shapes |
| **Kruskal-Wallis H** | do 3+ groups differ? | one-way ANOVA | similar shapes |
| **Friedman** | do 3+ *matched* groups differ? | repeated-measures ANOVA | none |
| **Sign test** | is the median difference > 0? | anything, ultra-safe | none at all |

**How the Mann-Whitney U actually works:**

```text
  Combine both groups, sort all values, and assign ranks 1, 2, 3, ...
  Then ask: does group A sit systematically higher in the ranking than group B?

  If the ranks are randomly mixed -> U is near n1*n2/2 -> p is large.
  If group A occupies all the top ranks -> U is small -> p is small.
```

The honest caveat, which is worth knowing before you use it: the Mann-Whitney test
strictly tests whether one distribution is *stochastically larger* than the other.
It reads as "one group is shifted higher" (higher median, higher mean) only when
both groups have the **same shape** (both normal, or both skewed the same way). If group A is
normal and group B is heavily skewed, a significant Mann-Whitney result does
**not** cleanly mean "B's median is higher". Always plot the two box plots
before interpreting.

A rule of thumb for choosing:

```mermaid
flowchart TD
    Q{"Is the data normal enough,<br/>and n reasonably large?"}
    Q -->|Yes| P["Parametric test<br/>t-test / ANOVA<br/>MORE POWERFUL"]
    Q -->|"No: skewed, positive values"| L["Try a log or sqrt<br/>transform first"]
    Q -->|"No: ranks, ratings, wild outliers"| NP["Non-parametric test<br/>SAFER"]
    L --> R{"Did the transform<br/>help?"}
    R -->|Yes| P
    R -->|No| NP
    style Q fill:#f6e8ff,stroke:#8250df,stroke-width:2px
    style P fill:#dcfce7,stroke:#1a7f37
    style NP fill:#dbeafe,stroke:#0969da
    style L fill:#fff4e5,stroke:#bc4c00
```

```python
import numpy as np
from scipy import stats
rng = np.random.default_rng(7)

# heavy-tailed data -- where parametric tests break
a = np.array([12, 15, 14, 13, 900, 14, 12, 13, 15, 14])
b = np.array([20, 22, 21, 19, 23, 21, 20, 22, 21, 23])

# --- parametric (misleading here: one outlier, 900, dominates the mean of a) ---
print("t-test   :", stats.ttest_ind(a, b, equal_var=False))   # p = 0.38, fooled

# --- non-parametric (only ranks matter) ---
u, p = stats.mannwhitneyu(a, b, alternative="two-sided")
print(f"Mann-Whitney U={u}, p={p:.5f}")      # U=10.0, p=0.00268: b is higher

# Wilcoxon signed-rank for PAIRED data
before = np.array([200, 210, 190, 220, 205, 198, 500])
after  = np.array([190, 195, 180, 200, 195, 185, 470])
print("Wilcoxon :", stats.wilcoxon(after, before))        # p = 0.016, all 7 fell

# Kruskal-Wallis for 3+ groups
g1 = rng.normal(10, 1, 30); g2 = rng.normal(10, 1, 30); g3 = rng.normal(13, 1, 30)
print("Kruskal  :", stats.kruskal(g1, g2, g3))            # p ~ 1e-13, g3 stands out

# Friedman for matched groups (e.g. 3 treatments, same 20 patients)
f1 = rng.normal(10, 1, 20); f2 = rng.normal(11, 1, 20); f3 = rng.normal(12, 1, 20)
print("Friedman :", stats.friedmanchisquare(f1, f2, f3))  # p = 0.0007

# the ultra-safe sign test -- only counts how many values went down
d = after - before
print("sign test:", stats.binomtest((d < 0).sum(), len(d), 0.5, alternative="greater").pvalue)  # 0.0078
```

**Which one to reach for, quickly:**

```mermaid
flowchart TD
    Q{"What is your design?"}
    Q -->|Two independent groups| MW["Mann-Whitney U"]
    Q -->|Same people measured twice| WI["Wilcoxon signed-rank"]
    Q -->|Three or more groups| KW["Kruskal-Wallis"]
    Q -->|Ordinal outcome 1-5 stars| MO["Mann-Whitney /<br/>Kruskal-Wallis"]
    Q -->|Not sure, or nasty data| BS["Bootstrap it"]
    style Q fill:#f6e8ff,stroke:#8250df,stroke-width:2px
    style MW fill:#dbeafe,stroke:#0969da
    style WI fill:#dbeafe,stroke:#0969da
    style KW fill:#dbeafe,stroke:#0969da
    style MO fill:#dbeafe,stroke:#0969da
    style BS fill:#fff4e5,stroke:#bc4c00
```

---

#### The permutation test: what would chance do?

If the group labels mean nothing, shuffling them should not change the gap.
So shuffle 10,000 times, recompute the gap each time, and count how often the
shuffled gap beats yours. That share is the p-value. No bell curve, no ranks,
and it works for any stat you like: means, medians, even ratios.

Reach for it with small samples, odd shapes, or a custom stat no textbook test
covers. The price is compute, which is pocket change today. It sits between
the rank tests above (fixed stats, fast) and the bootstrap in 7.6 (resample
with replacement to get intervals).

```python
import numpy as np
from scipy import stats
rng = np.random.default_rng(9)

a = np.array([12, 15, 14, 13, 16, 14, 12, 13])
b = np.array([20, 22, 21, 19, 23, 21, 20, 22])
obs = b.mean() - a.mean()

pool = np.concatenate([a, b])
n = len(a)
sims = np.array([(lambda q: q[:n].mean() - q[n:].mean())(rng.permutation(pool))
                 for _ in range(10000)])
p_perm = (np.abs(sims) >= abs(obs)).mean()
print(f"observed gap = {obs:.2f}, permutation p = {p_perm:.4f}")   # 7.38, 0.0002
print(f"t-test p     = {stats.ttest_ind(a, b, equal_var=False).pvalue:.2g}")              # 3.5e-08
print(f"Mann-Whitney = {stats.mannwhitneyu(a, b, alternative='two-sided').pvalue:.2g}")   # 0.00089
```

All three agree the gap is real. Why is the permutation p so much bigger than the t-test's? Eight plus eight values can be split into two groups of eight in only 12,870 ways, and every value in `b` beats every value in `a`. That is the most extreme split there is, in either direction, so the exact p is 2 / 12,870 = 0.00016. With small samples, the data itself puts a floor under p. The t-test's 3.5e-08 comes from a bell-curve assumption, not from the data.

`scipy.stats.permutation_test` does the same job in one call once the idea is clear.

---

### 7.3 Robust Statistics: Describing Data That Misbehaves

A **robust** statistic is one that is not unduly influenced by a few extreme
values. Robustness is exactly what Part 1 taught us to want, and here is the
formal vocabulary for it.

#### The breakdown point: the key idea

**The breakdown point is the fraction of your data that can be corrupted to
"infinity" before the statistic itself becomes infinity.**

![Two panels showing that one corrupted value destroys the mean, while more than half the data must be corrupted to destroy the median](statistics-figures/breakdown-point.svg)

> **In words:** The mean has a breakdown point of 0%; the median has 50%. That is the formal reason the median survives outliers.

**The intuition is exactly the salary story from Part 1 (one salary of 2000
thousand dragged the mean to 430), now written down as a number.** A 50% breakdown point means the median can
absorb an astonishing amount of corruption.

#### The robust toolkit

| Instead of | Use | Breakdown point | Notes |
|---|---|---|---|
| mean | **median** | 50% | the champion |
| mean | **trimmed mean** (10% trimmed) | ~10% | a compromise: keeps some efficiency, gains robustness |
| SD | **MAD** (median absolute deviation) | 50% | like the SD, but for the median |
| SD | **IQR / IQRN** | 25% | Q3 - Q1, scaled by 1.349 for normality |
| min/max | **5th and 95th percentile** | 5% | for display |
| straight least squares | **robust regression** (Huber, RANSAC) | varies | for modelling (`sklearn.linear_model.HuberRegressor`) |

**MAD, Median Absolute Deviation:**

```text
MAD = median( | x_i - median(x) | )
```

Analogy: if the median is the "centre" of your data, the MAD is the "typical
distance from the centre". That is the SD's job, but computed robustly.

Getting a normal-consistent scale estimate from the MAD:

```text
  sigma_hat  =  1.4826 x MAD

  (because for normal data, median(|x - median(x)|) = 0.6745 * sigma,
   so dividing by 0.6745 -- i.e. multiplying by 1.4826 -- recovers sigma)
```

So `1.4826 * MAD` gives you a quantity directly comparable with the ordinary SD,
but it is not destroyed by outliers. This is the standard "robust z-score":

```text
  robust z_i  =  (x_i - median(x)) / (1.4826 * MAD)
```

**Rule of thumb for a robust z:** flag `|robust z| > 3.5` as an outlier. Compare
with the classic `|z| > 3` rule, which is fragile precisely because it is built
from the mean and SD, the very things outliers corrupt. Note the logical loop:
**using mean/SD to detect outliers means the outliers have already corrupted
your detector.**

```python
import numpy as np, pandas as pd

x = np.array([12, 14, 13, 15, 14, 12, 16, 13, 14, 15, 500])  # one bad row
s = pd.Series(x)

print("mean   :", s.mean().round(2), " median:", s.median())      # 58 vs 14
print("std    :", round(s.std(ddof=1), 2))                          # 146.6
mad = np.median(np.abs(x - np.median(x)))
print("MAD    :", mad, " -> robust sigma =", round(1.4826*mad, 3))  # 1.0 -> 1.483

# outlier detection: the fragile way vs the robust way
z_naive   = (s - s.mean()) / s.std(ddof=1)
z_robust  = (s - s.median()) / (1.4826 * mad)
out = pd.DataFrame({"value": s, "z_naive": z_naive.round(2),
                    "z_robust": z_robust.round(2)})
print(out)
print("flagged (|z|>3) naive  :", out.index[out.z_naive.abs()  > 3].tolist())   # [10], z = 3.02
print("flagged (|z|>3.5) robust:", out.index[out.z_robust.abs() > 3.5].tolist())  # [10], z = 328

# 20% trimmed mean: drop the bottom and top 20% first
from scipy.stats import trim_mean
print("20% trimmed mean:", round(trim_mean(x, 0.2), 3))                           # 14.0

# now add a second bad row: the naive rule goes blind
x2 = np.append(x, 480)
s2 = pd.Series(x2)
mad2 = np.median(np.abs(x2 - np.median(x2)))
print("naive z :", ((s2 - s2.mean()) / s2.std(ddof=1)).round(2).tolist()[-2:])    # [2.19, 2.09]
print("robust z:", ((s2 - s2.median()) / (1.4826 * mad2)).round(0).tolist()[-2:])  # [328.0, 314.0]
```

The naive z-score only just catches one bad row (3.02). With 11 rows it cannot go much higher: the largest possible |z| is (n - 1) / sqrt(n) = 3.02. Add a second bad row and both hide behind each other, at 2.19 and 2.09. This is called **masking**. The robust z still flags them at over 300.

Robust statistics are not the universal answer, because they throw away
information. If your data is clean and normal, the mean and SD are *more*
efficient: they use the actual magnitudes, not just the order. Robust methods
are insurance you pay for with a small efficiency loss, and you should buy that
insurance when your data is genuinely suspect.

---

### 7.4 Categorical Data: Proportions, Odds and Ratios

Part 5.6 handled categorical data with a chi-square test. Now the **effect
size** side, since "is it significant?" and "is it important?" are different
questions, and only the effect size answers the second.

#### Proportion

```text
                number of successes
  p_hat  =  -------------------------
                 total observations
```

#### The three risk measures

**Relative risk (risk ratio), for COHORT studies / A/B tests:**

```text
                    risk in exposed group
  RR  =  -----------------------------
                   risk in unexposed group
```

Think of it this way: a fire safety campaign is run in 10 towns. The fire rate falls from
5 per 1,000 to 4 per 1,000. The RR is 0.8, so "the rate was 20% lower".

**Relative risk reduction** = `1 - RR` = 20%. This is exactly the "uplift" or
"lift" that A/B tests report.

**Odds ratio (OR), for CASE-CONTROL studies:**

```text
                      p1 / (1 - p1)
  OR  =  -------------------------------
                      p0 / (1 - p0)
```

The difference between RR and OR, which is the single most important thing here:

```text
  RR and OR tell you DIFFERENT stories whenever the outcome is not rare.

  risk:      1%  ->  2%        RR = 2.0   "risk DOUBLED"
             odds: 1.01% -> 2.04%   OR = 2.02   "odds roughly doubled"

  risk:     50%  ->  60%       RR = 1.2   "risk rose 20%"
             odds: 1.0  ->  1.5     OR = 1.5   "odds rose 50% !"

             ^ the 50% case is why "odds" and "risk" are not
               interchangeable. (Odds are p/(1-p): 0.5/0.5 = 1.0, 0.6/0.4 = 1.5.)
```

**Rule of thumb:** if you can compute the risk directly (a cohort or randomised
design, that is an A/B test), **report the relative risk**. Odds ratios are needed
when you pick people *by their outcome*, as a case-control study does (say, 100
churners and 100 non-churners). That sampling distorts the risks and the RR, but
the OR comes out the same as in the full population, which is why case-control
studies report it.

**Absolute risk, the number to actually tell a decision-maker:**

```text
  ARR (absolute risk reduction) = p0 - p1
  NNT (number needed to treat)   = 1 / ARR
```

```text
  Suppose a treatment reduces the risk of a complication from 10% to 9%.
    RR   = 0.9          -> "a 10% relative reduction"
    ARR  = 0.01         -> "an absolute reduction of 1 percentage point"
    NNT  = 1/0.01 = 100 -> "you must treat 100 patients to prevent ONE complication"

  The NNT is the number a hospital, a manager or a government actually cares
  about. It is honest, absolute, and free of framing tricks.
```

Relative measures alone are dangerous: a treatment that cuts risk from
2% to 1% sounds like a big "50% relative reduction", but that is only
1 percentage point absolute (NNT = 100). It sounds impressive precisely because the baseline
was tiny. Always report the baseline alongside the relative
number. This is the single best lesson in effect-size reporting.

#### What a chi-square test cannot tell you

```text
  A 2x2 chi-square gives you a p-value. It does NOT tell you:
    - how big the difference is
    - which direction
    - whether the effect matters commercially

  Pair it with a risk ratio + confidence interval, always.
```

**A standard A/B test result, done properly:**

```text
  Variant A: 1,204 / 10,000 = 12.04%
  Variant B: 1,351 / 10,000 = 13.51%

  Absolute lift = +1.47 percentage points
  Relative lift = 13.51/12.04 - 1 = +12.2%     <- the number marketers quote
  95% CI for the difference: (+0.54pp, +2.40pp)
  p = 0.0018  (two-proportion z-test)             <- significant
  NNT-equivalent: to gain 1 extra conversion you need ~68 extra visitors

  Verdict: ship it. The effect is small but real, and the CI excludes zero.
```

```python
import numpy as np
from scipy import stats
from statsmodels.stats.proportion import proportion_confint
from statsmodels.stats.contingency_tables import Table2x2

# --- A/B test on two proportions -------------------------------------------
conv_a, n_a = 1204, 10000
conv_b, n_b = 1351, 10000
p_a, p_b = conv_a/n_a, conv_b/n_b

print(f"A: {p_a:.4f}   B: {p_b:.4f}")
print(f"absolute lift = {(p_b-p_a)*100:.2f} percentage points")
print(f"relative lift = {(p_b/p_a-1)*100:.1f} %")

# difference in proportions + CI
diff = p_b - p_a
se = np.sqrt(p_a*(1-p_a)/n_a + p_b*(1-p_b)/n_b)
z = diff / se
pval = 2 * stats.norm.sf(abs(z))
ci = (diff - 1.96*se, diff + 1.96*se)
print(f"z = {z:.2f}  p = {pval:.4f}")                                  # z = 3.11  p = 0.0018
print(f"95% CI for the difference: ({ci[0]*100:.2f}pp, {ci[1]*100:.2f}pp)")  # (0.54pp, 2.40pp)

# 2x2 check: the same test as a chi-square
table = np.array([[conv_a, n_a-conv_a], [conv_b, n_b-conv_b]])
chi2, p_chi, dof, expected = stats.chi2_contingency(table, correction=False)
print(f"chi2={chi2:.3f} p={p_chi:.4f}  expected={expected.ravel()}")   # 9.696, same p: chi2 = z^2

lo_b, hi_b = proportion_confint(conv_b, n_b, method="wilson")
print(f"B conversion 95% CI: ({lo_b:.4f}, {hi_b:.4f})")                 # (0.1285, 0.1419)

# relative risk, odds ratio, and their CIs
t2x2 = Table2x2(np.array([[conv_b, n_b-conv_b], [conv_a, n_a-conv_a]]))
rr_lo, rr_hi = t2x2.riskratio_confint()
or_lo, or_hi = t2x2.oddsratio_confint()
print(f"risk ratio : {t2x2.riskratio:.3f}  CI ({rr_lo:.3f}, {rr_hi:.3f})")   # 1.122 (1.044, 1.207)
print(f"odds ratio : {t2x2.oddsratio:.3f}  CI ({or_lo:.3f}, {or_hi:.3f})")   # 1.141 (1.050, 1.240)

# effect size for a chi-square: Cramer's V  (sqrt(chi2 / (n * min(r-1, c-1))))
n = table.sum()
print(f"Cramer's V = {np.sqrt(chi2 / (n * 1)):.4f}")                       # 0.0220
```

The odds ratio (1.14) sits a little above the risk ratio (1.12), as it always does when the outcome is not rare. With 12% conversion they are close. At 50% they would split far apart, as the table above showed.

**Interpreting effect sizes for categorical data (Cramer's V):**

| V | Strength |
|---|---|
| 0.1 | small |
| 0.3 | medium |
| 0.5+ | large |

By that table, V = 0.022 is "tiny", yet the same result is a 12% lift that may be worth a lot of money. Generic labels like small and large do not know your business. For an A/B test, the lift with its CI is the effect size to report. Cramer's V earns its place on bigger tables, like contract type vs churn in 7.7.

---

### 7.5 Time Series: A Brief, Honest Introduction

**A time series is data where the *order* of observation carries information.**
That single fact changes the rules.

![A time series split into its upward trend, its repeating seasonal component, and residual noise](statistics-figures/time-series-decomp.svg)

> **In words:** Observed = trend + seasonal + residual; the three panels add back up
> to the original line.

#### The three ingredients of any time series

```text
  1. TREND       the long-run direction        sales are growing over the years
  2. SEASONALITY  a pattern that repeats        every December sales spike
  3. NOISE       everything you cannot explain   random day-to-day wobble
```

**Decomposition** splits the series into those three parts. Plotting them
separately is often the fastest way to understand a business metric.

```text
  observed = trend + seasonal + residual
```

#### Why time series break ordinary statistics

> **The rows of a time series are almost never independent.**

This violates the independence assumption of the t-test, the regression standard
errors, and the confidence interval. Consequences:

- **Standard errors are too small** -> p-values are too small -> you find
  "significance" that is really just one long trend.
- **The model will look far more accurate than it is**, because it has seen the
  same trends in the past and can cheat.

Think of it this way: you are trying to see whether a student is genuinely improving by
examining their test scores. If you take ten tests in a row on the same day and
the student happens to be well-rested, the scores will look correlated, but that
is not learning, it is just one good day measured repeatedly. The observations
are the same event, counted ten times.

The consequences in practice:

```text
  a time series model trained on Jan-Aug and tested on Sep-Oct
  is NOT the same problem as random train/test split, because
  training on the future and testing on the past is impossible in production.

  Do not use a random split when the rows are time-ordered. Split by time:
      train = oldest, test = newest.
  This is called a "walk-forward" or "rolling-origin" evaluation.
```

#### Stationarity, in plain words

A series is **stationary** if its statistical properties (mean, variance,
autocorrelation) stay roughly constant over time.

![A stationary series with constant level and spread next to a trending series whose level and variance both grow](statistics-figures/stationarity.svg)

> **In words:** Stationary means the wiggles look the same everywhere; a trend means
> they grow.

Why it matters: many classical forecasting methods (ARIMA, and the assumptions
behind confidence intervals) require stationarity. The standard fix is to
**difference** the series, taking the change instead of the level:

```text
  level:   100, 103, 101, 108, 112
  diff:      -,  +3,  -2,  +7,  +4     <- the trend is gone
```

#### Autocorrelation (ACF): "does today predict tomorrow?"

```text
  lag 0 (today with itself)   = +1.00   (trivially)
  lag 1 (today vs yesterday)  = high    if the series is sticky
  lag 2                       = ...
```

![An autocorrelation function starting near 1 at lag 0 and decaying smoothly, with a reference line at 0.5](statistics-figures/acf.svg)

> **In words:** High at lag 1 and decaying means the series has short-term memory.
> Yesterday helps predict today.

**How to read it:** if the ACF is high at lag 1 and fades away, your series has
short-term memory and yesterday helps predict today. If there is a spike at, say,
lag 7, there is a **weekly** pattern, a strong clue about your business.

```text
  spike at lag 7   -> weekly (daily data)
  spike at lag 12  -> yearly (monthly data)
  spike at lag 24  -> daily (hourly data), or 2 years (monthly data)
  slow decay       -> trend / non-stationary
  oscillating      -> seasonality
  all near zero    -> white noise (unpredictable)
```

Key practical points for a data scientist:

- Always plot the series before modelling anything.
- Check for missing values: a "gap" that is really `NaN` breaks every
  time-based method.
- Beware of leakage through time (Part 6.3). "Average of the last 7 days" is fine; "the final value" is not.
- Compare against a naive baseline ("tomorrow equals today"). If a clever model cannot beat it, ship the naive one.
- Log-transform highly trending or multiplicative-growth series.

```python
import numpy as np, pandas as pd
import matplotlib.pyplot as plt
import statsmodels.api as sm
from statsmodels.tsa.stattools import adfuller

# a synthetic series: trend + weekly seasonality + noise
rng = np.random.default_rng(20)
n = 200
dates = pd.date_range("2023-01-01", periods=n, freq="D")
trend = np.linspace(0, 20, n)
weekly = 3 * np.sin(2 * np.pi * np.arange(n) / 7)
noise = rng.normal(0, 1.5, n)
s = pd.Series(trend + weekly + noise, index=dates, name="y")

print(s.describe())
print("rolling mean (7d):\n", s.rolling(7).mean().head(8).round(2))   # first 6 are NaN

# ADF test for stationarity  (H0: the series has a unit root, i.e. is NOT stationary)
adf = adfuller(s, autolag="AIC")
print(f"ADF statistic={adf[0]:.3f}  p-value={adf[1]:.4f}   "
      f"{'stationary (reject unit root)' if adf[1] < 0.05 else 'non-stationary (keep unit root)'}")
# ADF statistic=0.136  p-value=0.9684   non-stationary: the trend

# differencing removes the trend
d = s.diff().dropna()
print("ADF after 1st difference p =", round(adfuller(d)[1], 4))     # 0.0: stationary now

# autocorrelation
acf = sm.tsa.acf(s.dropna(), nlags=21, fft=True)
print("ACF lags 0-7:", np.round(acf[:8], 2))
# [1. 0.88 0.76 0.67 0.66 0.73 0.82 0.85]: dips, then climbs back at lag 7
# the slow fade is the trend; the climb back at lag 7 is the weekly cycle

# decomposition
from statsmodels.tsa.seasonal import seasonal_decompose
comp = seasonal_decompose(s, model="additive", period=7, extrapolate_trend="freq")
comp.plot(); plt.show()

# honest evaluation: train on the PAST, test on the FUTURE
train, test = s[:160], s[160:]

# naive baseline: "tomorrow equals today"
naive_pred = pd.Series([train.iloc[-1]] * len(test), index=test.index)

# seasonal naive: "same weekday last week", repeated forward
last_week = train.iloc[-7:].to_numpy()
snaive_pred = pd.Series(np.resize(last_week, len(test)), index=test.index)

# ARIMA (stationary model on the differenced series)
fit = sm.tsa.ARIMA(train, order=(1, 1, 1)).fit()
fc = fit.get_forecast(steps=len(test))
arima_pred = pd.Series(fc.predicted_mean, index=test.index)

print("naive          MAE:", round((test - naive_pred).abs().mean(), 3))   # 4.57
print("seasonal naive MAE:", round((test - snaive_pred).abs().mean(), 3))  # 3.3
print("ARIMA(1,1,1)   MAE:", round((test - arima_pred).abs().mean(), 3))   # 4.469
```

ARIMA beats "tomorrow equals today" by a hair, and a one-line "same day last week" beats them both. This ARIMA has no weekly term, so it cannot see the cycle the ACF just showed you. Two lessons: always try the baseline that matches the pattern you found, and a fancy model that loses to it should not ship. (Add the trend to the seasonal naive, and the error drops further. Simple ideas, stacked, go a long way.)

---

### 7.6 The Bootstrap: The Universal Escape Hatch

One technique solves most "I do not know the distribution" problems. Learn it
and you can put an interval on almost anything.

**The idea:** you cannot compute the sampling distribution analytically, so
**simulate** it by resampling.

```text
  Your ONE sample of n values (not the population)
  |  o o o o o o o o o o o o o o o o o o o o o o o o o o o o o |
  |  ^ ^  ^   ^  ^   ^ ^  ^  ^  ^   ^ ^  ^   ^  ^  ^  ^  ^  ^   |
  +----------------------------------------------------------------->

  Step 1: DRAW n values from your sample WITH replacement
          (some values appear twice, some not at all)
  Step 2: compute the statistic (e.g. the mean)
  Step 3: REPEAT B times

  Step 4: the distribution of those B means IS the bootstrap
          sampling distribution. Its spread is your standard error.
```

Think of it this way: you only have one hand of `n` cards, not the whole deck.
Write each card on a slip, put the slips in a hat, draw `n` slips with
replacement, note the total, and repeat a thousand times. How much those totals
wobble tells you how uncertain your one real hand is.

Why it works: the empirical distribution of your data is your best estimate
of the population, so resampling from it approximates drawing from the
population. It makes no normality assumption. It does still assume the rows are
independent and the sample is representative, and it struggles with very small
samples or extreme statistics like the maximum.

```python
import numpy as np
import pandas as pd

rng = np.random.default_rng(30)
x = rng.lognormal(mean=10, sigma=1.0, size=500)   # badly skewed

# --- bootstrap a confidence interval for the mean -------------------------
B = 10_000
boot_means = [rng.choice(x, size=len(x), replace=True).mean() for _ in range(B)]
boot_means = np.array(boot_means)

lo, hi = np.percentile(boot_means, [2.5, 97.5])
print(f"mean          = {x.mean():.3f}")                 # 38192.799
print(f"bootstrap 95% CI = ({lo:.3f}, {hi:.3f})")        # (34121.853, 42743.005)

# the textbook CI leans on the CLT; with n = 500 it lands close to the bootstrap,
# but for small skewed samples the two can disagree a lot
se_naive = x.std(ddof=1) / np.sqrt(len(x))
print(f"naive (normal) CI = ({x.mean()-1.96*se_naive:.3f}, {x.mean()+1.96*se_naive:.3f})")
# (33874.744, 42510.855): close, but the bootstrap leans right, like the data

# --- bootstrap the DIFFERENCE between two groups (the A/B test) -----------
a = rng.lognormal(10, 1.0, 300)
b = rng.lognormal(10.2, 1.0, 300)      # b's true mean is ~22% higher (e^0.2)

obs_diff = b.mean() - a.mean()
boot_diff = np.array([rng.choice(b, len(b), replace=True).mean()
                      - rng.choice(a, len(a), replace=True).mean()
                      for _ in range(B)])
lo, hi = np.percentile(boot_diff, [2.5, 97.5])
print(f"\nobserved difference = {obs_diff:.3f}")          # 11159.880
print(f"bootstrap 95% CI      = ({lo:.3f}, {hi:.3f})")    # (26.856, 22223.943)
print("significant?" , "YES" if lo > 0 else "NO -- CI includes zero")   # YES, just

# --- the same, in one call: scipy's bootstrap (BCa corrects for skew) ------
from scipy import stats
res = stats.bootstrap((x,), np.mean, n_resamples=10_000, method="BCa",
                      random_state=rng)
print(res.confidence_interval)    # about (34,400, 43,000)
```

Read the A/B interval honestly. "Significant" here hangs on a lower end of 27 next to a gap of 11,160. The data are consistent with b being barely higher or nearly twice as far ahead. Report the interval, not just the YES.

The bootstrap works for any statistic you can compute: a median, a ratio of two means, a 90th percentile, an AUC. Swap `.mean()` for your function and the recipe is unchanged.

**Bootstrap rule of thumb:** you need roughly `B >= 1000` to `10000` resamples
for a stable 95% interval. The bootstrap is a **computational** method, so it is
slow for big data, but it needs far fewer assumptions than a formula, which is
usually a very good trade.

---

### 7.7 A Complete Worked Example: Customer Churn

**This section is the one to re-read before any project or interview.** It ties
every part of the book into a single realistic workflow.

#### The business question

> "Churn is 32% this quarter. Should we launch a retention campaign, and if so,
> for which customers?"

#### Step 1: Load and inspect

```python
import numpy as np, pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns

# Simulate a realistic churn dataset
rng = np.random.default_rng(42)
n = 5000
tenure   = rng.integers(1, 72, n)
monthly  = np.round(rng.lognormal(3.6, 0.6, n), 2)
plan     = rng.choice(["Basic", "Standard", "Premium"], n, p=[0.5, 0.3, 0.2])
support  = rng.poisson(1.5, n)
contract = rng.choice(["Month-to-month", "One year", "Two year"], n, p=[0.55, 0.3, 0.15])
# churn depends on tenure, contract and support -- so a real signal exists
logit = (-0.03 * tenure + 0.8 * (contract == "Month-to-month")
         - 0.25 * support + 0.5 * (plan == "Basic"))
churn = (rng.random(n) < 1 / (1 + np.exp(-logit))).astype(int)

df = pd.DataFrame({"tenure": tenure, "monthly": monthly, "plan": plan,
                   "support": support, "contract": contract, "churn": churn})
print(df.shape)
print(df.head())
```

#### Step 2: Descriptive statistics FIRST (Part 1)

```python
# Step 2 -- runs after the Step 1 block above, which builds df
import matplotlib.pyplot as plt
import seaborn as sns

# the overall picture
print(df[["tenure", "monthly", "support"]].describe().round(2))

# churn rate
print(f"\noverall churn rate = {df['churn'].mean():.1%}")     # 33.8%

# is monthly_charges skewed?  (decide mean vs median here)
print("skew:", df["monthly"].skew().round(2))                # 2.18 -> use median

# churn by category -- box plot + grouped mean
print(df.groupby("contract")["churn"].agg(["count", "mean"]).round(3))
print(df.groupby("plan")["churn"].mean().round(3))

fig, axes = plt.subplots(1, 3, figsize=(15, 4))
sns.histplot(df["monthly"], kde=True, ax=axes[0], bins=40)
axes[0].set_title("monthly_charges (right-skewed)")
sns.barplot(x="contract", y="churn", data=df, errorbar=None, ax=axes[1])
axes[1].set_title("churn rate by contract")
sns.scatterplot(x="tenure", y="churn", data=df, alpha=0.1, ax=axes[2])
axes[2].set_title("churn vs tenure")
plt.tight_layout(); plt.show()
```

#### Step 3: Is the difference real? (Part 5)

```python
# Step 3 -- runs after Steps 1-2 above, which build df
import numpy as np
import pandas as pd
from scipy import stats
import statsmodels.api as sm
from statsmodels.stats.proportion import proportion_confint

# categorical -> chi-square
ct = pd.crosstab(df["contract"], df["churn"])
chi2, p, dof, expected = stats.chi2_contingency(ct)
print(f"chi2 = {chi2:.2f}, p = {p:.3g}  (expected counts all >= 5? "
      f"{(expected >= 5).all()})")

# effect size, not just significance
n_tot = ct.values.sum()
print(f"Cramer's V = {np.sqrt(chi2 / n_tot):.3f}")       # 0.197: small to medium

# numeric -> compare medians (skewed!), so Mann-Whitney is the right call
churned   = df.loc[df.churn == 1, "monthly"]
retained  = df.loc[df.churn == 0, "monthly"]
u, p = stats.mannwhitneyu(churned, retained, alternative="two-sided")
print(f"Mann-Whitney p = {p:.3g}  "
      f"medians: churned {churned.median():.2f} vs retained {retained.median():.2f}")
# p = 0.104, medians 37.17 vs 35.99: no clear gap in charges

# tenure is not skewed and n is large -> Welch t-test is fine, and we report its CI
res = stats.ttest_ind(df.loc[df.churn==1,"tenure"], df.loc[df.churn==0,"tenure"],
                      equal_var=False)
d = df.loc[df.churn==1,"tenure"].mean() - df.loc[df.churn==0,"tenure"].mean()
ci = res.confidence_interval()
print(f"tenure difference = {d:.2f} months  95% CI = ({ci.low:.2f}, {ci.high:.2f})  p = {res.pvalue:.3g}")
# -10.36 months (-11.52, -9.21): churners are about 10 months newer
```

The honest summary of Step 3: churners differ clearly in tenure and
contract, and not clearly in monthly charges. Plan and support look different in the tables, but they were not
tested here. We have shown **association**. To say contract type
*causes* churn you would need a randomised experiment, and you cannot randomly
assign contract terms.

#### Step 4: Logistic regression (6.9, on the churn data)

```python
# Step 4 -- runs after Steps 1-3 above, which build df
import numpy as np
import pandas as pd
import statsmodels.formula.api as smf
from sklearn.model_selection import train_test_split
from sklearn.metrics import roc_auc_score, confusion_matrix

# fit on 75% of the rows, keep 25% for an honest check
train, test = train_test_split(df, test_size=0.25, random_state=42,
                               stratify=df["churn"])
model = smf.logit("churn ~ tenure + np.log(monthly) + support + C(contract) + C(plan)",
                  data=train).fit()
print(model.summary())

# interpret as odds ratios
params = pd.DataFrame({"coef": model.params, "odds_ratio": np.exp(model.params),
                       "p_value": model.pvalues})
print(params.round(4))

# score the held-out rows, not the rows the model saw
pred = model.predict(test)
auc = roc_auc_score(test["churn"], pred)
print(f"held-out AUC = {auc:.3f}")

# one threshold, for a concrete decision
label = (pred >= 0.5).astype(int)
print("confusion matrix at 0.5:\n", confusion_matrix(test["churn"], label))

# predicted probabilities for a business decision
new = pd.DataFrame({"tenure": [2, 2, 60, 60],
                    "monthly": [85.0]*4,
                    "support": [0, 0, 0, 0],
                    "contract": ["Month-to-month", "One year",
                                 "Month-to-month", "Two year"],
                    "plan": ["Basic"]*4})
new_pred = model.predict(new)
print(new.assign(p_churn=new_pred.round(4)))
```

The held-out AUC is about 0.73. AUC is the chance the model ranks a churner above a non-churner: 0.5 is a coin flip, 1.0 is perfect. The confusion matrix at 0.5 shows the trade-off: 144 churners caught, 278 missed, and 100 false alarms. Lower the threshold if a missed churner costs more than a wasted offer.

To read the odds-ratio column: `exp(coef)` is how much the **odds** of churning
multiply per unit of that predictor, holding the others fixed. Why log-odds, and
why odds are not probabilities, is in 6.9.

**Tree models are usually better for this task.** Churn is tabular, and
random forests / gradient boosting handle non-linearity and interactions
automatically. The logistic model's real value is that its **coefficients are
interpretable**, which is valuable when you must justify a decision to a
non-technical stakeholder.

#### Step 5: Decision, with uncertainty attached

```text
  A month-to-month, 2-month-tenure, Basic-plan customer
      -> predicted churn probability ~ 77%
  A two-year, 60-month-tenure, Basic-plan customer
      -> predicted churn probability ~ 25%

  ACTION: target retention offers at the high-risk segment.

  BUT ALSO REPORT:
    - the ROC curve and its AUC
    - the confidence interval on each estimate
    - the expected VALUE of the campaign:
          (customers saved) x (their value) - (cost of the offer)
    - that the model finds ASSOCIATION, not necessarily causation
```

The expected-value sum from 2.7, on the held-out customers. Say an offer costs 5, a saved customer is worth 100, and the offer saves one in four of the customers who were about to leave:

```python
# Step 5 -- runs after Step 4 above, which builds pred for the test rows
value, cost, save_rate = 100, 5, 0.25
gain = pred * save_rate * value - cost         # expected gain per customer

print(f"break-even p_churn = {cost / (save_rate * value):.2f}")   # 0.20
for rule, mask in [("everyone", pred >= 0), ("p >= 0.5", pred >= 0.5),
                   ("p >= 0.2", pred >= 0.2)]:
    print(f"{rule:9s}: {mask.sum():4d} offers, expected gain {gain[mask].sum():6.0f}")
# everyone : 1250 offers, expected gain   4515
# p >= 0.5 :   244 offers, expected gain   2396
# p >= 0.2 :   968 offers, expected gain   4946
```

The 0.5 cut-off from Step 4 leaves half the money on the table. The right threshold comes from the costs, not from the model: send the offer whenever `p * 0.25 * 100 > 5`, that is whenever p > 0.2.

**Refinement: uplift modelling.** Churn probability is not the same as
*sensitivity to treatment*. Some high-risk customers would churn no matter what
you offer them. The customers who benefit from a retention call are those with
high probability **and** high treatment sensitivity. Chasing the wrong group
wastes the entire campaign budget. This is an important distinction in applied
data science.

#### How to defend this analysis in an interview

1. "I checked the **data quality** first: missing values, duplicates, ranges,
   the units, the class balance, and whether rows are independent."
2. "I looked at the **distributions** before choosing a summary, and used the
   median and IQR because charges are skewed."
3. "I used an appropriate **test for each variable type**: chi-square for
   categorical, a t-test where normality was plausible, Mann-Whitney where it
   was not. I checked the assumptions rather than assuming them."
4. "I reported **effect sizes and confidence intervals**, alongside p-values."
5. "I reported the **baseline rate** next to every relative measure."
6. "I validated the model on **held-out data** with a **stratified split**, and
   before trusting individual coefficients I would check VIF and influential
   points."
7. "I would compare it to a **naive baseline**. If the model cannot beat 'most
   customers do not churn', it is not worth shipping."
8. "I am careful about **causal claims**: this is observational data, so I
   would propose an **A/B test** to confirm the campaign actually reduces churn."
9. "I know the **limitations**: selection bias in which customers are in the data, no
   information on unobserved confounders such as income or competitor offers,
   and drift over time."

Every item in that list is a concept from this book.

---

### 7.8 Try it

Work these out first, then check below.

**Q1.** Support response times (minutes) are badly right-skewed, with a few 10-hour waits. You compare two teams, 25 tickets each. What do you do before testing, and which tests would you consider?

**Q2.** Six delivery times: 18, 21, 19, 20, 22, 950 minutes. Describe the centre and spread so the 950 does not take over, and say whether 950 is an outlier.

**Q3.** A drug cuts the risk of a side effect from 4% to 3%. Give the relative risk, the relative reduction, the absolute reduction and the NNT. Which would you put in the headline?

**Q4.** A colleague forecasts daily orders. They split the days into train and test at random and report a very low error. What is wrong, and what should they compare against?

**Q5.** You need a 95% CI for the **median** order value of 400 orders, and you have no formula for it. How do you get one?

**Q6.** A retention offer costs 10. A saved customer is worth 200. The offer saves one in five of the customers who were about to leave. Above which predicted churn probability should you send it?

**Answers**

1. Plot both groups first (box plots or histograms). If every time is positive, try a log transform and a Welch t-test on the logs. Otherwise, or if the log does not fix the shape, use Mann-Whitney U. Pick one before you see the p-values.
2. Median 20.5 minutes. The MAD is 1.5, so the robust SD is 1.4826 x 1.5 = 2.2 minutes. The robust z for 950 is (950 - 20.5) / 2.2, about 420, so it is an outlier by any rule. Then find out why: a typo, a lost parcel, or a real 16-hour delivery.
3. RR = 0.03 / 0.04 = 0.75, so a 25% relative reduction. Absolute reduction = 1 percentage point, NNT = 1 / 0.01 = 100. Lead with the absolute numbers ("4% to 3%, treat 100 people to prevent one case"), since "25% lower" sounds bigger than it is.
4. A random split lets the model train on days after the ones it is tested on, which cannot happen in production. Split by time: train on the oldest days, test on the newest. Then compare against a naive and a seasonal-naive ("same day last week") baseline.
5. Bootstrap it. Resample the 400 orders with replacement, take the median, repeat 10,000 times, and read off the 2.5th and 97.5th percentiles. Or `stats.bootstrap((orders,), np.median)`.
6. Expected gain = p x 0.2 x 200 - 10, which is positive when p > 10 / 40 = 0.25. Send it to everyone with a predicted churn probability above 25%.

---
