> ⚠️ **Generated file — do not edit here.** Edit `basic-statistics.md` at the
> repo root instead, then run `python3 split.py`.

## 🧪 PART 5: Hypothesis Testing

*How to make a defensible decision with real-world data.*

By the end of this part you can plan an A/B test's sample size, pick the right test for your data, read a p-value without the usual myths, and spot the habits (peeking, testing everything) that fill reports with false wins.

### 5.1 The Core Logic

Suppose a shop claims their new packaging gets a 60% click rate. You run an
experiment and observe 65%.

Two explanations:

1. The new packaging **really is** better.
2. You got **unlucky**, and a random fluctuation produced 65% even though the true
   rate is still 60%.

A test picks between the two while keeping mistakes in check.

Which one wins depends on how many people you watched. With the binomial from
Part 3, if the true rate is still 60%:

```text
  65% of 20 users    (13 or more clicks):    happens 42% of the time by luck
  65% of 2,000 users (1,300 or more clicks): happens 0.0002% of the time
```

Same 65%. With 20 users it means almost nothing. With 2,000 it is hard to
explain away.

> The trick: assume the opposite of your hope (the null), then ask "if the null were true, how surprising is my data?" Very surprising means reject the null.

This looks like proof by contradiction, but it is not. You never prove the null false. You only find the data unlikely under it, or fail to.

---

### 5.2 The Hypotheses

```text
   H0 (null hypothesis)      the default, "no effect", "no difference"
                             usually states mu = some value, or a difference = 0
                             the claim you keep unless the data push hard against it

   H1 / HA (alternative)      what you suspect / hope for
                             mu > value,  mu < value,  or  mu != value
```

| Alternative | Name | Question it answers |
|---|---|---|
| `H1: mu != mu0` | two-tailed | "is it different?" (either direction) |
| `H1: mu > mu0` | right-tailed | "is it larger?" |
| `H1: mu < mu0` | left-tailed | "is it smaller?" |

Write the null first. It is the boring default. The new claim must earn its place.

Common slip: writing `H0: mu != 5`. The null carries the equals sign, the alternative carries the inequality.

Choose one-sided or two-sided *before* you see the data. Switching to one-sided after a near miss halves your p-value, and that is a quiet form of cheating. When in doubt, use two-sided.

#### Significance level and the two errors

Pick `alpha` first (usually 0.05). No test is perfect.

![Two-by-two decision table crossing the test decision with the true state, marking the Type I, Type II, correct and power cells](statistics-figures/type1-type2-errors.svg)

> **In words:** Rejecting a true null is a Type I error (alpha); failing to reject a false one is Type II (beta). Power = 1 - beta.

A trial in court works like a test.
A guilty person walks free (Type II, missed a real problem). An innocent person is convicted (Type I, false alarm).
Judges accept some risk of a wrongful verdict. So must you.

**Key relationships:**

```text
  alpha = significance level, usually 0.05
  beta  = probability of missing a real effect, usually 0.05 to 0.20
  power = 1 - beta, usually >= 0.80
```

"Alpha = 0.05" means: if the null is true, you accept a 5% chance of rejecting it by mistake.

Note the direction: it is the probability of the **error given the null**, i.e.
`P(reject H0 | H0 true) = alpha`. It is **not** the probability that the null is
true. It is also **not** the probability that your result is a fluke. That
phrase sounds simple, but it has no precise meaning here.

Power analysis (choosing n):

- Power rises with a **larger effect size**, a **larger alpha**, a **larger n**,
  or a **lower sigma**.
- To reach 80% power for a medium effect (Cohen's d = 0.5) you typically need
  about **64 per group** before dropouts. That number moves with the effect
  size, so plan it for your own smallest useful effect.
- If your experiment is underpowered, a non-significant result tells you almost
  nothing. It does not prove "no effect".

#### Power analysis: how many users do I need?

Do this before the test, not after. statsmodels solves it in one line:

```python
from statsmodels.stats.power import TTestIndPower, NormalIndPower
from statsmodels.stats.proportion import proportion_effectsize

# comparing means: medium effect (d = 0.5), 80% power, alpha 0.05
n = TTestIndPower().solve_power(effect_size=0.5, power=0.8, alpha=0.05)
print(round(n))          # 64 per group

# an A/B test on conversion: can we detect 10% -> 11%?
h = proportion_effectsize(0.11, 0.10)
n = NormalIndPower().solve_power(effect_size=h, power=0.8, alpha=0.05)
print(round(n))          # 14744 per arm
```

A one-point lift on a 10% base needs almost 15,000 users in *each* arm. If your
site gets 2,000 visitors a week, the test needs months, or a bigger change to
test. Knowing that before launch saves a lot of wasted experiments.

---

### 5.3 The p-value: Explained Properly

The p-value is the chance of data this extreme or more, assuming the null is true.

```text
  p-value = P(data this extreme or more | H0 is true)
```

#### A concrete example

```text
  H0: the coin is fair (p = 0.5)
  H1: the coin is biased (p != 0.5)
  Observed: 40 heads in 50 tosses
```

```text
  Under H0, the probability of getting 40 or more heads, or 10 or fewer:
  P(X >= 40) = P(X <= 10) = 0.0000119
  Two-tailed p = 2 x 0.0000119 = 0.0000239   -> about 0.000024
```

That is very unlikely if the coin were fair. So we reject fairness.

In scipy the whole test is one line: `stats.binomtest(40, 50, 0.5).pvalue`
gives 0.000024.

#### When nothing is going on: the A/A test

What do p-values look like when the null really is true? Run 10,000 fake
experiments where both groups come from the same population:

```python
import numpy as np
from scipy import stats

rng = np.random.default_rng(8)
a = rng.normal(0, 1, size=(10_000, 50))     # 10,000 experiments, 50 per group
b = rng.normal(0, 1, size=(10_000, 50))     # same population: no real effect
p = stats.ttest_ind(a, b, axis=1).pvalue

print((p < 0.05).mean())                    # 0.052 -> about 5% "significant"
print(np.histogram(p, bins=5, range=(0, 1))[0])   # roughly equal counts: flat
```

With no real effect, p-values are spread evenly between 0 and 1. About 5% land
below 0.05 by pure luck. That 5% is alpha, made visible. Companies run A/A tests
like this on their own experiment platform to check it is not broken: if far
more than 5% come out "significant", something in the pipeline is wrong.

#### The four biggest p-value misconceptions

| Wrong statement | Why it is wrong |
|---|---|
| "p = 0.05 means there is a 5% chance H0 is true" | It is `P(data \| H0)`, **not** `P(H0 \| data)`. See Bayes. |
| "p = 0.05 means a 5% chance this result is a fluke" | Too crude. It is a tail probability under a specific model, not a "chance of fluke". |
| "p < 0.05 means the result is important" | A tiny lift can be "significant" with huge n and still worthless. Always report size and interval with the p-value. |
| "p >= 0.05 means H0 is true" | Failing to reject is not accepting. It often means the study lacked power. |

**The right way to talk about a p-value:**

> *"Assuming the null is true and the model assumptions hold, data this
> extreme would occur 3% of the time. This is evidence against the null."*

**Report the p-value honestly:** give the actual value, like `p = 0.031`, not
just `p < 0.05`. For very small values write `p < 0.001`. Never write
`p = 0.000`: a p-value is never exactly zero.

**Multiple comparisons inflate false positives.** With 20 independent tests at
the 0.05 level, you expect **1 false positive by pure chance**, even when nothing
is really happening.

---

### 5.4 The 5-Step Procedure (any hypothesis test)

```text
  1. State the hypotheses       H0 and H1
  2. Choose alpha               usually 0.05
  3. Choose the test statistic   t, F, chi-square, z
  4. Compute p-value / critical value
  5. Decide and interpret
        p <= alpha  -> REJECT H0   ("statistically significant")
        p >  alpha  -> FAIL to reject H0
```

> **Verb discipline matters.** "Reject H0", not "accept H1". "Fail to reject
> H0", not "accept H0". The distinction reflects that your data genuinely cannot
> separate "no effect" from "an effect too small for me to detect".

---

### 5.5 t-Tests

The t-test is used when you are comparing **means** and the population SD is
**unknown** (so you use `s`), especially with small samples.

**The Student's t-distribution:** bell-shaped like the normal, but with **fatter
tails** (more probability out in the extremes). This is deliberate, and it
compensates for the extra uncertainty of estimating sigma from a small sample.

![The Student t density with five degrees of freedom beside the standard normal, tail regions shaded to show the t keeps more probability there](statistics-figures/t-vs-normal-tails.svg)

> **In words:** The t-distribution has fatter tails than the normal, which is why small samples need it.

```text
  As n grows, t -> normal.
  Use t whenever sigma is unknown, at any n.
  There is no magic n = 30 cutoff.
```

#### The general form of a t-statistic

```text
                     x-bar  -  mu0
  t  =  -------------------------- ,    df = n - 1
               s / sqrt(n)
```

**Read it as: "how many standard errors is my observed mean away from the value
the null predicts?"**

#### 5.5.1 One-sample t-test

*"Is the mean of this one sample different from a known value?"*

```text
  H0: mu = mu0
  t  = (x-bar - mu0) / (s / sqrt(n)),   df = n - 1
```

**Worked example:** 25 students score a mean of 78 on a test, SD = 10. Is this
different from 75?

```text
  t = (78 - 75) / (10 / sqrt(25)) = 3 / 2 = 1.5,   df = 24
  p = 0.1467  (two-tailed)   ->  fail to reject H0
```

```text
  78 is not significantly different from 75.
  (With n = 25 the test is not very sensitive.)
```

The CI from Part 4 tells the same story and more. With t = 2.064 for df = 24,
the 95% CI is 78 +/- 2.064 x 2 = (73.9, 82.1). It contains 75, so the test
cannot reject. It also shows the true mean could be anywhere from about 74 to 82.
A test gives yes or no. An interval gives the range.

```python
from scipy import stats
import numpy as np

# the worked example above: mean 78, sd 10, n 25
t = (78 - 75) / (10 / np.sqrt(25))
p = 2 * stats.t.sf(abs(t), df=24)
print(f"t = {t:.2f}, p = {p:.4f}")   # t = 1.50, p = 0.1467
```

#### 5.5.2 Two-sample (independent) t-test

*"Are two unrelated groups different?"* e.g. customers who saw the ad vs those
who did not.

```text
  H0: mu1 = mu2      (i.e. mu1 - mu2 = 0)

                        x1-bar - x2-bar
  t = ------------------------------------
        sqrt( s1^2/n1 + s2^2/n2 )

  Welch df = (s1^2/n1 + s2^2/n2)^2 /
             [ (s1^2/n1)^2/(n1-1) + (s2^2/n2)^2/(n2-1) ]

  Pooled version: sp * sqrt(1/n1 + 1/n2), df = n1 + n2 - 2.
```

**Two variants you must know:**

| Test | When to use | Equal variances? | df |
|---|---|---|---|
| **Student's** (pooled) | variances are similar | yes, assumed | n1 + n2 - 2 |
| **Welch's** | variances differ or sample sizes differ | no (the safe default) | Welch-Satterthwaite |

**Always use Welch's in practice.** It is barely less powerful and it removes an
assumption you usually cannot verify. Pass `equal_var=False`:
`stats.ttest_ind(a, b, equal_var=False)`. SciPy's default is still
`equal_var=True`, so do not rely on the default.

The important warning: this test is sensitive to **skewness and outliers**.
If the data is strongly skewed or has extreme outliers, use the Mann-Whitney
test (Part 7) or a log transformation instead.

```python
import numpy as np
from scipy import stats

rng = np.random.default_rng(7)
a = rng.normal(100, 15, 200)     # group A
b = rng.normal(104, 25, 200)     # group B (different SD on purpose)

t, p = stats.ttest_ind(a, b, equal_var=False)    # Welch's
print(t, p)

# do it manually to check your understanding
na, nb = len(a), len(b)
se = np.sqrt(a.var(ddof=1)/na + b.var(ddof=1)/nb)
t_manual = (a.mean() - b.mean()) / se
print(t_manual)

# confidence interval for the difference -- usually MORE useful than the p-value
diff = a.mean() - b.mean()
welch_df = (a.var(ddof=1)/na + b.var(ddof=1)/nb)**2 / (
    (a.var(ddof=1)/na)**2/(na-1) + (b.var(ddof=1)/nb)**2/(nb-1))
crit = stats.t.ppf(0.975, df=welch_df)
print(f"difference = {diff:.2f}  95% CI = ({diff-crit*se:.2f}, {diff+crit*se:.2f})")

# effect size: Cohen's d = difference in SD units, so it is comparable across studies
s_pooled = np.sqrt((a.var(ddof=1) + b.var(ddof=1)) / 2)
print(f"Cohen's d = {diff / s_pooled:.2f}")     # -0.20 -> a small effect
```

Cohen's d answers "how big?" in standard-deviation units: about 0.2 is small,
0.5 medium, 0.8 large. A significant p-value with d = 0.05 is a real but tiny
difference. Report both.

**Paired t-test** is for **matched/repeated** measurements, where the two
samples are not independent:

```text
  t = mean(d) / (s_d / sqrt(n)),  where d_i = x_i - y_i
```

**Examples:** before-and-after weight loss; the same users' scores before and
after training; matched pairs (twins, same city, same day of week).

Pairing is powerful because the paired design removes all the between-subject
variation, so the test becomes far more sensitive. Use a paired design whenever
you possibly can.

```python
import numpy as np
from scipy import stats

before = np.array([200, 210, 190, 220, 205, 198])
after  = np.array([190, 195, 180, 200, 195, 185])
t, p = stats.ttest_rel(after, before)   # paired
print(round(t, 2), round(p, 4))          # -7.96 0.0005

# the same numbers, wrongly treated as two unrelated groups
t, p = stats.ttest_ind(after, before)
print(round(t, 2), round(p, 4))          # -2.5 0.0315
```

Same twelve numbers, a p-value 60 times smaller when you respect the pairing.
The people differ a lot from each other (190 to 220), but each one dropped by
10 to 20. The paired test looks only at those drops, so the person-to-person
noise disappears.

---

### 5.6 Chi-Square Test of Independence

For **categorical** data in a contingency table.

**Question:** *"Are these two categorical variables associated?"*

|          | Clicked | Not clicked | Total |
|----------|---------|-------------|-------|
| Variant A | 120 | 380 | 500 |
| Variant B | 95 | 405 | 500 |
| **Total** | 215 | 785 | 1000 |

Expected counts under independence are all well above 5, so the chi-square test applies.

```text
                (Observed - Expected)^2
  chi^2 = SUM  -------------------------
                       Expected
```

where `Expected = (row total * column total) / grand total`.

- **H0:** the two variables are **independent** (no association)
- **H1:** they are associated
- `df = (rows - 1)(cols - 1)`
- Assumption: expected counts should be **at least 5** per cell. Below that,
  use **Fisher's exact test** instead, which is why `scipy` and
  `statsmodels` may warn you.

```python
import numpy as np
from scipy import stats

obs = np.array([[120, 380], [95, 405]])
chi2, p, dof, expected = stats.chi2_contingency(obs, correction=False)
print(f"chi2={chi2:.3f}  p={p:.4f}  dof={dof}")   # p = 0.0543: just misses 0.05
print("expected counts:\n", expected)

# 2x2 convenience: the chi-square is equivalent to a proportion z-test
count, n1, n2 = 120, 500, 500
from statsmodels.stats.proportion import proportions_ztest
print(proportions_ztest([count, 95], [n1, n2]))
```

**A/B test takeaway:** when you compare two proportions in an A/B test, the
chi-square test on a 2x2 table is the standard approach. Report the p-value
**and** the lift with a confidence interval, rather than the word "significant".

One scipy detail: for a 2x2 table `chi2_contingency` applies Yates' correction
by default, which makes the test more cautious (p = 0.065 here instead of
0.054). The examples pass `correction=False` so the answer matches the
two-proportion z-test. Either is defensible. Just know which one you ran.

#### Goodness of fit: did the split come out as planned?

The same chi-square idea checks one categorical column against the shares you
expected. Its most useful job in data science: before reading any A/B result,
check that the traffic split actually came out 50/50. A broken split is called a
**sample ratio mismatch (SRM)**, and it usually means a bug in assignment or
logging that makes every other number untrustworthy.

```python
from scipy import stats

# planned 50/50, got 50,600 vs 49,400 users
chi2, p = stats.chisquare([50_600, 49_400])          # expected: equal by default
print(f"chi2 = {chi2:.1f}, p = {p:.5f}")             # chi2 = 14.4, p = 0.00015

# planned 90/10
print(stats.chisquare([9_120, 880], f_exp=[9_000, 1_000]).pvalue)   # 6.3e-05, also broken
```

A 1.2% gap looks harmless, but with 100,000 users it is far too big to be luck.
Stop and find the bug before you analyse the test.

---

### 5.7 ANOVA (Comparing More Than Two Groups)

t-tests compare two groups. What if you have five?

The logic of ANOVA: if all the group means were really equal, how spread out
would the group means be, purely by luck? If the observed spread is much larger,
at least one group must genuinely differ.

```text
  Between-group variation: differences AMONG the group means
  Within-group variation:  differences WITHIN each group

                 SS_between / (k-1)
  F  =  -------------------------------- ,  df_between = k-1,  df_within = N-k
                 SS_within / (N-k)
```

- **H0:** all group means are equal
- **Rejection:** F is large / p is small
- `k` = number of groups, `N` = total sample size

ANOVA only tells you "at least one is different". It does not tell you *which*.
For that you use **post-hoc tests** (Tukey's HSD, Bonferroni, Scheffe), which
control the family-wise error rate. You run them as a separate step after the
ANOVA table (`statsmodels.stats.anova.anova_lm`), for example with
`statsmodels.stats.multicomp.pairwise_tukeyhsd`.

ANOVA also assumes the residuals are normally distributed and the variances are
similar across groups. With wildly unequal variances or strong skewness, use
Welch's ANOVA
(`statsmodels.stats.oneway.anova_oneway(..., use_var="unequal")`) or the
Kruskal-Wallis test (Part 7).

**The visual intuition, and why ANOVA exists:**

![Two panels of box plots where group means interleave versus one group being clearly separated, giving a large F statistic](statistics-figures/anova-boxplots.svg)

> **In words:** Same spread within groups in both panels; only the spread between
> the means differs, which is what F measures.

```python
import numpy as np
from scipy import stats
import pandas as pd

rng = np.random.default_rng(3)
df = pd.DataFrame({
    "value": np.concatenate([rng.normal(10, 1, 30),
                             rng.normal(10, 1, 30),
                             rng.normal(14, 1, 30)]),
    "group": ["A"]*30 + ["B"]*30 + ["C"]*30
})
print(stats.f_oneway(*[g["value"] for _, g in df.groupby("group")]))

import statsmodels.formula.api as smf
import statsmodels.api as sm

# effect size (eta-squared) and post-hoc comparisons -- no extra library needed
model = smf.ols("value ~ C(group)", data=df).fit()
print(sm.stats.anova_lm(model))     # the ANOVA table + PR(>F) p-value

from statsmodels.stats.multicomp import pairwise_tukeyhsd
res = pairwise_tukeyhsd(df["value"], df["group"])
print(res)                         # "which pairs actually differ?"

# eta-squared: between-group SS / total SS
ss_within = sum(g["value"].var(ddof=1) * (len(g) - 1) for _, g in df.groupby("group"))
ss_total = ((df["value"] - df["value"].mean())**2).sum()
ss_between = ss_total - ss_within
print(f"eta^2 = {ss_between / ss_total:.3f}")

# Welch's ANOVA -- statsmodels handles unequal variances
from statsmodels.stats.oneway import anova_oneway
res = anova_oneway([g["value"].to_numpy() for _, g in df.groupby("group")],
                   use_var="unequal")
print(f"Welch F = {res.statistic:.2f}, p = {res.pvalue:.3g}")
```

---

### 5.8 Testing a Correlation

```text
  H0: rho = 0   (no linear relationship in the population)
  H1: rho != 0

  t = r * sqrt( (n-2) / (1 - r^2) ),   df = n - 2
```

**Read the formula's logic:** as `r` moves away from 0 the numerator grows; as `r`
approaches 1 the denominator shrinks, so `t` explodes. The closer `r` is to 1
or -1, the smaller the p-value, **for a given n**.

**Caution:** significance grows with n even when the relationship is
meaningless. With n = 1,000,000, an `r` of 0.01 is "highly significant" and
still useless for prediction. Always report the r value alongside the p-value.

```python
import numpy as np
from scipy import stats
x1 = np.array([1, 2, 3, 4, 5, 6, 7, 8])
x2 = np.array([50, 55, 58, 65, 70, 74, 82, 88])
r, p = stats.pearsonr(x1, x2)
t = r * np.sqrt((len(x1)-2)/(1-r**2))
print(r, p, t)
# or the confidence interval for r:
z = np.arctanh(r); se = 1/np.sqrt(len(x1)-3)
print(np.tanh([z-1.96*se, z+1.96*se]))
```

---

### 5.9 Multiple Testing and p-hacking

If you run 20 independent tests at alpha = 0.05, the chance of **at least one**
false positive is:

```text
  1 - (1 - 0.05)^20 = 1 - 0.95^20 = 1 - 0.358 = 0.642   -> 64%!
```

Trying hundreds of features and variants, then keeping the best p-value, fills your results with false hits.

**The fixes:**

| Method | Idea | When used |
|---|---|---|
| **Bonferroni** | compare against `alpha / m` | few tests, simple, conservative |
| **Holm-Bonferroni** | step-down, more powerful than Bonferroni | default choice in most software |
| **Benjamini-Hochberg (FDR)** | control the *expected proportion* of false discoveries | many tests (thousands of features, gene studies) |
| **Holdout / validation set** | test on data never used to choose | ML model selection |

Other ways people fool themselves:

- **p-hacking**: trying many analyses until one crosses 0.05.
- **HARKing** (Hypothesizing After Results are Known): presenting a
  post-hoc exploratory pattern as a pre-planned hypothesis. Exploratory results
  are still useful; just label them as exploratory and confirm
  on fresh data.
- **Optional stopping**: peeking at results daily and stopping the moment
  p < 0.05. This inflates the false-positive rate far above alpha. Use a
  pre-planned sample size, or a sequential method built for peeking
  (group-sequential designs, always-valid p-values).
- **Garden of forking paths**: every analytic choice (bin boundaries, outlier
  rules, variable transformations) is a fork. Even if you only run one analysis,
  choosing it *after* seeing the data inflates false positives. Fix the choices
  in advance (pre-registration) or confirm on fresh data.

#### Peeking, simulated

Optional stopping sounds harmless, so watch it happen. Two identical variants,
both converting at 10%. Check the test after every 100 users per arm, up to 20
looks, and stop the first time p < 0.05:

```python
import numpy as np

rng = np.random.default_rng(9)
runs, looks, step = 2000, 20, 100
false_wins = 0

for _ in range(runs):
    a = rng.random(looks * step) < 0.10      # variant A: 10% convert
    b = rng.random(looks * step) < 0.10      # variant B: identical
    for k in range(1, looks + 1):
        n = k * step
        pa, pb = a[:n].mean(), b[:n].mean()
        pooled = (pa + pb) / 2
        se = np.sqrt(2 * pooled * (1 - pooled) / n)
        if abs(pa - pb) / se > 1.96:         # "significant!" -> stop and ship
            false_wins += 1
            break

print(false_wins / runs)                     # 0.236, not 0.05
```

There is nothing to find, yet about 1 in 4 of these tests "wins". Looking once
at the planned end keeps the false-alarm rate at 5%. Looking 20 times and
stopping on the first good news nearly quintuples it.

```python
from statsmodels.stats.multitest import multipletests
import numpy as np
pvals = np.array([0.001, 0.008, 0.039, 0.041, 0.042, 0.06, 0.074, 0.205, 0.212, 0.216])
rej, p_adj, _, _ = multipletests(pvals, alpha=0.05, method="fdr_bh")
print("raw     ", np.round(pvals, 3))
print("BH adj  ", np.round(p_adj, 3))
print("reject? ", rej)
```

---

### 5.10 Part 5 Cheat Sheet

| Situation | Test | Statistic | df | Assumes |
|---|---|---|---|---|
| 1 mean vs a value | one-sample t | t | n-1 | roughly normal, or large n |
| 2 independent means | independent t (Welch) | t | Welch-Satterthwaite | unequal variances allowed |
| 2 matched measurements | paired t | t | n-1 | differences ~normal |
| 3+ group means | one-way ANOVA | F | k-1, N-k | normal residuals, equal var |
| 2 categorical variables | chi-square | chi^2 | (r-1)(c-1) | expected counts >= 5 |
| 1 categorical vs planned shares | chi-square goodness of fit | chi^2 | categories - 1 | expected counts >= 5 |
| 2 proportions | 2x2 chi-square / z | z (or chi^2) | 1 for chi^2 | counts large enough |
| Correlation is real? | t on r | t | n-2 | bivariate normal |
| Non-normal / ordinal | Mann-Whitney, Kruskal-Wallis | U, H | -- | independence; similar shapes for location |

Always report: test statistic, df, p-value, effect size, and a confidence interval. A bare p-value is not enough.

---

### 5.11 Try it

Work these out first, then check below.

**Q1.** A test reports p = 0.03. Your manager says "so there is a 97% chance the new design is better." What do you say?

**Q2.** You plan an A/B test to detect a lift from 20% to 22% conversion, with 80% power. Roughly how does the users-per-arm number compare with the 10% to 11% example in 5.2: more or fewer? Why?

**Q3.** Eight users rate an app before and after a redesign. Which t-test, and why not the independent one?

**Q4.** Your A/B tool shows 10,300 users in control and 9,700 in treatment, on a planned 50/50 split. What do you check, and what do you do if it fails?

**Q5.** You test 15 page variants against control, each at alpha = 0.05, and one wins with p = 0.04. Is it a winner?

**Q6.** A colleague checks the dashboard every morning and stops the test on the first day p < 0.05. What is wrong, and what should they do instead?

**Answers**

1. No. p = 0.03 means: if the designs were truly equal, data this extreme would turn up 3% of the time. It is not the probability that either design is better. Report the lift with its CI.
2. Fewer. The lift is 2 points instead of 1, so the effect is bigger and easier to see. (statsmodels gives about 6,500 per arm instead of 14,700.)
3. Paired (`ttest_rel`). The same users are measured twice, so their before and after scores are linked. Pairing removes the user-to-user differences and makes the test much more sensitive.
4. A sample ratio mismatch check: `stats.chisquare([10_300, 9_700])` gives p of about 0.00002. The split is broken. Do not trust the results until you find the assignment or logging bug.
5. Probably not. With 15 tests, the chance of at least one p < 0.05 by luck is 1 - 0.95^15 = 54%. After a Bonferroni correction the bar is 0.05 / 15 = 0.0033, and 0.04 does not clear it. Re-test that variant on fresh traffic.
6. Peeking inflates false wins, to about 24% in the 5.9 simulation. Fix the sample size in advance with a power analysis and look once at the end, or use a sequential method built for repeated looks.

---
