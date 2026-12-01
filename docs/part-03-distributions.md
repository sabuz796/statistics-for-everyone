> ⚠️ **Generated file — do not edit here.** Edit `basic-statistics.md` at the
> repo root instead, then run `python3 split.py`.

## 📉 PART 3: Probability Distributions

*A distribution says how likely each outcome is.*

By the end of this part you can name the right distribution for a count, a wait or a share, answer "what is the chance of at least k?" in one line of scipy, and check by eye whether a column is close to normal.

### 3.1 What Is a Distribution?

A distribution answers: *"for each possible value, how likely is it?"*

It gives centre, spread, shape and tails in one picture.

![A normal height distribution with the area between 169 and 181 cm shaded](statistics-figures/probability-area.svg)

> **In words:** A single exact height has probability zero, but an interval has an
> area under the curve.

The two families:

| | Discrete | Continuous |
|---|---|---|
| What can take | countable values (0, 1, 2, 3) | any value in a range (height) |
| Probabilities | exact, sum to 1 | points have probability 0; **areas** matter |
| Written as | PMF | PDF |
| Drawn as | bars | a curve |

#### Notation

```text
X   ~  Normal(mu, sigma^2)     "X is distributed as Normal with mean mu and
                                variance sigma-squared"
P(X <= 4)                      "the probability that X is at most 4"
```

#### The five scipy functions you will use

Every distribution in `scipy.stats` has the same five tools. Learn them once.

| Function | Question it answers | Example |
|---|---|---|
| `pmf` / `pdf` | how tall is the bar or curve at x? | `binom.pmf(3, 10, 0.5)` = P(exactly 3) |
| `cdf` | P(X <= x), the area to the LEFT | `norm.cdf(1.5)` = 0.933 |
| `sf` | P(X > x), the area to the RIGHT (1 - cdf) | `norm.sf(1.5)` = 0.067 |
| `ppf` | which x has this much area to its left? | `norm.ppf(0.975)` = 1.96 |
| `rvs` | give me random draws | `norm.rvs(size=1000)` |

`ppf` is `cdf` run backwards. You give it a share, it gives you the cut-off. That is how every critical value in Parts 4 and 5 is found.

---

### 3.2 Discrete Distributions

#### Bernoulli: one trial, success or failure

```text
X ~ Bernoulli(p)
P(X = 1) = p        (success)
P(X = 0) = 1 - p    (failure)
E[X] = p        Var(X) = p(1-p)
```

**Real uses:** a customer clicks (1) or not (0). A user converts (1) or bounces (0).
A cell is defective (1) or fine (0).

This is the building block of yes/no models. Logistic regression predicts `P(Y = 1 | x)`.

---

#### Binomial: n independent Bernoulli trials, count the successes

```text
X ~ Binomial(n, p)

P(X = k) = C(n, k) * p^k * (1-p)^(n-k)     k = 0, 1, ... n

E[X] = np        Var(X) = np(1-p)        SD = sqrt(np(1-p))
```

Toss a coin 10 times, count heads. Trials must be independent and share the same p.

**Real uses:** how many defects in a batch of 100 items; how many clicks out of
1000 impressions; how many people out of 500 will churn.

**Worked example:** what is the probability of exactly 3 heads in 10 fair tosses?

```text
C(10,3) * 0.5^3 * 0.5^7 = 120 * 0.0009765625 = 0.1171875   -> about 11.7%
```

Sanity check with the mean and SD: 10 fair tosses give np = 5 heads on average, give or take sqrt(2.5) = 1.6. Three heads is a bit low, not shocking.

In real work you rarely want "exactly k". You want "at least k", and that is where a classic off-by-one bug hides:

```python
from scipy import stats

# a page converts 5% of visitors; 200 visitors today
n, p = 200, 0.05
print(stats.binom.mean(n, p), round(stats.binom.std(n, p), 2))  # 10.0 3.08

# chance of 15 OR MORE conversions on a normal day
print(round(stats.binom.sf(14, n, p), 4))   # 0.0781  correct: sf(k-1) = P(X >= k)
print(round(stats.binom.sf(15, n, p), 4))   # 0.0444  WRONG: this is P(X >= 16)
```

`sf(k)` gives P(X > k), strictly greater. For "at least k", pass `k - 1`. Here the bug nearly halves the answer.

So 15 conversions would happen by luck on about 8% of ordinary days. Not proof that something changed. Part 5 turns this exact idea into a test.

---

#### Poisson: counting rare events in a fixed interval

```text
X ~ Poisson(lambda)

            e^-lambda * lambda^k
P(X = k) = ---------------------        k = 0, 1, 2, ...
                  k!

E[X] = lambda          Var(X) = lambda
```

Calls per hour at a call centre. Cases per year of a rare illness. Typos per page.

Note that the mean equals the variance, both being lambda. The Poisson process
assumes events happen at a constant average rate, independently.

**Real uses:** the number of server errors per minute; the number of customers
arriving per hour; rare insurance claims.

**Worked example:** a website gets on average 3 errors per minute. What is the
probability of exactly 2 errors in the next minute?

```text
e^-3 * 3^2 / 2! = 0.0498 * 9 / 2 = 0.2240   -> about 22.4%
```

Lambda scales with the window. 3 errors per minute is 180 per hour, so for an hour you use Poisson(180).

Two checks before you trust it:

- The Poisson is also a shortcut for a binomial with many trials and a tiny p. 200 visitors at 5% has the same mean as Poisson(10), and the answers come out close (P(X >= 15) is 0.078 vs 0.083).
- Compare the mean and variance of your counts. If the variance is much bigger, the events clump (busy days, viral posts). That is called overdispersion, and the usual fix is a negative binomial model.

Poisson regression predicts counts like calls or arrivals that grow with exposure.

---

#### Geometric: trials until the first success

```text
X ~ Geometric(p)

P(X = k) = (1-p)^(k-1) * p        k = 1, 2, 3, ...

E[X] = 1/p        Var(X) = (1-p)/p^2
```

How many rolls until the first six? On average 1/p = 6. But the first six often comes much sooner or much later. The chance it comes within 3 rolls is 1 - (5/6)^3 = 0.42, the complement trick from 2.1.

**Real use:** number of customers who must be contacted before the first
purchase; the number of retries before success.

---

#### Hypergeometric: sampling without replacement

```text
X ~ Hypergeometric(N, K, n)

P(X = k) = C(K,k) * C(N-K, n-k) / C(N, n)

where N = population size, K = successes in population, n = sample size
```

Draw 5 cards from 52 and keep them out. Compared to
the binomial, the denominator shrinks after each draw, so the probabilities
change. That is the whole difference.

**Real use:** quality control. "Of 1000 chips, 50 are defective. I sample 20
without replacement. How many are defective?" On average nK/N = 20 x 50 / 1000 = 1.
The chance of finding none is 0.355, so one sample in three looks perfect even
though 5% of the batch is bad.

Rule of thumb: if your sample is under about 5% of the population, the binomial
gives nearly the same answer (0.358 here) and is simpler.

When to use which:

```text
with replacement    -> binomial        (e.g. tossing a coin, independent users)
without replacement -> hypergeometric  (e.g. sampling real customers from a list)
large N vs small n  -> hypergeometric approximates to binomial
```

---

#### Discrete Cheat Sheet

| Distribution | Counts | Parameters | E[X] | Var(X) | Use it for |
|---|---|---|---|---|---|
| Bernoulli | successes | p | p | p(1-p) | one yes/no trial |
| Binomial | successes in n trials | n, p | np | np(1-p) | n independent yes/no |
| Poisson | events in a fixed interval | lambda | lambda | lambda | rare events, constant rate |
| Geometric | trials to first success | p | 1/p | (1-p)/p^2 | waiting time |
| Hypergeometric | successes in a sample | N, K, n | nK/N | nK/N (1-K/N)(N-n)/(N-1) | sampling w/o replacement |

How to keep the three apart:

- Binomial = "how many successes out of n fixed trials?"
- Poisson = "how many events in a fixed time?" (the count has no fixed limit)
- Hypergeometric = "binomial, but I removed the successes as I went."

---

### 3.3 Continuous Distributions

#### Uniform: everything equally likely (the beginner's friend)

```text
X ~ Uniform(a, b)

              1
f(x) = -------------     for a <= x <= b
            b - a
           0        otherwise

E[X] = (a+b)/2        Var(X) = (b-a)^2 / 12
```

![Four density curves side by side: uniform, normal, exponential and beta](statistics-figures/distribution-shapes.svg)

> **In words:** Support and shape decide the model: flat, bell-shaped, right-skewed
> or bounded on [0,1].

**Uses:** random number generation; as a starting point for Monte Carlo
integration; modelling genuinely "no information" data.

---

#### Normal (Gaussian): the king of distributions

```text
X ~ Normal(mu, sigma^2)

               1               (x - mu)^2
f(x) = --------------- * exp( - ------------- )
       sigma*sqrt(2*pi)        2*sigma^2
```

A symmetric bell. Mean, median and mode sit together at the centre.

![Bell curve of the normal distribution with mean 70 and standard deviation 10, showing the 95% interval from 50.4 to 89.6 shaded](statistics-figures/normal-bell.svg)

> **In words:** A symmetric bell centred on the mean; 95% of values lie within mu ± 1.96 sigma.

Careful with notation: `N(mu, sigma^2)` takes variance, not SD. So `Normal(0, 1)` has SD 1.

Why the normal distribution is so important:

1. The Central Limit Theorem (Part 4) says the *sample mean* of almost any
   population is approximately normal, which is why it appears everywhere.
2. It is fully described by just two numbers, mu and sigma.
3. Sums, averages and other linear combinations of independent normals stay
   normal. That keeps the maths of averages and linear models simple.

One thing it does not mean: regression does not need normal x or y. It cares
about the residuals, and only for small-sample tests (Part 6.5).

**The Empirical Rule (68-95-99.7):**

| Share of data | Range | Real-world use |
|---|---|---|
| 68% | mu ± 1 sigma | the bulk of a normal distribution |
| 95% | mu ± 1.96 sigma | 95% of observations, not a CI for the mean |
| 99.7% | mu ± 3 sigma | a range you can call 'almost certain' |

Do not assume normality for income, house prices, city sizes, waiting times, most engagement counts. They skew right. Try `np.log1p` first, or a rank method from Part 7.

#### Is my data normal? Look, do not test

The best check is a Q-Q plot. It lines up your sorted data against where a normal distribution says the values should fall. Normal data sits on a straight line. A curve bending up at the right end means a long right tail.

```python
import numpy as np
import matplotlib.pyplot as plt
from scipy import stats

rng = np.random.default_rng(4)
income = rng.lognormal(mean=10, sigma=1, size=5000)   # skewed, like real income

fig, axes = plt.subplots(1, 2, figsize=(10, 4))
stats.probplot(income, plot=axes[0]);         axes[0].set_title("raw income")
stats.probplot(np.log(income), plot=axes[1]); axes[1].set_title("log(income)")
plt.tight_layout(); plt.show()

print(round(stats.skew(income), 2), round(stats.skew(np.log(income)), 2))  # 4.15 -0.07
```

The raw panel curves away hard. The logged panel is a straight line. That tells you to work with log(income).

Formal tests like Shapiro-Wilk exist, but they mislead in both directions. With 50,000 rows they flag tiny, harmless bends. With 15 rows they miss big ones. Trust the plot, and ask whether the bend is big enough to matter for what you are doing.

---

#### Standard Normal and Z-scores

```text
Z = (X - mu) / sigma        ~  Normal(0, 1)
```

![Normal curve with the 68.3%, 95.4% and 99.7% regions shaded at one, two and three standard deviations](statistics-figures/normal-empirical-rule.svg)

> **In words:** About 68% of data lies within 1 sigma, 95% within 2, and 99.7% within 3.

Example: scores follow `N(70, 10^2)`. What is the chance of a score above 85?

```text
z = (85 - 70)/10 = 1.5
P(Z > 1.5) = 1 - 0.9332 = 0.0668     -> about 6.7%
```

**In code:**

```python
from scipy import stats

mu, sigma = 70, 10
z = (85 - mu) / sigma
print(stats.norm.cdf(z))          # 0.9332  (area to the LEFT)
print(stats.norm.sf(z))           # 0.0668  (the answer) -- survival function
print(stats.norm.ppf(0.95))       # 1.6449  (the 95th percentile / z critical)
```

**Percentiles you should memorise:**

| Percentile | z |
|---|---|
| 90th | 1.28 |
| 95th | 1.645 |
| 97.5th | 1.96 |
| 99th | 2.576 |

> **Two-sided vs one-sided:** a 95% confidence interval uses z = 1.96 (which
> leaves 2.5% in each tail). A 95% *one-sided* threshold uses z = 1.645 (all
> 5% in one tail). This is a very common exam and coding mistake.

---

#### Log-normal: when the log is normal

If log(X) is normal, X is log-normal. It is the shape of income, house prices,
order values, app response times: anything that grows by multiplying (a 10%
raise, a 5% price jump) rather than by adding.

```text
log(X) ~ Normal(mu, sigma^2)     X > 0, long right tail

median = e^mu
mean   = e^(mu + sigma^2 / 2)    always above the median
```

For the income example above, mu = 10 and sigma = 1. The median is
e^10 = 22,026 and the mean is e^10.5 = 36,316. The mean sits 65% above the
median, purely because of the tail. That is the Part 1 salary story, now with a
formula.

What to do with it: take logs, run your normal-based tools on the logs, and
translate back. On the log scale, a fixed gap means a fixed ratio on the
original scale, so results read as "20% higher" rather than "4,000 higher"
(more in Part 7.1).

---

#### Exponential: "waiting time" distribution

```text
X ~ Exponential(lambda)

f(x) = lambda * exp(-lambda * x)    x >= 0

E[X] = 1/lambda      Var(X) = 1/lambda^2      SD = 1/lambda
```

**Memory hook: the mean and the standard deviation are the same number.**

Think of it this way: the waiting time between buses that arrive at a constant random
rate. The memoryless property:

```text
P(X > t + s | X > t) = P(X > s)
```

Once you have already waited 10 minutes, your expected *additional* wait is the
same as if you had just arrived. Past waiting tells you nothing.

**Worked example:** buses arrive at random, on average every 10 minutes
(lambda = 0.1 per minute). What is the chance you wait more than 15 minutes?

```text
P(X > 15) = e^(-0.1 * 15) = e^-1.5 = 0.223   -> about 22%
```

In scipy, `stats.expon.sf(15, scale=10)`. Note scipy wants `scale = 1/lambda`,
the mean wait, not the rate. Passing the rate is a common bug.

**Real uses:** time to the next customer arrival; time between support tickets;
gaps between server errors. This is the backbone of queueing theory.

Memoryless is also its limit. Machines and customers age: a five-year-old laptop
is more likely to fail this month than a new one. When the risk changes with
time, **Weibull** is the standard choice for "how long until this fails".

---

#### Beta: the distribution of a probability (used in A/B tests and optimisation)

```text
X ~ Beta(a, b),  a, b > 0

           x^(a-1) * (1-x)^(b-1)
f(x) = ---------------------------------      0 <= x <= 1
                 B(a, b)

E[X] = a/(a+b)      Var(X) = ab / [ (a+b)^2 (a+b+1) ]
```

**What it models:** an *unknown probability*. a and b encode how much you
believe success is and how confident you are.

Think of it this way: before seeing any data, you might have no idea what the
coin's bias is, so every value from 0 to 1 is equally plausible. That flat belief
is `Beta(1, 1)`. After 7 heads and 3 tails, your updated belief is `Beta(8, 4)`:
centred near 0.67, but still wide (SD about 0.13) because 10 tosses is not much. This is
exactly the machinery behind **Bayesian A/B testing** and behind the sampling
distributions used in bandits and Bayesian optimisation.

The update rule is simple enough to do in your head: start from Beta(a, b), add
the successes to a and the failures to b. From `Beta(8, 4)` you can ask
direct questions, such as "how likely is it that this coin favours heads?"
(`stats.beta.sf(0.5, 8, 4)` = 0.89).

---

#### Poisson vs Exponential: do not confuse them

```text
Poisson:      "how MANY events in an interval?"   (discrete count)
Exponential:  "how LONG until the next event?"      (continuous wait)
They are two views of the same underlying process.

3 errors per minute on average   <->   a mean gap of 1/3 minute (20 seconds)
                                       between errors
```

---

### 3.4 Continuous Cheat Sheet

| Distribution | Shape | Support | E[X] | Var(X) | Use it for |
|---|---|---|---|---|---|
| Uniform | flat | [a, b] | (a+b)/2 | (b-a)^2/12 | no information; simulation |
| Normal | bell, symmetric | (-inf, inf) | mu | sigma^2 | the default continuous model |
| Log-normal | right-skewed, positive | (0, inf) | e^(mu + sigma^2/2) | (e^sigma^2 - 1) e^(2mu + sigma^2) | income, prices, response times |
| Exponential | decaying, right-skewed | [0, inf) | 1/lambda | 1/lambda^2 | waiting times |
| Beta | U-shape or bell on [0,1] | [0, 1] | a/(a+b) | ab/[(a+b)^2(a+b+1)] | unknown probabilities |
| Student t | bell, fatter tails | (-inf, inf) | mu | sigma^2 * df/(df-2) for df > 2 | small samples, unknown sigma |

---

### 3.5 Choosing a Distribution (a decision flow)

```mermaid
flowchart TD
    S{"Is the outcome<br/>a COUNT?"}
    S -->|Yes| T{"Successes out of a<br/>fixed number of trials?"}
    S -->|No| W{"Is it a WAITING TIME<br/>until an event?"}
    T -->|Yes| R{"Drawing without replacement<br/>from a small population?"}
    R -->|Yes| HY["HYPERGEOMETRIC"]
    R -->|No| BI["BINOMIAL<br/>(p tiny, n large: Poisson approx.)"]
    T -->|No| K{"Events in a fixed time<br/>or space, no upper limit?"}
    K -->|Yes| PO["POISSON"]
    K -->|"No: trials until<br/>the first success"| GE["GEOMETRIC"]
    W -->|Yes| EX["EXPONENTIAL"]
    W -->|No| U{"A probability or share<br/>between 0 and 1?"}
    U -->|Yes| BE["BETA"]
    U -->|No| N{"Roughly bell-shaped<br/>and symmetric?"}
    N -->|Yes| NO["NORMAL"]
    N -->|"No: right-skewed,<br/>non-negative"| G["LOG-NORMAL or GAMMA"]
    style S fill:#f6e8ff,stroke:#8250df,stroke-width:2px
    style BI fill:#dbeafe,stroke:#0969da,stroke-width:2px
    style PO fill:#dbeafe,stroke:#0969da
    style GE fill:#dbeafe,stroke:#0969da
    style EX fill:#dbeafe,stroke:#0969da
    style BE fill:#dbeafe,stroke:#0969da
    style NO fill:#dbeafe,stroke:#0969da
    style HY fill:#dcfce7,stroke:#1a7f37
    style G fill:#fff4e5,stroke:#bc4c00
```

```python
from scipy import stats
import numpy as np

# discrete
print(stats.binom.pmf(3, 10, 0.5))     # 0.117  P(exactly 3 heads in 10 tosses)
print(stats.binom.cdf(3, 10, 0.5))     # 0.172  P(3 or fewer)
print(stats.binom.mean(10, 0.5), stats.binom.std(10, 0.5))   # 5.0 1.58
print(stats.poisson.pmf(2, 3))          # 0.224  exactly 2, rate 3
print(stats.geom.cdf(3, 1/6))           # 0.421  first six within 3 rolls
print(stats.hypergeom.pmf(k=0, M=1000, n=50, N=20))   # 0.355  no bad chips in 20

# continuous
print(stats.norm.pdf(1.5), stats.norm.cdf(1.5))   # 0.130 0.933
print(stats.expon.sf(15, scale=10))     # 0.223  wait > 15 min, mean wait 10
print(stats.beta.sf(0.5, 8, 4))         # 0.887  P(coin favours heads | 7H, 3T)
print(stats.t.cdf(2.2, df=19))          # 0.980

# random draws work the same way for every distribution
rng = np.random.default_rng(0)
print(stats.poisson.rvs(3, size=10, random_state=rng))   # ten simulated minutes
```

---

### 3.6 Try it

Work these out first, then check below. Use scipy for the arithmetic if you like.

**Q1.** Which distribution fits each? (a) Number of support tickets per hour. (b) Whether one user clicks an ad. (c) Clicks out of 1,000 ad views. (d) Minutes until the next ticket. (e) A conversion rate you are unsure about.

**Q2.** A product has a 2% defect rate. You test 50 items. What is the chance of at least one defect?

**Q3.** A shop averages 4 orders per hour. What is the chance of no orders in the next 30 minutes?

**Q4.** Heights are N(170, 8^2) in cm. What share of people are taller than 186 cm? What height marks the tallest 5%?

**Q5.** Your code says `stats.binom.sf(10, 100, 0.08)`. Your manager asked for "the chance of at least 10 successes". Is the code right?

**Answers**

1. (a) Poisson. (b) Bernoulli. (c) Binomial. (d) Exponential. (e) Beta.
2. 1 - 0.98^50 = 1 - 0.364 = 0.636, about 64%. In scipy: `stats.binom.sf(0, 50, 0.02)`.
3. Half an hour means lambda = 4 x 0.5 = 2. P(0) = e^-2 = 0.135, about 14%.
4. z = (186 - 170) / 8 = 2, so `stats.norm.sf(2)` = 0.023, about 2.3%. The tallest 5% start at `stats.norm.ppf(0.95, 170, 8)` = 170 + 1.645 x 8 = 183.2 cm.
5. No. `sf(10)` is P(X > 10), which is "at least 11". For "at least 10", use `sf(9)`.

---
