> ⚠️ **Generated file — do not edit here.** Edit `basic-statistics.md` at the
> repo root instead, then run `python3 split.py`.

## 🔍 PART 4: Sampling and Estimation

*This is where statistics becomes genuinely powerful: drawing conclusions about
millions from an inspection of a thousand.*

By the end of this part you can draw a fair sample in pandas, spot the biases that more data will not fix, tell an SD from an SE, and build and explain a confidence interval.

### 4.1 Population vs Sample: The Core Idea

We almost **never** measure the whole population. We measure a sample and then *guess*
about the population, quantifying how badly we might be wrong.

"But I have every row in my database." Even then, you usually want to say
something about *next* month's customers, or the users who have not signed up
yet. This year's data is a sample of that bigger story.

```mermaid
flowchart LR
    P["POPULATION<br/>(the truth we want)<br/>10,000 customers"] --> S["SAMPLE<br/>(what we can afford)<br/>500 surveyed"]
    P -.->|"mu, sigma, p"| P2["parameters<br/>(Greek letters)"]
    S -.->|"x-bar, s, p-hat"| S2["statistics<br/>(Latin letters)"]
    S --> E["estimate mu from x-bar<br/>and quantify the error<br/>(confidence interval)"]
    style P fill:#dbeafe,stroke:#0969da
    style S fill:#dcfce7,stroke:#1a7f37
    style P2 fill:#ffffff,stroke:#57606a
    style S2 fill:#ffffff,stroke:#57606a
    style E fill:#fff4e5,stroke:#bc4c00
```

**The words to get right:**

| About the population | About the sample |
|---|---|
| parameter | statistic |
| mu, sigma, p, N | x-bar, s, p-hat, n |

You cannot weigh every person in India to find the average weight.
You weigh 10,000 of them, a good unbiased sample, and your sample mean is your
*best estimate* of the population mean. The CI tells you how much to trust it.

**Sampling error** = the difference between the sample statistic and the true
population parameter. It is unavoidable, and its size is predictable: it shrinks
as `1/sqrt(n)`.

```text
  To halve the margin of error, you must QUADRUPLE the sample size.
  (95% margin for a proportion near 50%)
  n = 1,000   -> MOE ~ +/- 3.1 percentage points
  n = 4,000   -> MOE ~ +/- 1.55
  n = 10,000  -> MOE ~ +/- 1.0
```

This is why small polls are noisy and why "we surveyed 30 people" is not enough
for most claims.

---

### 4.2 Sampling Methods

#### 1. Simple Random Sampling (SRS)

Every member has an **equal** chance of being chosen. The gold standard.

**How:** number everyone, then use a random number generator to pick n.

**Weakness:** can be unlucky and get an unrepresentative group by chance.

#### 2. Systematic Sampling

Pick every kth element: `k = N / n`.

```text
Population of 1000, want 100  ->  k = 10  ->  pick 7th, 17th, 27th, ...
```

The trap: if the population has a hidden *period* matching k (e.g. a list
ordered by department, and k = 12), you systematically over-select some groups.
**Randomise the starting point** to avoid this.

#### 3. Stratified Sampling

**First divide the population into meaningful subgroups (strata), then sample
proportionally from each.**

```mermaid
flowchart TD
    A["1. Simple random<br/>every member equally likely<br/>(the gold standard)"]
    B["2. Systematic<br/>every kth member<br/>randomise the start"]
    C["3. Stratified<br/>split into groups, sample<br/>proportionally from each"]
    D["4. Cluster<br/>pick whole groups,<br/>survey everyone inside"]
    E["5. Convenience / voluntary<br/>whoever is nearby or responds"]
    Q{"Which one?"} --> A & B & C & D & E
    W["Rule of thumb:<br/>stratified for ACCURACY<br/>cluster for COST / simplicity"]:::note
    C ~~~ W
    E --- N["Most common fatal flaw<br/>in student projects"]:::warn
    style A fill:#dbeafe,stroke:#0969da
    style B fill:#dbeafe,stroke:#0969da
    style C fill:#dcfce7,stroke:#1a7f37
    style D fill:#dcfce7,stroke:#1a7f37
    style E fill:#fee2e2,stroke:#cf222e
    style Q fill:#ffffff,stroke:#57606a
    classDef note font-size:11px,fill:#f6f8fa,stroke:#d0d7de
    classDef warn font-size:11px,fill:#fff4e5,stroke:#bc4c00
```

Stratified sampling **guarantees** representation, so it usually gives tighter
estimates than SRS.

**Use when:** you want to compare across groups (city, gender, product type), or
you know some strata are far more variable than others, in which case you can
sample those *more*. That choice is **proportionate vs Neyman allocation**.

#### 4. Cluster Sampling

Divide into natural groups, randomly select some groups, then survey
**everyone** in the selected groups.

```text
Choose 5 schools at random, survey all students in those 5.
```

It is **cheaper than stratified**, since you do not need to reach every subgroup
individually, but **less precise**: you get 5 "points" of information instead of
hundreds.

**Rule of thumb:** stratified for *accuracy* (you already have subgroup info),
cluster for *cost/simplicity* (you cannot easily reach individuals).

#### 5. Convenience and Voluntary Response: the biased ones

- **Convenience:** survey whoever is nearby, your friends, the people who
  responded on social media. Used constantly and dangerously.
- **Voluntary response:** people choose to participate. People with strong
  opinions are far more likely to answer, so the result is systematically
  skewed.

> **In a data science project, the most common fatal error is a convenience
> sample.** A survey of your classmates is not a study of Indian consumers, no
> matter how large it is.

#### Sampling in pandas

Simple random and stratified samples are one line each:

```python
import numpy as np, pandas as pd

rng = np.random.default_rng(0)
df = pd.DataFrame({
    "city":  rng.choice(["Delhi", "Mumbai", "Pune"], 10_000, p=[0.6, 0.3, 0.1]),
    "spend": rng.lognormal(6, 1, 10_000).round(),
})

# simple random sample: every row equally likely
srs = df.sample(n=200, random_state=1)

# stratified: 2% from EACH city, so the city mix is exact
strat = df.groupby("city").sample(frac=0.02, random_state=1)

print(df["city"].value_counts(normalize=True).round(2).to_dict())     # the population
print(srs["city"].value_counts(normalize=True).round(2).to_dict())    # close, by luck
print(strat["city"].value_counts(normalize=True).round(2).to_dict())  # 0.6 / 0.3 / 0.1
```

You already use stratified sampling if you have written
`train_test_split(..., stratify=y)`. It keeps the share of each class the same in
train and test, which matters most when one class is rare.

---

### 4.3 Bias: The Silent Killer

**Bias is a systematic error that does not shrink as you collect more data.**
It is far more dangerous than random sampling error.

The famous warning is the 1936 US election. A magazine, the *Literary Digest*,
mailed millions of ballots to people listed in phone books and car registrations,
got about 2.4 million back, and predicted a clear loss for Roosevelt. He won in a
landslide. In the Great Depression, people with phones and cars were richer than
average, and the people who chose to reply were not typical either. A pollster
with a far smaller but better-chosen sample called it right. A huge biased sample
just gives you the wrong answer with great confidence.

![A two-by-two grid of targets: low bias with low variance hits the centre, high bias with low variance clusters tightly off-centre, low bias with high variance scatters around the centre, and high bias with high variance scatters off-centre](statistics-figures/precision-vs-accuracy.svg)

> **In words:** Random error shrinks with more data. Bias does not, which needs a
> better study design.

*(The top-left is the best. The bottom-right is the worst. The top-right is the
sneaky one: tight, confident, and wrong.)*

#### Types of bias you must know

| Bias | What it is | Real example |
|---|---|---|
| **Selection** | sample differs from population | surveying only gym members about diet |
| **Survivorship** | only "survivors" remain in the data | studying only planes that did *not* crash (Abraham Wald) |
| **Non-response** | non-respondents differ from respondents | income survey where the rich decline to answer -> results skew low |
| **Response** | people answer inaccurately | under-reporting alcohol, income or health |
| **Measurement** | bad instrument or definition | a watch that runs slow |
| **Recall** | memory is imperfect | "how much did you drink last year?" |
| **Voluntary response** | self-selected participants | online polls, customer satisfaction forms |
| **Confirmation** | you look where you expect to find it | only analysing metrics that support your pet theory |
| **Data leakage** | the model sees future/other info | a feature that only exists after the outcome |

**Abraham Wald's survivorship story:** during World War II, Wald examined
planes that returned from missions. The wings and fuselage had many bullet
holes. The engines had few. A naive reading says "reinforce the wings, that is
where the damage is." Wald read it the other way: **planes hit in the engines
did not come back.** The holes you see are the damage a plane survived. You must
reinforce where the returning planes have *few* holes. The insight generalises:
**your dataset contains only the cases that survived the process you are trying
to understand.** Always ask: *who or what is missing from this data, and would
they look different?*

#### Missing data matters too

```text
  Missing Completely At Random (MCAR)  -> data vanishes for no reason related
                                          to anything. Rare in practice.
  Missing At Random (MAR)              -> missingness depends on other
                                          OBSERVED variables. Dropping rows can
                                          bias results; impute using those
                                          variables (e.g. multiple imputation).
  Missing Not At Random (MNAR)         -> missingness depends on the value
                                          itself. e.g. rich people do not
                                          report income.  -> BIASED
```

`df.dropna()` silently assumes MCAR. Knowing the difference is a genuine
interview-worthy skill.

Two quick checks before you drop or fill anything:

- `df.isna().mean()` shows the share missing in each column. A column that is 40% empty needs a decision, not a default.
- Compare rows with and without the gap. If customers with no recorded income also spend much less, the missingness is telling you something. That is a hint it is not MCAR.

---

### 4.4 The Central Limit Theorem (CLT)

The CLT says: whatever shape your data has, the *distribution of its mean*
becomes approximately normal as the sample grows.

The CLT is an averaging machine. Take a wild, lumpy set of numbers,
average them, and the result smooths out into a nice bell curve. This is why
two well-run polls of 1,000 people land close to each other, even though
individual opinions are scattered and polarised.

**The formal statement:**

```text
  Let X1, X2, ... Xn be i.i.d. random variables with mean mu and
  finite variance sigma^2. Then:

  X-bar  ~  N( mu ,  sigma^2/n )     for large n

  Equivalently:  (X-bar - mu) / (sigma/sqrt(n))  ~  N(0, 1)
```

Three things to remember:

1. The CLT works for *any* population (skewed, bimodal, uniform). It needs only
   independent draws from the same population with a finite variance, which is
   what makes it so powerful.
2. The centre stays at mu (unbiased).
3. The spread shrinks as `1/sqrt(n)`. Your estimate gets more precise with more
   data, and you can predict exactly how much.

![Four panels on one axis showing a right-skewed population and the sampling distribution of its mean at n = 1, 5, 30 and 200, which becomes bell-shaped and narrower as n grows](statistics-figures/clt-panels.svg)

> **In words:** The population is right-skewed, but the distribution of its mean
> approaches a bell curve as n grows, and narrows: the spread falls from 2.22 to
> 0.16, in step with 1/sqrt(n).

Two caveats (say these in any interview):

1. You need a reasonably large n. Rule of thumb: n >= 30 for a decent
   approximation, and **more** if the population is very skewed or has outliers.
2. It applies to the *mean* (and sum), not to the raw data. Your original data
   will never become normal by increasing n. Only the distribution of the average
   does.

**What CLT buys you:**

```text
  standard error of the mean   =  sigma / sqrt(n)
  confidence interval for mu    =  x-bar  +/-  z * (s / sqrt(n))
  test statistic (large n)      =  (x-bar - mu) / (s / sqrt(n))   ~ z
```

The key piece is `sigma / sqrt(n)`, the spread of the *average*. That single
fact is the engine behind most of Part 5.

#### SD vs SE: the mix-up to avoid

```text
SD (standard deviation) : how much INDIVIDUAL values vary      s
SE (standard error)     : how much your AVERAGE would vary     s / sqrt(n)
                          if you repeated the study
```

Delivery times with SD 12 minutes, from 100 orders. Individual orders swing by
about 12 minutes. The average of 100 orders would only swing by 12 / 10 = 1.2
minutes from study to study. More data shrinks the SE. It does not shrink the
SD, because customers do not get more alike just because you counted more of
them.

Report the SD when you describe the data ("orders vary a lot"). Report the SE,
or better a CI, when you describe how sure you are of the average.

```python
import numpy as np
import matplotlib.pyplot as plt
rng = np.random.default_rng(42)

# a horribly skewed population
pop = rng.exponential(scale=2, size=1_000_000)
print(f"population mean = {pop.mean():.3f}, sd = {pop.std():.3f}")

for n in [1, 5, 30, 100]:
    means = [rng.choice(pop, n, replace=True).mean() for _ in range(5000)]
    print(f"n={n:4d}  mean of means = {np.mean(means):.3f}  "
          f"sd of means = {np.std(means):.3f}  (theory: {pop.std()/np.sqrt(n):.3f})")

# visual: the CLT in action
fig, axes = plt.subplots(1, 4, figsize=(16, 3.5), sharey=True)
for ax, n in zip(axes, [1, 5, 30, 200]):
    m = [rng.choice(pop, n, replace=True).mean() for _ in range(4000)]
    ax.hist(m, bins=40, density=True)
    ax.set_title(f"n = {n}")
plt.suptitle("Sampling distribution of the mean (exponential population)")
plt.tight_layout(); plt.show()
```

---

### 4.5 Point Estimate vs Interval Estimate

- **Point estimate:** a single number. `x-bar = 52.3 kg`. Precise-sounding, but it
  gives no idea of the error, so a point estimate on its own is misleading.
- **Interval estimate:** a range. `52.3 kg, plus or minus 1.8 kg`. Honest about
  the uncertainty.

> An A/B test reported as "variant B gave 12.4% conversion" is useless. With a
> standard error of 1.5 points, you cannot tell whether B beat A. You need the
> interval.

#### Finding point estimates: maximum likelihood in five minutes

Where do estimates like x-bar come from? One idea covers most cases: pick the
parameter value that makes the data you saw most probable.

Flipping a coin 100 times with 63 heads. For a guess p, the chance of exactly
that outcome is `L(p) = p^63 * (1-p)^37`. Which p makes 63 heads least
surprising? Take the log (turns powers into sums), differentiate, set to zero:

```text
log L = 63*log(p) + 37*log(1-p)
d/dp  = 63/p - 37/(1-p) = 0   ->   p-hat = 63/100 = 0.63
```

The estimate is just the sample share. Same recipe gives more:

```text
Bernoulli (k wins in n tries)  ->  p-hat = k/n
Poisson counts                 ->  lambda-hat = x-bar
Normal mean (sigma known)      ->  mu-hat = x-bar
Normal variance                ->  sigma^2-hat = (1/n)*SUM(xi - x-bar)^2
```

Note the last line divides by n, not n-1. Maximum likelihood is slightly
biased here, and Bessel's n-1 correction from Part 1 fixes exactly that.

A cousin called the method of moments sets sample moments equal to theory
moments (x-bar = mu) and solves. Same answers in these cases, less general
otherwise. Most model fitting in machine learning, including logistic
regression in Part 7, is maximum likelihood under the hood.

```python
import numpy as np
rng = np.random.default_rng(11)

tosses = rng.binomial(1, 0.63, size=100)
print("MLE p-hat:", round(float(tosses.mean()), 3))   # ~0.63, matches k/n

counts = rng.poisson(4.2, size=2000)
print("MLE lambda-hat:", round(float(counts.mean()), 3))  # ~4.2, matches x-bar

x = rng.normal(68, 12, size=500)
print("MLE mu-hat:", round(float(x.mean()), 2))       # ~68
print("MLE sigma2 (n):", round(float(((x - x.mean())**2).mean()), 2))
print("sample var (n-1):", round(float(x.var(ddof=1)), 2))  # a touch larger

# what a model library does under the hood: search for the best parameter.
# waiting times, exponential with an unknown rate lambda
from scipy import stats, optimize
waits = rng.exponential(scale=4, size=300)

def neg_log_lik(lam):
    return -np.sum(stats.expon.logpdf(waits, scale=1 / lam))

best = optimize.minimize_scalar(neg_log_lik, bounds=(0.01, 5), method="bounded")
print("searched lambda-hat:", round(best.x, 4))           # the optimiser's answer
print("formula 1/x-bar   :", round(1 / waits.mean(), 4))  # the same number
```

The optimiser and the pen-and-paper formula agree. For models with no neat
formula, such as logistic regression, the search is all there is. That is what
`.fit()` is doing.

---

### 4.6 Confidence Intervals

**A confidence interval is a range of plausible values for the true parameter.**

**The 95% confidence interval, two versions:**

```text
  (1)  x-bar  +/-  1.96 * (s / sqrt(n))                  (large n, z)
  (2)  x-bar  +/-  t(alpha/2, n-1) * (s / sqrt(n))       (small n, t)
```

**Step by step:**

```text
  Step 1:  Compute x-bar and s
  Step 2:  Standard error = s / sqrt(n)
  Step 3:  Critical value (z for 95% two-sided = 1.96)
  Step 4:  Margin of error = critical value * standard error
  Step 5:  CI = (x-bar - MoE,  x-bar + MoE)
```

**Worked example:** 100 students, mean marks = 68, SD = 12.

```text
  SE        = 12 / sqrt(100) = 1.2
  MoE       = 1.96 * 1.2      = 2.352
  95% CI    = (68 - 2.35, 68 + 2.35) = (65.65, 70.35)
```

How to interpret it, which is the part everyone gets wrong:

**Correct:**
> *"We are 95% confident that the true mean mark of all students lies between
> 65.65 and 70.35."*

**Incorrect:**
> *"There is a 95% chance the true mean is between 65.65 and 70.35."*

The difference matters because the parameter is a **fixed but unknown** number.
It is either in the interval or it is not, and there is no randomness about it.
What is random is **the interval itself**. Before you collect the data, the
method will produce a range that covers the truth 95% of the time. Once you have
the data, the range is just a number.

Correct mental image: imagine repeating the whole study 20,000 times with fresh
samples. About 19,000 of the resulting intervals would contain the true mean.
Your particular interval is one draw from that family.

![Twenty independently computed 95% confidence intervals, nineteen covering the fixed true mean and one missing it](statistics-figures/ci-coverage.svg)

> **In words:** Repeat the study and about 95% of intervals will cover the truth. The
> other 5% are meant to miss.

One more trap: a CI for the mean is not a range for single values. (65.65, 70.35)
says where the *average* mark probably is. It does not say 95% of students score
in that range. With an SD of 12, individual marks spread far wider, roughly
68 +/- 1.96 x 12 = (44.5, 91.5). That wider range is a prediction interval.

#### See the 95% for yourself

Simulate 10,000 studies where you know the truth, build an interval each time,
and count how often it covers the truth. Do it with z and with t, at a small
and a normal sample size:

```python
import numpy as np
from scipy import stats

rng = np.random.default_rng(5)
true_mean, sd, reps = 50, 10, 10_000

for n in [5, 30]:
    x = rng.normal(true_mean, sd, size=(reps, n))    # 10,000 studies of size n
    m = x.mean(axis=1)
    se = x.std(axis=1, ddof=1) / np.sqrt(n)
    for name, crit in [("z", 1.96), ("t", stats.t.ppf(0.975, n - 1))]:
        covered = (m - crit * se <= true_mean) & (true_mean <= m + crit * se)
        print(f"n={n:2d}  {name}: {covered.mean():.3f}")
# n= 5  z: 0.882   <- promised 95%, delivered 88%
# n= 5  t: 0.953
# n=30  z: 0.941
# n=30  t: 0.950
```

With 5 rows, the z interval quietly breaks its promise. The t interval keeps it.
That is the whole reason t exists: it pays for not knowing sigma with a slightly
wider interval.

**Confidence levels:**

| Level | Critical value (z) | Wider or narrower? |
|---|---|---|
| 90% | 1.645 | narrower, less confident |
| **95%** | **1.96** | **the standard choice** |
| 99% | 2.576 | wider, more confident |

**Choosing a level:** 95% is a fine default. Use 99% when a wrong decision is
very costly (drug safety, aviation, nuclear). Being "more confident" always means
a **wider, less precise** interval, and you cannot have both.

Why 95% and not 99%? Because 95% gives a *useful* precision at a *reasonable*
error rate. There is nothing magic about 0.95; it is a convention that balances
precision against the risk of a false conclusion.

#### Confidence intervals for other quantities

```text
  Proportion (p-hat):   p-hat  +/-  z * sqrt( p-hat(1-p-hat)/n )
  Difference in means:  (x1-bar - x2-bar)  +/-  z * sqrt(s1^2/n1 + s2^2/n2)
  Ratio of variances:   F-distribution
  Correlation:          Fisher z-transformation
```

**Proportion CI note:** a **Wald interval** (`p +/- 1.96*SE`) performs badly for
small n or p near 0 or 1. Use the **Wilson score interval** instead
(`statsmodels.stats.proportion.proportion_confint(..., method="wilson")`). This is a real,
practical gotcha: for 3 successes out of 20, the Wald formula gives
(-0.006, 0.306). A negative rate is impossible. (statsmodels quietly clips it to
0, which hides the problem.) Wilson gives (0.052, 0.360), which is sensible.

**Choosing your sample size (planning ahead):**

```text
  For estimating a mean with margin of error E (95% confidence):
  n = (1.96 * sigma / E)^2

  For estimating a proportion within margin E:
  n = 1.96^2 * p(1-p) / E^2      (worst case p = 0.5 gives n = 0.9604 / E^2)
```

```text
  n for 95% CI, +/- 3% :  n = 0.9604 / 0.03^2 = 1068
  n for 95% CI, +/- 2% :  n = 0.9604 / 0.02^2 = 2401
  n for 95% CI, +/- 1% :  n = 0.9604 / 0.01^2 = 9604
```

Notice what is missing: the population size. About 1,068 people give +/- 3% for
a city or for a whole country. Precision depends on how many you ask, not on
what fraction of the population they are (as long as the population is much
bigger than the sample).

```python
import numpy as np
from scipy import stats

x = np.random.default_rng(1).normal(68, 12, size=100)
n = len(x); mean = x.mean(); s = x.std(ddof=1)
se = s / np.sqrt(n)

print(f"mean={mean:.3f}  sd={s:.3f}  se={se:.3f}")

# 95% CI, two ways -- both should agree closely
print(f"z-based : ({mean - 1.96*se:.3f}, {mean + 1.96*se:.3f})")
tcrit = stats.t.ppf(0.975, df=n-1)          # n-1 because sigma is unknown
print(f"t-based : ({mean - tcrit*se:.3f}, {mean + tcrit*se:.3f})")

# proportion CI (Wilson is the reliable one)
from statsmodels.stats.proportion import proportion_confint
successes, total = 47, 100
print("wilson:", proportion_confint(successes, total, method="wilson"))
print("wald  :", proportion_confint(successes, total, method="normal"))
print(proportion_confint(successes, total, method="beta"))   # exact (Clopper-Pearson)
```

---

### 4.7 Try it

Work these out first, then check below.

**Q1.** A food app wants to know how happy its users are. It shows a pop-up survey to users who open the app this week. Name two biases.

**Q2.** 400 delivery times have mean 32 minutes and SD 10. What is the SE of the mean? What is the 95% CI?

**Q3.** A colleague says "SD is 10, so our average is accurate to about 10 minutes." What is wrong?

**Q4.** You want to estimate a conversion rate within +/- 2 percentage points, 95% confidence, with no idea of the rate. How many users do you need? Does it matter whether you have 1 lakh (100,000) or 1 crore (10 million) users?

**Q5.** 2 out of 25 trial users upgraded. Which CI method should you use, and why not Wald?

**Q6.** True or false: "95% CI (30.0, 34.0) means 95% of deliveries take between 30 and 34 minutes."

**Answers**

1. Selection bias: only active users who open the app this week are asked, and people who quit unhappy are missing (survivorship too). Voluntary response: people who bother to answer pop-ups are not typical.
2. SE = 10 / sqrt(400) = 0.5. CI = 32 +/- 1.96 x 0.5 = (31.02, 32.98).
3. The SD describes single deliveries. The average is far more stable: its SE is 0.5 minutes with 400 orders.
4. n = 0.9604 / 0.02^2 = 2,401. The total user count does not matter, as long as it is much bigger than the sample.
5. Wilson. With a small n and a rate near 0, Wald is too narrow and its lower end can drop below 0.
6. False. It is about the *average* delivery time. Single deliveries spread much wider.

---
