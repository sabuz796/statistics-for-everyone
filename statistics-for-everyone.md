# 📊 Statistics for Everyone

### The friendly, slightly silly, completely honest guide to the statistics you already use every day

> **Promise:** no scary Greek-letter soup without a translation, no "it is trivial to show that…", and no feeling stupid. Every idea gets a plain sentence first, a real-life picture second, and the math only after you already understand what it's for.

---

## 📑 Table of Contents

- [👋 Before We Start](#-before-we-start)
- [🎯 Part 0: What Statistics Actually Is](#-part-0-what-statistics-actually-is)
- [📊 Part 1: Describing Data (What Does My Data Look Like?)](#-part-1-describing-data-what-does-my-data-look-like)
- [🎲 Part 2: Probability (The Math of "Maybe")](#-part-2-probability-the-math-of-maybe)
- [📉 Part 3: Distributions (The Shapes Data Likes to Make)](#-part-3-distributions-the-shapes-data-likes-to-make)
- [🔍 Part 4: Sampling and Estimation (Guessing Big from Small)](#-part-4-sampling-and-estimation-guessing-big-from-small)
- [🧪 Part 5: Hypothesis Testing (Is It Real or Is It Luck?)](#-part-5-hypothesis-testing-is-it-real-or-is-it-luck)
- [🧮 Part 6: Regression (Drawing the Line, and Knowing Its Limits)](#-part-6-regression-drawing-the-line-and-knowing-its-limits)
- [🛠 Part 7: When Real Data Misbehaves](#-part-7-when-real-data-misbehaves)
- [🏁 Part 8: The Whole Journey in One Project](#-part-8-the-whole-journey-in-one-project)
- [📎 Appendices](#-appendices)
  - [A. Formula Sheet (with translations)](#a-formula-sheet-with-translations)
  - [B. Which Tool Do I Use? Cheat Tables](#b-which-tool-do-i-use-cheat-tables)
  - [C. Mixed Practice Questions](#c-mixed-practice-questions)
  - [D. Glossary in Plain English](#d-glossary-in-plain-english)
  - [E. The Top 20 Statistical Mistakes](#e-the-top-20-statistical-mistakes)
---

## 👋 Before We Start

### You already do statistics. You just don't call it that.

- You check a restaurant's **4.6 ⭐ from 2,000 reviews** and trust it more than a **5.0 ⭐ from 3 reviews**. That's *sample size*.
- You notice your commute is "usually 25 minutes, but sometimes 50". That's *average* and *spread*.
- You hear "70% chance of rain" and grab an umbrella. That's *probability*.
- You wonder whether the new gym routine is *really* working or you just had a good week. That's *hypothesis testing*.

Statistics is just these instincts, written down carefully so they don't fool you.

> 💡 **The one-sentence definition:** Statistics is the art of making good decisions when you can't be 100% sure.

### How each idea is taught

Most concepts follow the same friendly path (short topics skip the steps they don't need):

| Step | What you get |
|---|---|
| 🤔 **What is it?** | One or two plain sentences |
| ❤️ **Why should I care?** | The problem it solves |
| 🌍 **Real-life example** | Something you've actually experienced |
| 👀 **See it** | A small table, picture, or step-by-step |
| 🧮 **The math (don't panic!)** | The formula, every symbol translated, one tiny worked example |
| 🤖 **In data science** | Where it shows up in real projects |
| ⚠️ **Common mistakes** | What beginners (and plenty of professionals) get wrong |
| ✅ **Quick takeaway** | Two or three sentences to remember |
| 🧠 **Test yourself** | Short questions, answers hidden until you click |

### Meet QuickBite 🍔🛵

To show how everything connects, one story runs through this guide.

**You just got hired as the first data analyst at QuickBite**, a food delivery app. Your boss, who says "data-driven" a lot and means it about half the time, will throw questions at you like:

- "How long do our deliveries *usually* take?" → **Part 1**
- "What are the chances a customer orders again?" → **Part 2**
- "How many orders should we expect between 8 and 9 pm?" → **Part 3**
- "We surveyed 400 customers. What does that say about all 2 million?" → **Part 4**
- "The new app button got more clicks. Is it actually better?" → **Part 5**
- "Can we predict delivery time from distance?" → **Part 6**
- "Our data is a mess. Now what?" → **Part 7**
- "Should we spend money to stop customers leaving?" → **Part 8**

By the end, you'll answer all of them, and know which answers deserve a confidence interval and which deserve a polite "we can't tell yet".

### What you need

- **Math:** adding, multiplying, dividing, and squaring. That's it. No calculus.
- **Code (optional):** short Python snippets appear where they help. If you don't code, skip them. You'll lose nothing important.

<details>
<summary>🐍 Want to run the code? Click for setup.</summary>

```bash
pip install numpy pandas scipy statsmodels scikit-learn matplotlib
```

Every Python block in this guide runs on its own.

</details>

> 🧭 **Reading tip:** Give Parts 1 and 2 real time. Everything else is built on them. If something feels hard later, the fix is almost always "re-read the matching bit of Part 1 or 2".

---

## 🎯 Part 0: What Statistics Actually Is

### 0.1 Statistics = deciding things when you're not sure

Imagine a new medicine. 8 out of 10 patients who took it got better. 🎉

But wait. What if 8 out of 10 people who took a **sugar pill** also got better? Then the medicine did nothing. People just recover on their own.

**That question, "is this effect real, or would it have happened anyway?", is the heart of statistics.**

Real data is always noisy. Statistics gives you a fair way to say *"I'm 95% confident"* instead of *"eh, I think so?"*

### 0.2 Why data science can't escape it

Every data project walks the same road, and statistics shows up at every stop:

```mermaid
flowchart LR
    A["1. COLLECT<br/>data"] --> B["2. DESCRIBE<br/>explore it"]
    B --> C["3. MODEL<br/>predict"]
    C --> D["4. DECIDE<br/>and measure"]
    A -.- A1["sampling and bias<br/>(Part 4)"]
    B -.- B1["averages, spread, charts<br/>(Part 1)"]
    C -.- C1["probability, distributions,<br/>regression (Parts 2, 3, 6)"]
    D -.- D1["tests, confidence intervals,<br/>A/B tests (Parts 4, 5)"]
```

When someone says *"our model is 94% accurate!"*, a statistician asks:

- Accurate **on what** data? The data it trained on, or new data?
- How many examples was that?
- What would a **dumb guess** score? (If 94% of emails are not spam, a "model" that always says "not spam" is also 94% accurate. 🙃)

> 💡 **Think of it this way:** Machine learning is the fast car. Statistics is the brakes, the mirrors, and the seatbelt.

### 0.3 The two branches

| Branch | Question | Everyday version |
|---|---|---|
| **Descriptive statistics** | What does my data look like? | "Our 500 deliveries took 32 minutes on average." |
| **Inferential statistics** | What can I conclude about the bigger world? | "So *all* our deliveries probably average between 31 and 33 minutes." |

🩺 A nurse writing down your temperature is doing *descriptive* work. The doctor deciding whether you're actually sick or just had one weird day is doing *inferential* work.

### 0.4 Vocabulary to learn first (only seven words)

| Word | Plain meaning | QuickBite example |
|---|---|---|
| **Population** | The *whole* group you care about | All 2 million QuickBite customers |
| **Sample** | The part you actually looked at | The 400 customers who filled in a survey |
| **Variable** | Something you measure | Delivery time, rating, city |
| **Observation** (data point) | One measurement, usually one row | "Order #1042 took 27 minutes" |
| **Parameter** | A true number about the *population* (usually unknown) | The true average delivery time of *all* orders |
| **Statistic** | A number you calculate from your *sample* | The average delivery time of your 500 orders |
| **Unit of analysis** | What one row stands for | One order? One customer? One day? |

> ⚠️ **Classic trap:** Greek letters usually mean *population*; Latin letters mean *sample*.
>
> | | Population (the truth) | Sample (your estimate) |
> |---|---|---|
> | Mean | $\mu$ ("mew") | $\bar{x}$ ("x-bar") |
> | Standard deviation | $\sigma$ ("sigma") | $s$ |
> | Proportion | $p$ | $\hat{p}$ ("p-hat") |
>
> We use **statistics** to estimate **parameters**. That's basically the whole job.

### 0.5 Types of variables

Not all data is numbers you can average. Knowing the type tells you which tools are allowed.

```mermaid
flowchart TD
    D["DATA"] --> C1["CATEGORICAL<br/>(labels)"]
    D --> N1["NUMERICAL<br/>(quantities)"]
    C1 --> C1a["Nominal: no order<br/>city, blood group, payment method"]
    C1 --> C1b["Ordinal: has an order<br/>1 to 5 stars, small / medium / large"]
    N1 --> N1a["Discrete: you count it<br/>items in an order = 3"]
    N1 --> N1b["Continuous: you measure it<br/>delivery time = 27.4 min"]
```

😂 You can average delivery times. You **cannot** average cities. "The average customer lives in… Mumbelhi?" Nope.

### 0.6 The four measurement scales

| Scale | Example | Order? | Equal gaps? | True zero? | Can you average it? |
|---|---|---|---|---|---|
| **Nominal** | city, eye colour | ❌ | ❌ | ❌ | ❌ Use counts and the mode |
| **Ordinal** | star rating, T-shirt size | ✅ | ❌ | ❌ | ⚠️ Prefer the median |
| **Interval** | temperature in °C, calendar year | ✅ | ✅ | ❌ | ✅ |
| **Ratio** | weight, income, delivery time | ✅ | ✅ | ✅ | ✅ and ratios make sense |

**Why "equal gaps" matters for star ratings:** is the jump from 1⭐ to 2⭐ the same size as from 4⭐ to 5⭐? Probably not. Many people treat "average rating 4.1" as fine as a rough summary (every app store does), but the median and the share of 5⭐ reviews are safer.

**Why "true zero" matters:** 20°C is *not* "twice as hot" as 10°C, because 0°C isn't "no temperature". But a 40-minute delivery really is twice as long as a 20-minute one.

### ✅ Part 0 takeaway

Statistics is careful thinking about uncertainty. Know your **population** vs your **sample**, and know your **variable type** before you calculate anything.

### 🧠 Test yourself

1. QuickBite surveys 400 users and finds an average rating of 4.2. Is 4.2 a parameter or a statistic?
2. "Number of items in an order": discrete or continuous?
3. Your colleague reports "average payment method = 2.3". What went wrong?

<details>
<summary>Show answers</summary>

1. A **statistic**. It comes from a sample. The rating of *all* users is the parameter.
2. **Discrete.** You count items; you can't order 2.7 burgers (sadly).
3. Payment method is **nominal**. Someone coded "cash = 1, card = 2, UPI = 3" and averaged the codes. The number means nothing. Report counts or percentages instead.

</details>

---

## 📊 Part 1: Describing Data (What Does My Data Look Like?)

*Your first week at QuickBite. Your boss asks: "So, how long do our deliveries take?" Here's how to answer like a pro.*

**By the end of this part you can:** describe any column with a centre and a spread, spot weird values two different ways, read a box plot in seconds, and tell whether two columns move together.

### 1.1 The "typical value": mean, median and mode

#### 🤔 What is it?

Three different ways to answer *"what's normal here?"*

- **Mean:** add everything up, divide by how many. (The everyday "average".)
- **Median:** line everything up from smallest to largest and pick the middle one.
- **Mode:** the value that shows up most often.

#### ❤️ Why should I care?

Because they can give *wildly* different answers, and picking the wrong one is how news headlines lie to you without technically lying.

#### 🌍 Real-life example: five deliveries

Five QuickBite deliveries took **22, 23, 24, 25 and 26 minutes**.

- Mean: $(22+23+24+25+26) / 5 = 120 / 5 = 24$ minutes
- Median: sorted, the middle (3rd) value is **24** minutes

Same answer. Life is good. 😌

Now one rider gets lost and a delivery takes **95** minutes instead of 26:

| | Data | Mean | Median |
|---|---|---|---|
| Normal day | 22, 23, 24, 25, 26 | 24 | 24 |
| One disaster | 22, 23, 24, 25, **95** | **37.8** | **24** |

The mean jumped to 37.8 minutes. **Not a single customer waited anywhere near 37.8 minutes.** Four waited about 24, one waited 95. The median didn't even flinch.

#### 👀 See it: the salary version

Five people earn (in thousands): **30, 35, 40, 45, 2000**. One of them is the CEO.

![Dot plot of five salaries 30, 35, 40, 45, 2000, showing the mean at 430 far from the cluster and the median at 40 inside it](figures/outlier-mean-vs-median.svg)

The mean is **430 thousand**. Nobody earns that. The median is **40 thousand**, which actually describes four of the five people.

> 💡 **Think of it this way:** The **mean** is what everyone would get if you pooled all the money and shared it equally. The **median** is the person standing in the middle when everyone lines up by bank balance. When a billionaire walks into a bar, the *mean* wealth in the bar skyrockets. The *median* customer is still just a person with a drink.

#### 🧮 The math (don't panic!)

$$\bar{x} = \frac{1}{n}\sum_{i=1}^{n} x_i$$

| Symbol | Read it as | Meaning |
|---|---|---|
| $\bar{x}$ | "x-bar" | the sample mean |
| $n$ | "n" | how many values you have |
| $x_i$ | "x-i" | the $i$-th value (the 1st, the 2nd, …) |
| $\sum_{i=1}^{n}$ | "sum from 1 to n" | add them all up |

So the formula says exactly what you already do: **add all values, divide by how many.** (For a whole population the same formula is written with $\mu$ and $N$.)

**Median recipe:** sort the data. If $n$ is odd, take the middle value. If $n$ is even, average the two middle values.

> Example with 4 values: 10, 12, 15, 20 → median $= (12 + 15)/2 = 13.5$.

**Mode:** just count. Sizes ordered today: S, M, M, L, M, S, M → mode = **M**. The mode is the **only one of the three that works on categories** (you can't average "M" and "L").

#### ⚖️ Which one should I use?

| | Mean | Median | Mode |
|---|---|---|---|
| Uses every value | ✅ | ❌ (only the order) | ❌ |
| Gets dragged by outliers | 😬 Yes, a lot | 😎 Barely | 😎 No |
| Works on categories | ❌ | ❌ (✅ for ordered ones) | ✅ |
| Best for | symmetric data with no wild values | skewed data: salaries, house prices, delivery times | categories, "most popular" |

> 🎯 **Rule of thumb:** If your data has a long tail (a few huge values), report the **median**. That's why salary reports, house prices and app response times use it.

**Two peaks?** If a column has two modes (say, delivery times cluster at 20 *and* 45 minutes), you've probably mixed two groups, like bike deliveries and car deliveries. Split them before going further.

#### 🤖 In data science

- **Exploring a dataset:** `df.describe()` shows mean *and* median (the "50%" row). If they're far apart, the column is skewed or has outliers. That's your first clue.
- **Filling missing values:** filling gaps with the median is safer than the mean on skewed columns.
- **Model errors:** "mean squared error" and "mean absolute error" are both means. Models live and die by them.

```python
import pandas as pd

times = pd.Series([22, 23, 24, 25, 95])
print(times.mean())    # 37.8
print(times.median())  # 24.0
print(pd.Series(["S", "M", "M", "L", "M", "S", "M"]).mode()[0])  # M
```

#### ⚠️ Common mistakes

- Reporting the mean of skewed data (income, prices, wait times) as "typical".
- Thinking the median "ignores" data. It uses every value's *position*; it just doesn't care how extreme the extremes are.
- Averaging codes: "average city = 2.4" is nonsense.

#### ✅ Quick takeaway

The mean is the fair-share average and is sensitive to outliers. The median is the middle value and shrugs at outliers. The mode is the most common value and the only one for categories.

---

### 1.2 Spread: how much do values jump around?

#### 🤔 What is it?

A measure of **how spread out** the values are. Are they all close together, or all over the place?

#### ❤️ Why should I care?

Because an average alone can hide everything important. Look at two kitchens that each take **10 minutes on average** to prepare food:

```text
Kitchen A:  10  10  10  10  10     mean = 10   ← clockwork
Kitchen B:   2  10  10  10  18     mean = 10   ← chaos
```

Same mean. Very different customer experience. Kitchen B sometimes makes people wait 18 minutes, and the "average" never warns you.

> 📢 **Golden rule:** Always report a **centre AND a spread**. "Mean 30 minutes" is half a sentence. "Mean 30 minutes, give or take 6" is a whole one.

#### Range: the quick-and-dirty one

$$\text{range} = \text{max} - \text{min}$$

Kitchen A: $10 - 10 = 0$. Kitchen B: $18 - 2 = 16$.

Fast, but it only looks at the two most extreme values, so one weird day wrecks it. Use it for a quick glance, never alone.

#### Variance and standard deviation: the main ones

**🤔 What is it?** The **standard deviation (SD)** is roughly *"how far a typical value sits from the average"*. The **variance** is the SD squared (it's the step you compute on the way).

**🌍 Example:** Eight orders arrived late by **2, 4, 4, 4, 5, 5, 7, 9** minutes. The mean is $40/8 = 5$ minutes.

**👀 Step by step:**

| Late by ($x$) | Distance from mean ($x - 5$) | Squared $(x-5)^2$ |
|---|---|---|
| 2 | −3 | 9 |
| 4 | −1 | 1 |
| 4 | −1 | 1 |
| 4 | −1 | 1 |
| 5 | 0 | 0 |
| 5 | 0 | 0 |
| 7 | 2 | 4 |
| 9 | 4 | 16 |
| **Total** | **0** (always!) | **32** |

Notice the middle column always adds to **zero**: the values above and below the mean cancel out. That's why we **square** the distances: squares are never negative, so nothing cancels. (Squaring also makes big misses count extra, which matches how annoyed customers get.)

Then:

$$s^2 = \frac{32}{8 - 1} = \frac{32}{7} \approx 4.57 \qquad\qquad s = \sqrt{4.57} \approx 2.14 \text{ minutes}$$

**What does 2.14 tell us?** A typical order is about **2 minutes away** from the average lateness of 5 minutes. That's useful. The variance (4.57 "squared minutes") is not something a human can picture, which is why we take the square root to get back to normal units.

**🧮 The formulas:**

$$\text{Population: } \sigma^2 = \frac{1}{N}\sum_{i=1}^{N}(x_i - \mu)^2 \qquad\qquad \text{Sample: } s^2 = \frac{1}{n-1}\sum_{i=1}^{n}(x_i - \bar{x})^2$$

$$\text{Standard deviation} = \sqrt{\text{variance}}$$

| Symbol | Meaning |
|---|---|
| $x_i - \bar{x}$ | how far value $i$ is from the mean |
| $(\ldots)^2$ | squared, so negatives don't cancel positives |
| $\sum$ | add them all up |
| $n - 1$ | divide by "one less than the count" (see below) |

**🤨 Why $n - 1$ and not $n$?** Your sample mean $\bar{x}$ was calculated *from the same data*, so it sits snugly in the middle of your sample, closer to your points than the true population mean probably is. That makes the spread look a little too small. Dividing by $n - 1$ instead of $n$ nudges the answer up to fix this. It's called **Bessel's correction**. With $n = 5$ it makes the variance 25% bigger; with $n = 100$, only about 1% bigger.

- Have the **entire population**? Divide by $n$.
- Have a **sample** and want to describe the population? Divide by $n - 1$. (In data science, this is almost always you.)

> 💡 **Think of it this way:** Two dart players both aim at the bullseye. The standard deviation measures **consistency**, not aim.

![Two dartboards: shots tightly clustered at the centre (low standard deviation) versus shots scattered widely (high standard deviation)](figures/sd-dartboards.svg)

**A promise that works for ANY data (Chebyshev's rule):** at least **75%** of values lie within 2 SDs of the mean, and at least **89%** within 3 SDs, whatever the shape. For bell-shaped data the real numbers are much higher (about 95% and 99.7%, see Part 3).

#### Coefficient of variation: comparing spreads on different scales

Is delivery time or order value "more variable"? You can't compare minutes with rupees directly. Divide the SD by the mean:

$$CV = \frac{s}{\bar{x}}$$

```text
delivery time:  mean 30 min,  SD 6 min     → CV = 6/30    = 0.20
order value:    mean ₹500,   SD ₹150      → CV = 150/500 = 0.30
```

Relative to its size, order value varies more. Only use CV for positive quantities with a real zero (time, money, weight), never for temperature in °C.

#### 🤖 In data science

- **Understanding data:** a feature with almost zero variance (every row is nearly the same) carries almost no information. Many pipelines drop it.
- **Risk:** in finance, the SD of returns is literally called "volatility".
- **Model error:** RMSE (root mean squared error) is a standard deviation of a model's mistakes.

```python
import numpy as np, pandas as pd

late = [2, 4, 4, 4, 5, 5, 7, 9]
print(np.var(late))                     # 4.0    ← NumPy divides by n by default!
print(round(np.var(late, ddof=1), 3))   # 4.571  ← the sample variance
print(round(pd.Series(late).var(), 3))  # 4.571  ← pandas divides by n-1 by default
print(round(np.std(late, ddof=1), 2))   # 2.14
```

> ⚠️ **Gotcha:** NumPy and pandas use **different defaults**. NumPy divides by $n$ (`ddof=0`); pandas divides by $n-1$ (`ddof=1`). For sample data, pass `ddof=1` to NumPy.

#### ⚠️ Common mistakes

- Reporting the variance to humans. Report the SD; it's in real units.
- Forgetting that one huge outlier inflates the SD a lot (it gets *squared*).
- Mixing up SD (spread of individual values) with standard error (spread of an *average*, Part 4).

#### ✅ Quick takeaway

Standard deviation is "the typical distance from the average", in the data's own units. Always report it with the mean. Divide by $n-1$ for samples.

---

### 1.3 Percentiles, quartiles and the IQR

#### 🤔 What is it?

A **percentile** tells you what share of the data sits below a value. "The 90th percentile delivery time is 42 minutes" means **90% of deliveries arrived within 42 minutes**, and 10% took longer.

**Quartiles** are the three special percentiles that cut the sorted data into four equal chunks:

```text
 smallest |--- 25% ---|--- 25% ---|--- 25% ---|--- 25% ---| largest
                      Q1          Q2           Q3
                (25th pct)    (median)     (75th pct)
                      |<---- IQR = Q3 − Q1 ---->|
                         "the middle half lives here"
```

#### ❤️ Why should I care?

- **Service promises** are written in percentiles: "95% of deliveries within 40 minutes."
- The **IQR** (interquartile range) measures spread while **ignoring the extremes**, so one lost rider can't wreck it.
- It gives you a simple, popular rule for flagging outliers.

#### 🧮 The outlier fences

$$\text{lower fence} = Q_1 - 1.5 \times IQR \qquad\qquad \text{upper fence} = Q_3 + 1.5 \times IQR$$

Anything outside the fences is "worth a closer look". Not automatically wrong. Just suspicious. 🕵️

**Worked example** (our lateness data, sorted): 2, 4, 4, 4, 5, 5, 7, 9

```text
Q1 = 4,   median = 4.5,   Q3 = 5.5,   IQR = 5.5 − 4 = 1.5
lower fence = 4   − 1.5 × 1.5 = 1.75
upper fence = 5.5 + 1.5 × 1.5 = 7.75
→ 9 is above 7.75, so it gets flagged
```

> 📝 **Heads-up:** there are several slightly different ways to compute quartiles, and on small datasets they disagree a little. The numbers here match NumPy's default (`np.percentile`). A textbook might give Q3 = 6 for this data. Both are fine; just say which tool you used.

#### ⚠️ Common mistakes

- Deleting every flagged point. Outliers can be typos… or your most important customers. Investigate first.
- Saying "90th percentile = 90% score". A percentile is a *position*, not a grade.

---

### 1.4 Skew: which way does the tail point?

#### 🤔 What is it?

**Skew** describes a lopsided distribution with a long tail on one side.

![Three distribution shapes: right-skewed, symmetric and left-skewed, with lines marking the mode, median and mean](figures/skewness-three-panels.svg)

- **Right skew (positive):** most values are small, a few are huge. Income, house prices, delivery times, order values, YouTube views. Usually **mean > median**.
- **Left skew (negative):** most values are high, a few are very low. Scores on an easy exam where most people get 90+. Usually **mean < median**.
- **Symmetric:** mean ≈ median.

> 💡 **Think of it this way:** The mean is a dog on a leash, and the tail is a squirrel. The mean gets dragged toward the tail. The median is a cat. It doesn't care.

#### 🤖 In data science

Lots of business data is right-skewed. Common fixes: report the median and IQR, or take the **log** of the values (Part 7 explains why that works so well).

```python
import pandas as pd
order_values = pd.Series([2, 4, 4, 4, 5, 5, 7, 9, 200])
print(round(order_values.skew(), 2))  # 2.99: big and positive → long right tail
```

> ⚠️ "mean > median → right skew" is a good rule of thumb, **not** a law. Odd shapes can break it. Plot the data to be sure.

---

### 1.5 The box plot: five numbers in one picture

A **box plot** draws the quartiles so you can compare groups at a glance.

![Box plot labelled min, Q1, median and Q3, with the upper whisker stopping at 7 and the value 9 drawn as an outlier dot](figures/boxplot-anatomy.svg)

**How to read it:**

- 📦 The **box** runs from Q1 to Q3: the middle 50% of the data. A wide box = lots of spread.
- ➖ The **line inside** the box is the median.
- 〰️ The **whiskers** reach out to the furthest values still inside the fences.
- ⚫ **Dots** beyond the whiskers are the flagged outliers (here, 9).

Its superpower is **comparison**. Two kitchens with the same median prep time:

![Two box plots, Kitchen A and Kitchen B, with the same median of 6 minutes but very different spreads](figures/boxplots-two-groups.svg)

Kitchen A is reliable. Kitchen B is a lottery. The medians alone would have hidden that completely.

> 🎯 **Habit that pays off forever:** before building any model, plot your target split by its main category. Ten seconds of looking beats ten summary numbers.

---

### 1.6 Z-scores: how unusual is this value?

#### 🤔 What is it?

A **z-score** says how many standard deviations a value sits above or below the mean.

#### ❤️ Why should I care?

"Unusual" depends on context. A height of 190 cm is tall for most adults but ordinary for basketball players. Z-scores put everything on the same ruler, so you can compare apples and oranges. 🍎🍊

#### 🧮 The math

$$z = \frac{x - \bar{x}}{s}$$

**Worked example:** our late orders have mean 5 and SD 2.14. The order that was 9 minutes late:

$$z = \frac{9 - 5}{2.14} \approx 1.87$$

It's 1.87 standard deviations above average. On a bell curve, about 97% of values fall below that: high, but not shocking.

| z-score | Plain meaning |
|---|---|
| 0 | exactly average |
| +1 | one SD above average |
| −2 | two SDs below average (unusually low) |
| beyond ±3 | very unusual *if* the data is roughly bell-shaped |

**🌍 Comparing across subjects:** Riya scores 85 in a class with mean 70 and SD 5 → $z = 3$. In another class with mean 70 and SD 15 → $z = 1$. Same score, but in the first class it's exceptional.

#### 🤖 In data science: standardization and normalization

Many machine learning algorithms measure *distances* between rows. If one column is "income in rupees" (values like 500,000) and another is "age" (values like 30), income completely bullies age just because its numbers are bigger. So we rescale.

| Method | Formula | Result | Used by |
|---|---|---|---|
| **Standardization** (z-scores) | $z = \dfrac{x - \bar{x}}{s}$ | mean 0, SD 1 | `StandardScaler`; k-NN, k-means, PCA, regularised regression, neural nets |
| **Min-max normalization** | $x' = \dfrac{x - \min}{\max - \min}$ | squeezed into $[0, 1]$ | `MinMaxScaler`; image pixels, neural nets |

Tree-based models (decision trees, random forests, gradient boosting) don't need either.

```python
import numpy as np
from sklearn.preprocessing import StandardScaler, MinMaxScaler

late = np.array([[2], [4], [4], [4], [5], [5], [7], [9]])
print(StandardScaler().fit_transform(late).ravel().round(2))
# [-1.5 -0.5 -0.5 -0.5  0.   0.   1.   2. ]   ← sklearn divides by n (SD = 2), not n-1
print(MinMaxScaler().fit_transform(late).ravel().round(2))
# [0.   0.29 0.29 0.29 0.43 0.43 0.71 1.  ]
```

> ⚠️ **Leakage alert:** fit the scaler on your **training** data only, then apply it to the test data. Fitting on everything lets information from the test set sneak into training.

#### ⚠️ Common mistakes

- Using "|z| > 3 means outlier" on skewed data. For skewed data, use the IQR fences (or the robust z-score in Part 7).
- Thinking standardization makes data bell-shaped. It only shifts and rescales. A skewed column stays exactly as skewed.

#### ✅ Quick takeaway

A z-score is "how many SDs from the average". It makes different scales comparable, and it's the engine behind feature scaling in machine learning.

---

### 1.7 Correlation: do two things move together?

#### 🤔 What is it?

**Correlation** measures how strongly two numeric columns move together **in a straight line**.

- More study hours → higher marks? **Positive** correlation.
- More hours of TV → lower marks? **Negative** correlation.
- Shoe size and favourite pizza topping? **No** correlation (hopefully).

#### ❤️ Why should I care?

It's the first tool for exploring relationships: which features relate to your target, which features are near-duplicates of each other, and which "patterns" are worth a closer look.

#### 🌍 Real-life example: distance vs delivery time

Five QuickBite deliveries:

| Distance (km) | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Time (min) | 15 | 18 | 20 | 25 | 27 |

Further away → longer delivery. Clearly positive. But *how* strong?

#### 🧮 The math (two small steps)

**Step 1: covariance.** For each delivery, multiply "how far distance is from its mean" by "how far time is from its mean", then average.

| $x$ | $y$ | $x - \bar{x}$ | $y - \bar{y}$ | product |
|---|---|---|---|---|
| 1 | 15 | −2 | −6 | 12 |
| 2 | 18 | −1 | −3 | 3 |
| 3 | 20 | 0 | −1 | 0 |
| 4 | 25 | 1 | 4 | 4 |
| 5 | 27 | 2 | 6 | 12 |
| | | | **sum** | **31** |

$$\text{cov}(x, y) = \frac{1}{n-1}\sum (x_i - \bar{x})(y_i - \bar{y}) = \frac{31}{4} = 7.75$$

Positive products mean "both above average together" or "both below average together". Mostly positive → they rise together. But 7.75 is in "km × minutes" — a weird unit, and its size is hard to judge.

**Step 2: correlation.** Divide by both standard deviations to cancel out the units:

$$r = \frac{\text{cov}(x, y)}{s_x \, s_y} = \frac{7.75}{1.58 \times 4.95} \approx 0.99$$

#### 👀 Reading $r$

$r$ always lies between **−1 and +1**.

![Four scatter plots: strong positive, strong negative, moderate positive, and a U-shaped curve whose correlation is near zero](figures/correlation-panels.svg)

| $\lvert r \rvert$ | Rough reading |
|---|---|
| 0 to 0.3 | weak |
| 0.3 to 0.5 | moderate |
| 0.5 to 0.7 | strong |
| above 0.7 | very strong (if a *feature* correlates this strongly with your *target*, check for data leakage!) |

A negative $r$ works the same way: −0.6 is as strong as +0.6, just pointing downhill.

**What does $r = 0.6$ "mean"?** Square it: $r^2 = 0.36$, so about **36%** of the ups and downs in one variable line up with the other. Don't read $r$ itself as a percentage.

#### 🤖 In data science

- **Exploratory analysis:** `df.corr()` gives a correlation matrix; a heatmap of it is a classic first chart.
- **Feature selection:** two features with $r \approx 0.95$ are near-duplicates (this causes "multicollinearity", Part 6).
- **Spearman correlation** works on ranks instead of raw values. Use it for ratings, skewed data, outliers, or curved-but-always-rising relationships.

```python
import pandas as pd
d = pd.DataFrame({"km": [1, 2, 3, 4, 5], "minutes": [15, 18, 20, 25, 27]})
print(round(d["km"].corr(d["minutes"]), 3))                        # 0.99

d.loc[5] = [6, 5]   # one glitchy row: 6 km "delivered" in 5 minutes
print(round(d["km"].corr(d["minutes"]), 2))                        # -0.12  ← one row flipped the sign!
print(round(d["km"].corr(d["minutes"], method="spearman"), 2))     # 0.14   ← ranks are hurt less
```

#### ⚠️ Common mistakes

1. **Correlation is not causation.** Ice cream sales and drownings rise together, because summer causes both. Ice cream is innocent. 🍦 (Full story in Part 6.)
2. **$r \approx 0$ doesn't mean "no relationship".** It means "no *straight-line* relationship". The U-shape above is a strong relationship with $r$ near zero. **Always plot.**
3. **One outlier can flip everything**, as the code just showed.

#### ✅ Quick takeaway

Correlation ($r$) measures straight-line togetherness from −1 to +1. Plot first, square it for "share explained", and never read it as cause.

---

### 1.8 Part 1 cheat sheet

| Measure | Answers | Hurt by outliers? | Works on categories? |
|---|---|---|---|
| Mean | typical value (fair share) | 😬 yes | ❌ |
| Median | typical value (middle) | 😎 no | ❌ (ordinal ✅) |
| Mode | most common | 😎 no | ✅ |
| Range | total spread | 😬 yes | ❌ |
| Variance / SD | typical distance from mean | 😬 yes | ❌ |
| IQR | spread of the middle half | 😎 no | ❌ |
| z-score | how unusual one value is | 😬 yes | ❌ |
| Correlation $r$ | straight-line togetherness | 😬 yes | ❌ |

### 🧠 Test yourself (Part 1)

1. Five delivery times: 22, 25, 24, 23, 95 minutes. Which centre do you report, and why?
2. Data: 3, 5, 6, 7, 30 with Q1 = 5 and Q3 = 7. Is 30 an outlier by the box plot rule?
3. A column has mean 40 and median 25. Which way is the skew?
4. App time and monthly spend have $r = 0.6$. What share of the variation lines up? Does more app time *cause* more spend?
5. You add 10 to every value in a column. What happens to the mean and SD? What if you multiply every value by 3?

<details>
<summary>Show answers</summary>

1. The **median, 24**. The mean (37.8) is dragged up by one disaster delivery and describes nobody.
2. **Yes.** IQR = 2, upper fence = 7 + 1.5 × 2 = 10. 30 is far beyond it.
3. **Right skew.** A tail of large values pulls the mean above the median.
4. $r^2 = 0.36$, so about **36%**. And **no**, that's only a link. Fans of the brand may both open the app more *and* buy more.
5. Adding 10: the mean goes up by 10, the **SD doesn't change** (everything shifts together, nothing spreads out). Multiplying by 3: the mean and SD **both triple**, and the variance becomes 9 times bigger. That's exactly why scaling matters before distance-based models.

</details>

---

## 🎲 Part 2: Probability (The Math of "Maybe")

*Your boss asks: "What are the chances a new customer orders again?" To answer questions like that, you need the language of uncertainty.*

**By the end of this part you can:** combine chances with a few simple rules, count possibilities, read "given that" questions like a coder, use Bayes' theorem to avoid a very famous trap, and put a money value on a risky decision.

### 2.1 What does "probability" even mean?

#### 🤔 What is it?

A **probability** is a number between 0 and 1 that measures how likely something is.

| Probability | Meaning | Example |
|---|---|---|
| 0 | impossible | rolling a 7 on a normal die |
| 0.5 | coin flip | heads on a fair coin |
| 1 | certain | the sun rises tomorrow (practically speaking) |

The everyday reading: **the share of times it happens in the long run.**

$$P(A) = \frac{\text{number of times } A \text{ happens}}{\text{total number of tries}} \quad \text{(in the long run)}$$

> 🪙 "Heads has probability 0.5" does **not** tell you what the next toss will be. It says: toss a fair coin a million times, and about half will be heads.

Watch the long run settle down:

```python
import numpy as np
rng = np.random.default_rng(1)
for n in [10, 100, 1000, 100_000]:
    heads = rng.random(n) < 0.5
    print(n, heads.mean())   # 0.5, 0.46, 0.508, 0.50041
```

Ten tosses can land anywhere. A hundred thousand sit very close to 0.5. **Small samples are noisy.** Remember this sentence. It comes back in every single part of this guide.

When outcomes are equally likely, you can just count: one die, chance of a 5 or 6 = favourable outcomes / all outcomes = 2/6 = 1/3.

### 2.2 The rules everything must obey

These few rules (the official ones are called **axioms**) are all of probability. Everything else is built from them.

**Rule 1:** Every probability is between 0 and 1: $0 \le P(A) \le 1$.

**Rule 2:** Something in the list of all possible outcomes (the **sample space**, $S$) must happen: $P(S) = 1$.

**Rule 3 (adding):** If two events **can't happen together** (they're **mutually exclusive**), just add:

$$P(A \text{ or } B) = P(A) + P(B) \quad \text{(only if A and B can't both happen)}$$

One die, roll a 5 or a 6: $1/6 + 1/6 = 1/3$. ✅ One roll can't be both.

#### The complement rule (the most useful trick in this whole part)

The **complement** of A ("not A", written $A'$ or $\bar{A}$) is everything except A.

$$P(\text{not } A) = 1 - P(A)$$

Its superpower is **"at least one"** questions. Counting all the ways to get *at least one* is painful. Counting the single way to get *none* is easy.

**🌍 Example: servers.** QuickBite runs 20 servers. Each fails on a given day with chance 1%, independently.

```text
P(no server fails)       = 0.99 × 0.99 × ... (20 times) = 0.99^20 ≈ 0.818
P(at least one fails)    = 1 − 0.818 ≈ 0.18   → about 18% of days!
```

Each server looks super safe on its own. Together, *something* breaks about one day in five. (The same math explains why running 20 statistical tests almost guarantees a false alarm, Part 5.)

#### The general addition rule (when events overlap)

$$P(A \text{ or } B) = P(A) + P(B) - P(A \text{ and } B)$$

You subtract the overlap because you counted it twice.

🃏 Draw one card. King **or** Heart?

$$\frac{4}{52} + \frac{13}{52} - \frac{1}{52} = \frac{16}{52}$$

(The King of Hearts is both a King and a Heart, so it was double-counted.)

```text
        S (all 52 cards)
   ┌──────────────────────────────────┐
   │     Kings        Hearts          │
   │    ┌───────┬──┬───────────┐      │
   │    │   3   │1 │    12     │      │   3 + 1 + 12 = 16 cards
   │    └───────┴──┴───────────┘      │
   │          the overlap: K♥         │
   └──────────────────────────────────┘
```

⚠️ **Two dice are different from one die:** both *can* show a 6, so P(at least one 6) $= 1/6 + 1/6 - 1/36 = 11/36$, not $1/3$.

### 2.3 Counting: permutations and combinations

You need counting whenever you ask "how many ways can this happen?": passwords, lottery tickets, teams, feature combinations.

| Question | Order matters? | Formula | Example |
|---|---|---|---|
| Gold, silver, bronze from 5 runners | ✅ yes | **Permutations** $P(n,r) = \dfrac{n!}{(n-r)!}$ | $5 \times 4 \times 3 = 60$ |
| Pick a 3-person team from 5 | ❌ no | **Combinations** $C(n,r) = \dfrac{n!}{r!\,(n-r)!}$ | $60 / 3! = 10$ |
| 4-digit PIN (digits can repeat) | ✅ yes | $n^r$ | $10^4 = 10{,}000$ |

$n!$ ("n factorial") means $n \times (n-1) \times \dots \times 1$. So $5! = 120$.

**Why does the team count equal 60 ÷ 6?** Each team of 3 people can be lined up in $3! = 6$ orders, and the podium count treats those 6 as different. Teams don't.

🧠 **Memory hook:** **C**ombination = **C**ommittee (order doesn't count). **P**ermutation = **P**odium (order counts).

**🤖 In data science:** with $p$ features, there are $2^p$ possible feature subsets (each feature is in or out). With 30 features that's over a **billion** models. That's why "just try every combination" dies fast, and why smarter feature selection exists.

```python
from math import comb, perm
print(perm(5, 3), comb(5, 3))   # 60 10
print(2 ** 30)                   # 1073741824 feature subsets from 30 features
```

### 2.4 Conditional probability: "given that…"

#### 🤔 What is it?

The chance of A **given that** you already know B happened. Written $P(A \mid B)$, read "probability of A given B".

#### ❤️ Why should I care?

Almost every interesting question is conditional: "Given this customer is on the free plan, how likely are they to leave?" "Given the test is positive, how likely is the disease?"

#### 💻 For coders: it's just a filter!

**Keep only the rows where B is true, then find the share where A is true.**

$$P(A \mid B) = \frac{P(A \text{ and } B)}{P(B)}$$

Dividing by $P(B)$ is exactly what "keep only those rows" looks like as a formula.

#### 🌍 QuickBite example: who cancels their subscription?

Ten subscribers, six on the Basic plan and four on Gold:

| Plan | Basic | Basic | Basic | Basic | Basic | Basic | Gold | Gold | Gold | Gold |
|---|---|---|---|---|---|---|---|---|---|---|
| Cancelled? | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ |

- $P(\text{cancel})$ = 4 / 10 = **0.4**
- $P(\text{cancel} \mid \text{Basic})$: filter to the 6 Basic rows, 3 cancelled → **0.5**
- $P(\text{Basic} \mid \text{cancel})$: filter to the 4 cancellers, 3 are Basic → **0.75**

```python
import pandas as pd
df = pd.DataFrame({"plan": ["Basic"] * 6 + ["Gold"] * 4,
                   "cancel": [1, 1, 1, 0, 0, 0, 1, 0, 0, 0]})
print(df["cancel"].mean())                                      # 0.4
print(df.loc[df["plan"] == "Basic", "cancel"].mean())           # 0.5
print(df.loc[df["cancel"] == 1, "plan"].eq("Basic").mean())     # 0.75
```

> ⚠️ **The #1 probability mistake:** $P(A \mid B)$ and $P(B \mid A)$ are **different questions**.
>
> - $P(\text{fever} \mid \text{flu})$ is **high**: most people with flu have a fever.
> - $P(\text{flu} \mid \text{fever})$ is **low**: most fevers are not flu.

#### A probability tree (drawing without putting back)

A bag has 3 red and 2 blue marbles. Draw two, without putting the first back. What's P(second is red | first was red)?

```mermaid
flowchart LR
    S["Bag: 3 red, 2 blue"] -->|"red 3/5"| R1["left: 2 red, 2 blue"]
    S -->|"blue 2/5"| B1["left: 3 red, 1 blue"]
    R1 -->|"red 2/4"| RR["both red: 3/5 × 2/4 = 6/20"]
    R1 -->|"blue 2/4"| RB["red, blue: 6/20"]
    B1 -->|"red 3/4"| BR["blue, red: 6/20"]
    B1 -->|"blue 1/4"| BB["both blue: 2/20"]
```

$$P(\text{2nd red} \mid \text{1st red}) = \frac{P(\text{both red})}{P(\text{1st red})} = \frac{6/20}{3/5} = \frac{6/20}{12/20} = \frac{1}{2}$$

**Sanity check by thinking:** after one red is gone, the bag has 2 red and 2 blue, so the next red is 2/4 = 1/2. ✅ The formula agrees. Always try a check like this.

#### The law of total probability ("split it into cases")

60% of QuickBite orders come from the app, 40% from the website. App visitors order 20% of the time; website visitors 50%. What's the overall order rate?

$$P(\text{order}) = \underbrace{0.20 \times 0.60}_{\text{app}} + \underbrace{0.50 \times 0.40}_{\text{web}} = 0.12 + 0.20 = 0.32$$

In general: $P(A) = \sum_i P(A \mid B_i)\,P(B_i)$, a weighted average over the cases. Dashboards do this all the time.

---

### 2.5 Bayes' theorem: thinking backwards

#### 🤔 What is it?

A formula for **flipping** a conditional probability around: from "how likely is this evidence if the cause is true?" to "how likely is the cause, now that I've seen the evidence?" In other words: **updating your beliefs when new evidence arrives.**

#### 🌍 The famous medical test (understand this and you understand Bayes)

```text
A disease affects 1 in 1,000 people.                 P(D)          = 0.001
The test catches 99% of real cases (sensitivity).    P(+ | D)      = 0.99
It also wrongly flags 5% of healthy people.          P(+ | healthy) = 0.05
```

**You test positive. What's the chance you actually have the disease?**

Most people say "99%!" 😱 The real answer is about **2%**. Let's see why, with plain counting. Imagine 100,000 people:

| 100,000 people | Have disease | Healthy | Total |
|---|---|---|---|
| **Test positive** | 99 | 4,995 | **5,094** |
| **Test negative** | 1 | 94,905 | 94,906 |
| **Total** | 100 | 99,900 | 100,000 |

- 100 people have the disease; the test catches 99 of them.
- 99,900 are healthy, but 5% of them (4,995!) also test positive.

Out of everyone who tests positive, only 99 out of 5,094 are actually sick:

$$P(D \mid +) = \frac{99}{5094} \approx 0.019 \approx 2\%$$

> 🪡 **Think of it this way:** You're looking for a few needles in a giant haystack, using a detector that also beeps at some straw. When there's tons of straw and very few needles, **most beeps are straw**.

This is called the **base rate fallacy**: ignoring how rare something is to begin with. It's why screening for rare diseases always needs a confirmation test, and why fraud-detection systems drown in false alarms.

#### 🧮 The math (don't panic!)

$$P(A \mid B) = \frac{P(B \mid A)\; P(A)}{P(B)}$$

| Piece | Name | In the example |
|---|---|---|
| $P(A)$ | **prior**: what you believed before | 0.001 (disease is rare) |
| $P(B \mid A)$ | **likelihood**: how expected the evidence is if A is true | 0.99 |
| $P(B)$ | **total chance of the evidence** (via the law of total probability) | $0.99 \times 0.001 + 0.05 \times 0.999 \approx 0.051$ |
| $P(A \mid B)$ | **posterior**: what you believe after | $0.00099 / 0.051 \approx 0.019$ |

**Evidence stacks up.** Take a second, independent test, and it's positive too. Today's answer (2%) becomes tomorrow's prior:

```text
after test 1:  0.1%  →  about 2%
after test 2:  2%    →  about 28%
```

```python
def update(prior, sens=0.99, false_alarm=0.05):
    """Belief in disease after one more positive test."""
    return sens * prior / (sens * prior + false_alarm * (1 - prior))

one = update(0.001)
print(round(one, 4), round(update(one), 4))   # 0.0194 0.2818
```

#### 🤖 In data science

- **Spam filters** (Naive Bayes): "given these words, how likely is spam?" Fast and surprisingly good, even though its "naive" assumption (words are independent) is false.
- **Fraud and anomaly detection:** the base rate is tiny, so even a "99% accurate" model mostly flags innocent people. Bayes tells you how many alarms will be real.
- **Bayesian A/B testing** reports "the probability B beats A", which many teams find easier to act on.
- **Medical AI:** a model's precision depends heavily on how common the condition is in the population you use it on.

#### ✅ Quick takeaway

A positive result is only as meaningful as the base rate allows. Bayes = start with a belief, let evidence move it, and remember rare things stay fairly unlikely even after decent evidence.

### 2.6 Independence

#### 🤔 What is it?

Two events are **independent** if knowing one tells you **nothing** about the other.

$$P(A \text{ and } B) = P(A) \times P(B) \qquad \text{equivalently} \qquad P(A \mid B) = P(A)$$

- Two coin tosses: independent. 🪙🪙
- Height and favourite colour: independent.
- Height and weight: **not** independent (taller people tend to weigh more).

**Checking it in data:** in the subscription table, $P(\text{cancel}) = 0.4$ but $P(\text{cancel} \mid \text{Basic}) = 0.5$. Knowing the plan changes the cancellation rate, so they're not independent in this data. (With only ten rows, the gap could be luck. Part 5 shows how to test it.)

#### ⚠️ "Mutually exclusive" is NOT "independent"

This trips up almost everyone at first.

| | Mutually exclusive | Independent |
|---|---|---|
| Meaning | can't **both** happen | one tells you **nothing** about the other |
| Formula | $P(A \text{ and } B) = 0$ | $P(A \text{ and } B) = P(A)\,P(B)$ |
| Example | one die: "roll is 2" and "roll is 5" | two dice: "first is 6" and "second is 6" |

If A and B are mutually exclusive (and both possible), they're actually **strongly dependent**: knowing A happened tells you B definitely didn't! 🤯

#### 🤖 In data science

- **A/B tests work because of independence:** random assignment makes "which version you saw" independent of "who you are", so any difference is down to the version.
- **Many models assume independent rows.** Time series (today depends on yesterday) and repeated customers break this, which can make results look far more certain than they are (Parts 6 and 7).

### 2.7 Expected value: the long-run average

#### 🤔 What is it?

What you'd get **on average** if you repeated something many, many times. Multiply each outcome by its probability and add:

$$E[X] = \sum x \cdot P(x)$$

🎲 One fair die: $E[X] = (1+2+3+4+5+6)/6 = 3.5$.

No roll ever shows 3.5! But roll a thousand times and the average creeps toward 3.5. That settling-down is called the **law of large numbers**.

#### ❤️ Why should I care?

Expected value turns *"it might work"* into a number you can make a decision with.

#### 🌍 QuickBite example: should we send a discount coupon?

```text
A "please stay" coupon costs ₹5 per customer.
A customer who stays is worth ₹100.
The coupon convinces 10% of customers to stay.

E[gain per customer] = 0.10 × 100 − 5 = +₹5   → worth it, on average ✅
```

If the coupon only worked 4% of the time: $0.04 \times 100 - 5 = -1$, a loss of ₹1 per customer on average. ❌

#### ⚠️ Common mistakes

- Thinking the expected value is the *most likely* outcome. (3.5 is impossible on a die!)
- Forgetting that "positive on average" can still lose money on any single try. Expected value is for decisions you'll repeat many times.

### 2.8 Common probability traps

| Trap | Truth |
|---|---|
| "$P(A \mid B)$ is the same as $P(B \mid A)$" | No! P(fever given flu) is high; P(flu given fever) is low. |
| "After five heads, tails is due" | No. Coins have no memory. This is the **gambler's fallacy**. |
| "A 1-in-100 event happens once every 100 tries" | Only on average. It can happen twice in a row, or not at all in 300 tries (about a 5% chance: $0.99^{300} \approx 0.05$). |
| "A more detailed story is more likely" | No. "Works at a bank AND codes in Python" can never be more likely than "works at a bank". Every extra AND keeps or shrinks the chance. |
| "The test is 99% accurate, so a positive means 99%" | No. Base rate fallacy (2.5). |
| "Expected value = most likely outcome" | No. It's a weighted average and might be impossible. |

### 🧠 Test yourself (Part 2)

1. Two dice are rolled. What's the chance the sum is 7?
2. The app crashes in 2% of sessions, independently. A user opens it 10 times. Chance of at least one crash?
3. 30% of users are on iPhone, who order 10% of the time. Android users order 5% of the time. What's the overall order rate? Of users who ordered, what share are on iPhone?
4. 20% of emails are spam. A filter flags 95% of spam and 2% of real emails. An email is flagged. How likely is it spam? Why is this so different from the medical test?
5. A lottery ticket costs ₹10 and pays ₹1,000 with chance 1 in 200. Expected gain per ticket?
6. One die. Are "the roll is even" and "the roll is greater than 3" independent?

<details>
<summary>Show answers</summary>

1. 6 of the 36 equally likely pairs work: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1). So **6/36 = 1/6**.
2. $1 - 0.98^{10} = 1 - 0.817 = $ **0.183, about 18%**. (Complement trick!)
3. Overall: $0.3 \times 0.10 + 0.7 \times 0.05 = 0.03 + 0.035 = $ **6.5%**. iPhone share of orders: $0.03 / 0.065 \approx$ **46%**. iPhone users are 30% of users but 46% of orderers.
4. Spam and flagged: $0.2 \times 0.95 = 0.19$. Real and flagged: $0.8 \times 0.02 = 0.016$. So $P(\text{spam} \mid \text{flagged}) = 0.19 / 0.206 \approx$ **92%**. Same formula as the disease example, but here spam is *common* (high base rate), so most flags are right.
5. $1000 \times \frac{1}{200} - 10 = 5 - 10 = $ **−₹5**. You lose ₹5 per ticket on average.
6. **No.** $P(\text{even}) = 1/2$ and $P(>3) = 1/2$, so independence would need $P(\text{both}) = 1/4$. But "both" = {4, 6} = 2/6 = **1/3**.

</details>

---

## 📉 Part 3: Distributions (The Shapes Data Likes to Make)

*Your boss asks: "How many orders should we expect between 8 and 9 pm, and how bad could a busy night get?" You need to know the* shape *of uncertainty, not just one number.*

**By the end of this part you can:** pick the right distribution for a count, a waiting time or a rate, answer "what's the chance of at least k?" in one line of code (without the classic off-by-one bug), and check by eye whether data is close to a bell curve.

### 3.1 What is a distribution?

#### 🤔 What is it?

A **distribution** is a full list (or curve) of *every possible value and how likely each one is*. It shows the centre, the spread, the shape and the tails all at once.

> 💡 **Think of it this way:** A mean is a single photo. A distribution is the whole movie.

There are two families:

| | **Discrete** | **Continuous** |
|---|---|---|
| Values | countable: 0, 1, 2, 3… | anything in a range: 27.38 minutes |
| Examples | orders per hour, clicks, defects | delivery time, height, weight |
| Probabilities | each value has its own probability | a single exact value has probability **0**; only **ranges** have probability |
| Called | PMF (probability *mass* function) | PDF (probability *density* function) |
| Drawn as | bars | a smooth curve |

**Wait, probability zero?!** What's the chance someone is *exactly* 172.000000… cm tall? Zero: there are infinitely many possible heights. But the chance of being *between* 162 and 178 cm is a real number: the **area under the curve** over that range.

![A normal curve of heights with the area between 162 and 178 cm shaded, labelled 0.68](figures/probability-area.svg)

**Notation you'll see:** $X \sim \text{Normal}(\mu, \sigma^2)$ reads "X follows a normal distribution with mean $\mu$ and variance $\sigma^2$". $X$ is a **random variable**: a quantity whose value comes from chance.

### 3.2 Discrete distributions (for counting things)

#### Bernoulli: one yes/no trial 🪙

**What:** a single trial with two outcomes: success (1) with probability $p$, failure (0) with probability $1-p$.

**Examples:** does *this* visitor place an order? Does *this* email get opened?

$$E[X] = p \qquad \text{Var}(X) = p(1-p)$$

It's the atom that bigger yes/no models are made of. Logistic regression (Part 6) predicts the $p$ of a Bernoulli.

#### Binomial: count successes in $n$ tries 🔢

**What:** run $n$ independent Bernoulli trials with the same $p$, and count the successes.

**Examples:** orders from 200 app visitors; defective items in a batch of 100; heads in 10 tosses.

**🧮 The math:**

$$P(X = k) = \binom{n}{k}\, p^k\, (1-p)^{n-k} \qquad E[X] = np \qquad \text{Var}(X) = np(1-p)$$

| Piece | Meaning |
|---|---|
| $\binom{n}{k}$ | number of ways to choose which $k$ of the $n$ trials are successes ("n choose k", from 2.3) |
| $p^k$ | the $k$ successes each happen |
| $(1-p)^{n-k}$ | the other $n-k$ trials each fail |

**Worked example:** exactly 3 heads in 10 fair tosses?

$$\binom{10}{3} (0.5)^3 (0.5)^7 = 120 \times 0.0009765625 \approx 0.117$$

About 11.7%. Sanity check: on average you'd expect $np = 5$ heads, give or take $\sqrt{2.5} \approx 1.6$, so 3 is a bit low but not shocking. ✅

**🌍 QuickBite example and the off-by-one bug 🐛:** the menu page converts 5% of visitors. Today 200 people visited. What's the chance of **15 or more** orders on a perfectly normal day?

```python
from scipy import stats

n, p = 200, 0.05
print(stats.binom.mean(n, p), round(stats.binom.std(n, p), 2))  # 10.0 3.08
print(round(stats.binom.sf(14, n, p), 4))   # 0.0781  ✅ P(X >= 15)
print(round(stats.binom.sf(15, n, p), 4))   # 0.0444  ❌ this is P(X >= 16)!
```

`sf(k)` means "strictly **more than** k". For "at least k", pass `k - 1`. Getting this wrong nearly halves the answer here.

**So what?** 15 orders would happen by pure luck on about 8% of ordinary days. Not proof that anything changed. (Part 5 turns this exact reasoning into a formal test.)

#### Poisson: counting events in a time window ⏱️

**What:** the number of events in a fixed window (an hour, a page, a square kilometre), when events happen independently at a steady average rate $\lambda$ ("lambda").

**Examples:** orders per minute, server errors per hour, typos per page, goals per football match.

$$P(X = k) = \frac{e^{-\lambda}\, \lambda^k}{k!} \qquad E[X] = \lambda \qquad \text{Var}(X) = \lambda$$

($e \approx 2.718$ is a math constant, like $\pi$.)

**Worked example:** QuickBite gets on average 3 orders per minute at peak time. Chance of exactly 2 in the next minute?

$$P(X=2) = \frac{e^{-3}\, 3^2}{2!} = \frac{0.0498 \times 9}{2} \approx 0.224$$

About 22%.

- **λ scales with the window:** 3 per minute = 180 per hour, so for an hour use Poisson(180).
- **The Poisson's fingerprint:** mean = variance. If your counts have a variance **much bigger** than their mean, events come in clumps (viral posts, rainy evenings). That's called **overdispersion**, and the usual fix is a *negative binomial* model.
- **Shortcut:** a binomial with many trials and a tiny $p$ looks like a Poisson with $\lambda = np$. (200 visitors × 5% ≈ Poisson(10): P(at least 15) is 0.078 vs 0.083.)

#### Geometric: how many tries until the first success? 🎯

$$P(X = k) = (1-p)^{k-1}\, p \qquad E[X] = \frac{1}{p}$$

How many rolls until the first six? On average $1/p = 6$. But luck varies a lot: the chance of a six within 3 rolls is $1 - (5/6)^3 \approx 0.42$ (complement trick again!).

**Examples:** customers you must call before the first sale; retries before a server request succeeds.

#### Hypergeometric: sampling *without* putting back 📦

**What:** like the binomial, but you're drawing from a small, fixed group and **not putting things back**, so the odds change after every draw.

$$P(X = k) = \frac{\binom{K}{k}\binom{N-K}{n-k}}{\binom{N}{n}}$$

$N$ = population size, $K$ = "successes" in it, $n$ = how many you draw.

**🌍 Quality control:** a batch of 1,000 meal boxes contains 50 damaged ones. You inspect 20. On average you'll find $20 \times 50/1000 = 1$ damaged box. But the chance of finding **none** is about 0.355: **one inspection in three looks perfect** even though 5% of the batch is bad. 😬

**Rule of thumb:** if your sample is less than about 5% of the population, the binomial gives nearly the same answer (0.358 here) and is simpler.

#### Discrete cheat sheet

| Distribution | Counts… | Mean | Variance | Use for |
|---|---|---|---|---|
| Bernoulli($p$) | one yes/no | $p$ | $p(1-p)$ | one click, one order |
| Binomial($n, p$) | successes in $n$ fixed tries | $np$ | $np(1-p)$ | orders from 200 visitors |
| Poisson($\lambda$) | events in a window (no upper limit) | $\lambda$ | $\lambda$ | orders per minute |
| Geometric($p$) | tries until first success | $1/p$ | $(1-p)/p^2$ | calls until first sale |
| Hypergeometric | successes drawn without replacement | $nK/N$ | $n\frac{K}{N}\left(1-\frac{K}{N}\right)\frac{N-n}{N-1}$ | inspecting a batch |

🧠 **Keep them apart:** Binomial = "how many out of $n$?" Poisson = "how many in this time?" (no fixed maximum). Hypergeometric = "binomial, but I don't put things back".

---

### 3.3 Continuous distributions (for measuring things)

![Four density curves side by side: uniform, normal, exponential and beta](figures/distribution-shapes.svg)

#### Uniform: everything equally likely 📏

Every value between $a$ and $b$ is equally likely: a flat line.

$$E[X] = \frac{a+b}{2} \qquad \text{Var}(X) = \frac{(b-a)^2}{12}$$

**Example:** a random number generator; the arrival minute of someone who "will come sometime between 2 and 3 pm". Mostly used in simulations.

#### Normal (Gaussian): the famous bell curve 🔔

**🤔 What is it?** A symmetric, bell-shaped curve. Most values cluster near the middle, and extreme values get rare quickly in both directions. Mean = median = mode, all at the centre.

![Bell curve of exam scores with mean 70 and SD 10, with the 95% range from 50.4 to 89.6 shaded](figures/normal-bell.svg)

**❤️ Why should I care?**

1. Many natural measurements are roughly normal: heights, measurement errors, exam scores.
2. **Averages** of almost anything become normal (the Central Limit Theorem, Part 4). This is the big reason it's everywhere.
3. It's described by just two numbers: the mean $\mu$ (where the centre is) and the SD $\sigma$ (how wide it is).

**🧮 The formula** (you will never need to compute this by hand, but here it is so it's not mysterious):

$$f(x) = \frac{1}{\sigma\sqrt{2\pi}}\; e^{-\frac{(x-\mu)^2}{2\sigma^2}}$$

In plain English: the height of the curve drops off fast as $x$ moves away from $\mu$, and the $\sigma$ controls how fast. The fraction in front just makes the total area equal 1.

> ⚠️ **Notation trap:** $N(\mu, \sigma^2)$ takes the **variance**, not the SD. So $N(70, 100)$ has SD 10.

#### The 68-95-99.7 rule (the Empirical Rule) ⭐

For normal data:

![Normal curve with the 68.3%, 95.4% and 99.7% regions shaded at one, two and three standard deviations](figures/normal-empirical-rule.svg)

| Within… | Share of data | Exam example ($\mu = 70$, $\sigma = 10$) |
|---|---|---|
| ±1 SD | about **68%** | 60 to 80 |
| ±2 SD | about **95%** (exactly 95% at ±1.96) | 50 to 90 |
| ±3 SD | about **99.7%** | 40 to 100 |

So a score outside 40 to 100 would be very rare. Compare Chebyshev's guarantee from Part 1 (at least 75% within 2 SD for *any* shape): the normal shape "buys" you the extra 20%.

#### Standard normal and z-scores 📐

Converting to z-scores ($z = (x - \mu)/\sigma$) turns *any* normal distribution into the **standard normal**: mean 0, SD 1. That's why one table (or one line of code) answers every normal question.

**Worked example:** exam scores are $N(70, 10^2)$. What share score above 85?

$$z = \frac{85 - 70}{10} = 1.5 \qquad P(Z > 1.5) = 1 - 0.933 = 0.067$$

About 6.7% of students.

```python
from scipy import stats
print(round(stats.norm.sf(85, loc=70, scale=10), 4))   # 0.0668  area to the RIGHT of 85
print(round(stats.norm.ppf(0.95), 3))                  # 1.645   the z with 95% to its left
```

**z values worth memorising:**

| Percentile | 90th | 95th | 97.5th | 99th | 99.5th |
|---|---|---|---|---|---|
| $z$ | 1.28 | 1.645 | **1.96** | 2.33 | 2.576 |

> ⚠️ **Two-sided vs one-sided:** a 95% range around the middle leaves 2.5% in *each* tail, so it uses $z = 1.96$. A one-sided "top 5%" cut-off puts all 5% in one tail, so it uses $z = 1.645$. Mixing these up is a classic exam and coding mistake.

#### Is my data normal? Look, don't (only) test 👀

The best check is a **Q-Q plot**: it lines up your sorted data against where a perfect normal distribution says the values *should* be. Normal data hugs a straight line. A curve bending upward at the right end = a long right tail.

```python
import numpy as np
import matplotlib.pyplot as plt
from scipy import stats

rng = np.random.default_rng(4)
income = rng.lognormal(mean=10, sigma=1, size=5000)   # skewed, like real income
fig, axes = plt.subplots(1, 2, figsize=(9, 3.5))
stats.probplot(income, plot=axes[0]);         axes[0].set_title("raw income: curves away")
stats.probplot(np.log(income), plot=axes[1]); axes[1].set_title("log(income): straight line")
plt.tight_layout(); plt.show()
```

Formal tests like Shapiro-Wilk exist, but they mislead in both directions: with 50,000 rows they flag tiny, harmless wiggles; with 15 rows they miss big problems. Trust the picture, and ask whether the bend is big enough to matter.

> 🙅 **Don't assume normal** for income, prices, city sizes, waiting times, YouTube views or most engagement counts. They're right-skewed. Many are…

#### Log-normal: when the *log* is normal 💰

**What:** a variable whose logarithm follows a normal distribution. Always positive, with a long right tail.

**Why it appears:** anything that grows by **multiplying** (a 10% raise, a 5% price jump, compounding) rather than by adding. Incomes, house prices, order values, app response times.

$$\text{median} = e^{\mu} \qquad \text{mean} = e^{\mu + \sigma^2/2} \quad (\text{always above the median})$$

Here $\mu$ and $\sigma$ are the mean and SD **of the log**. With $\mu = 10$ and $\sigma = 1$: median $= e^{10} \approx 22{,}026$, mean $= e^{10.5} \approx 36{,}316$. The mean sits 65% above the median, purely because of the tail. That's the CEO salary story from Part 1, now with a formula.

**What to do:** take logs, analyse on the log scale, translate back. Results then read as "20% higher" rather than "₹4,000 higher" (more in Part 7).

#### Exponential: waiting times ⏳

**What:** the time until the next event, when events happen at a constant random rate $\lambda$.

$$f(x) = \lambda e^{-\lambda x} \qquad P(X > t) = e^{-\lambda t} \qquad E[X] = \text{SD} = \frac{1}{\lambda}$$

🧠 **Memory hook:** the mean and the SD are the same number.

**Worked example:** riders become free at random, on average one every 10 minutes ($\lambda = 0.1$ per minute). Chance a customer waits more than 15 minutes for a rider?

$$P(X > 15) = e^{-0.1 \times 15} = e^{-1.5} \approx 0.22$$

**Memoryless:** if you've already waited 10 minutes, your *expected extra* wait is the same as if you'd just arrived. Past waiting tells you nothing. (Real machines and customers "age", so for "how long until this breaks?" people often use the **Weibull** distribution instead.)

```python
from scipy import stats
print(round(stats.expon.sf(15, scale=10), 3))   # 0.223  ← scipy wants scale = 1/lambda (the MEAN wait), not the rate!
```

**Poisson vs exponential:** they're two views of the same process. Poisson asks "**how many** events in a minute?" Exponential asks "**how long** until the next one?" 3 orders per minute ⟷ an average gap of 1/3 minute (20 seconds).

#### Beta: a distribution for an unknown probability 🎯

**What:** values between 0 and 1, used to describe your **uncertainty about a rate**, like a conversion rate.

$$E[X] = \frac{a}{a+b}$$

**Example:** before any data, you have no idea how biased a coin is: Beta(1, 1), a flat line. After 7 heads and 3 tails, your belief becomes Beta(1+7, 1+3) = **Beta(8, 4)**: centred near 0.67, but still wide (SD about 0.13), because 10 tosses isn't much. The update rule: **add successes to $a$, failures to $b$**.

You can then ask direct questions: "How likely is it that this coin favours heads?" → `stats.beta.sf(0.5, 8, 4)` ≈ 0.89. This is the engine of **Bayesian A/B testing** and of "multi-armed bandits" that decide which ad to show.

#### Student's t: the normal's cautious cousin 🧐

Bell-shaped like the normal, but with **fatter tails**. It's used when you estimate the SD from a small sample (Part 5). The extra tail weight is honest humility about that estimate. As the sample grows, it becomes the normal.

### 3.4 Choosing a distribution

```mermaid
flowchart TD
    S{"Is the outcome a COUNT?"}
    S -->|Yes| T{"Successes out of a<br/>fixed number of tries?"}
    S -->|No| W{"A WAITING TIME<br/>until an event?"}
    T -->|Yes| R{"Drawing without putting back,<br/>from a small group?"}
    R -->|Yes| HY["HYPERGEOMETRIC"]
    R -->|No| BI["BINOMIAL"]
    T -->|No| K{"Events in a time window,<br/>no upper limit?"}
    K -->|Yes| PO["POISSON"]
    K -->|"No: tries until<br/>first success"| GE["GEOMETRIC"]
    W -->|Yes| EX["EXPONENTIAL"]
    W -->|No| U{"A rate or share<br/>between 0 and 1?"}
    U -->|Yes| BE["BETA"]
    U -->|No| N{"Roughly symmetric<br/>bell shape?"}
    N -->|Yes| NO["NORMAL"]
    N -->|"No: positive, long right tail"| G["LOG-NORMAL"]
```

### 3.5 The five scipy functions (learn once, use everywhere)

Every distribution in `scipy.stats` has the same tools:

| Function | Question | Example |
|---|---|---|
| `pmf` / `pdf` | how tall is the bar / curve at x? | `binom.pmf(3, 10, 0.5)` = P(exactly 3) |
| `cdf` | P(X ≤ x), area to the **left** | `norm.cdf(1.5)` = 0.933 |
| `sf` | P(X > x), area to the **right** | `norm.sf(1.5)` = 0.067 |
| `ppf` | which x has this much area to its left? (`cdf` backwards) | `norm.ppf(0.975)` = 1.96 |
| `rvs` | give me random samples | `norm.rvs(size=1000)` |

### ✅ Part 3 takeaway

Count with a fixed number of tries → binomial. Count in a time window → Poisson. Waiting time → exponential. A rate you're unsure about → beta. Symmetric measurements and averages → normal. Money and other multiplied things → log-normal. And for "at least k", use `sf(k - 1)`.

### 🧠 Test yourself (Part 3)

1. Which distribution? (a) Support tickets per hour. (b) Whether one user clicks an ad. (c) Clicks out of 1,000 ad views. (d) Minutes until the next ticket. (e) A conversion rate you're unsure about.
2. A product has a 2% defect rate. You test 50 items. Chance of at least one defect?
3. A shop averages 4 orders per hour. Chance of **no** orders in the next 30 minutes?
4. Heights are $N(170, 8^2)$ cm. What share are taller than 186 cm? What height marks the tallest 5%?
5. Your code says `stats.binom.sf(10, 100, 0.08)`. Your manager asked for "the chance of at least 10 successes". Is the code right?

<details>
<summary>Show answers</summary>

1. (a) Poisson. (b) Bernoulli. (c) Binomial. (d) Exponential. (e) Beta.
2. $1 - 0.98^{50} = 1 - 0.364 \approx$ **64%**. In scipy: `stats.binom.sf(0, 50, 0.02)`.
3. Half an hour → $\lambda = 4 \times 0.5 = 2$. $P(0) = e^{-2} \approx$ **0.135, about 14%**.
4. $z = (186 - 170)/8 = 2$, and `stats.norm.sf(2)` ≈ **2.3%**. The tallest 5% start at $170 + 1.645 \times 8 \approx$ **183.2 cm**.
5. **No.** `sf(10)` is P(X > 10), i.e. "at least 11". For "at least 10" use `sf(9)`.

</details>

---

## 🔍 Part 4: Sampling and Estimation (Guessing Big from Small)

*Your boss says: "We surveyed 400 customers. What does that tell us about all 2 million?" Welcome to the part where statistics gets genuinely powerful: learning about millions by looking at hundreds.*

**By the end of this part you can:** draw a fair sample, spot the biases that more data will *never* fix, tell an SD from an SE, and build and correctly explain a confidence interval.

### 4.1 Population vs sample: the core idea

We almost **never** measure the whole population. We measure a sample, then make an educated guess about the population, **and say how wrong we might be**.

```mermaid
flowchart LR
    P["POPULATION<br/>all 2 million customers<br/>true mean = mu (unknown)"] -->|"pick fairly"| S["SAMPLE<br/>400 surveyed<br/>sample mean = x-bar"]
    S -->|"estimate, with an<br/>error bar attached"| P
```

🍲 **Think of it this way:** to check if a big pot of soup needs salt, you don't drink the whole pot. You stir it well and taste **one spoonful**. Stirring = random sampling. One good spoonful tells you about the whole pot. One spoonful from an un-stirred pot (just the top layer) can fool you completely.

**"But I have every row in our database!"** Even then, you usually want to say something about *next* month's customers, or people who haven't signed up yet. Today's data is a sample of that bigger story.

**Sampling error** is the natural gap between a sample's answer and the true answer. It's unavoidable, but it's **predictable**: it shrinks like $1/\sqrt{n}$.

```text
Survey margin of error (95%, for a percentage near 50%):
  n = 1,000    →  about ±3.1 percentage points
  n = 4,000    →  about ±1.55
  n = 10,000   →  about ±1.0
To HALVE the error, you need FOUR times the data.
```

### 4.2 Sampling methods

| Method | How it works | Good for | Watch out for |
|---|---|---|---|
| **Simple random** | everyone has an equal chance (like a lottery draw) | the gold standard | can be unlucky by chance |
| **Systematic** | pick every k-th person ($k = N/n$) from a list | easy on lists | a hidden repeating pattern in the list; randomise the start |
| **Stratified** | split into groups (city, plan…), then sample randomly *within each* | guaranteeing every group is represented; usually more precise | you need to know the groups beforehand |
| **Cluster** | randomly pick whole groups (5 schools), survey *everyone* in them | cheap when individuals are hard to reach | less precise: 5 schools ≈ 5 chunks of information |
| **Convenience** | whoever is easy to reach (friends, your Twitter followers) | nothing serious 😅 | **biased**: the most common fatal flaw in student projects |
| **Voluntary response** | people choose to answer (online polls, review forms) | nothing serious | people with strong opinions answer far more |

> 🎯 **Rule of thumb:** stratified for **accuracy**, cluster for **cost**. Never convenience for conclusions. A survey of your classmates is not a study of "young people", however many classmates you have.

**🤖 In data science:** you already use stratified sampling if you've written `train_test_split(..., stratify=y)`. It keeps the share of each class equal in training and test sets, which matters most when one class is rare (fraud, churn).

```python
import numpy as np, pandas as pd
rng = np.random.default_rng(0)
df = pd.DataFrame({"city": rng.choice(["Delhi", "Mumbai", "Pune"], 10_000, p=[0.6, 0.3, 0.1])})

srs = df.sample(n=200, random_state=1)                          # simple random
strat = df.groupby("city").sample(frac=0.02, random_state=1)    # 2% from EACH city
print(srs["city"].value_counts(normalize=True).round(2).to_dict())    # close to 0.6/0.3/0.1, by luck
print(strat["city"].value_counts(normalize=True).round(2).to_dict())  # 0.6/0.3/0.1 by design
```

### 4.3 Bias: the silent killer

#### 🤔 What is it?

**Bias is a systematic error: it pushes your answer in one direction, and it does NOT shrink when you collect more data.** Random error averages out. Bias doesn't. That makes it far more dangerous.

![A two-by-two grid of targets: low bias with low variance hits the centre, high bias with low variance clusters tightly off-centre, low bias with high variance scatters around the centre, and high bias with high variance scatters off-centre](figures/precision-vs-accuracy.svg)

The top-right target is the sneaky one: **tight, confident, and wrong.** That's what a huge biased dataset looks like.

#### 📰 The most famous polling disaster

In 1936, the *Literary Digest* magazine mailed millions of ballots to people listed in phone books and car registrations, got about **2.4 million** back, and confidently predicted that Roosevelt would lose the US presidential election. He won in a landslide.

What went wrong? During the Great Depression, people with phones and cars were richer than average. And the people who bothered to mail back a ballot weren't typical either. A pollster with a **far smaller but fairly chosen** sample got it right.

> 💡 **Lesson:** a huge biased sample just gives you the wrong answer with great confidence. **Big data doesn't fix bad data.**

#### ✈️ Abraham Wald and the bullet holes (survivorship bias)

During World War II, statistician Abraham Wald looked at planes returning from missions. The wings and body were full of bullet holes; the engines had few. The obvious idea: "add armour where the holes are."

Wald said the opposite: **planes hit in the engine didn't come back.** The holes you see are the damage a plane can *survive*. Armour the places where returning planes have *no* holes.

**Your dataset only contains the cases that survived whatever process created it.** Always ask: *who or what is missing, and would they look different?*

#### Types of bias you'll meet

| Bias | What it is | Example |
|---|---|---|
| **Selection** | the sample differs from the population | surveying only gym members about diet |
| **Survivorship** | only the "survivors" are in the data | studying successful startups to learn "how to succeed" |
| **Non-response** | people who don't answer differ from those who do | the richest people skip income surveys → average looks too low |
| **Response** | people answer inaccurately | under-reporting junk food, over-reporting exercise 🍕🏃 |
| **Measurement** | a faulty instrument or definition | a GPS that adds 2 minutes to every delivery |
| **Recall** | memory is imperfect | "How many times did you order last year?" |
| **Voluntary response** | people choose whether to take part | app-store reviews: mostly the delighted and the furious |
| **Confirmation** | looking only where you expect support | checking only the metrics that back your favourite idea |
| **Data leakage** | the model sees information it won't have in real life | a "refund issued" column used to predict complaints |

#### Missing data matters too

| Type | Meaning | Example | Is dropping rows OK? |
|---|---|---|---|
| **MCAR** (missing completely at random) | the gaps have nothing to do with anything | a server randomly lost some logs | mostly fine (you just lose data) |
| **MAR** (missing at random) | gaps depend on *other things you recorded* | older customers skip the "age" question more, and you know their order history | can bias results; fill gaps using the other columns |
| **MNAR** (missing not at random) | gaps depend on the *missing value itself* | very unhappy customers skip the rating question | biased; needs careful thought |

`df.dropna()` quietly assumes MCAR. Two quick checks first:

- `df.isna().mean()` shows the share missing in each column. A column that's 40% empty needs a decision, not a default.
- Compare rows with and without the gap. If customers with no rating also order much less, the gaps are telling you something.

---

### 4.4 The Central Limit Theorem (the magic trick of statistics) 🪄

#### 🤔 What is it?

**Take lots of samples, compute each one's average, and those averages form a bell curve, even if the original data is not bell-shaped at all.**

#### ❤️ Why should I care?

It's the reason we can put error bars on averages without knowing the population's shape. Most of Part 5 runs on this one idea.

#### 🌍 Real-life example

Individual delivery times are skewed: most are 20 to 30 minutes, a few are 90. But if you take the **average of 50 deliveries**, again and again, those averages pile up in a neat, narrow bell around the true mean. The extremes get diluted by everything else in the batch.

This is also why two well-run polls of 1,000 people land close to each other, even though individual opinions are all over the place.

![Four panels showing a right-skewed population and the distribution of its sample mean at n = 1, 5, 30 and 200, which becomes bell-shaped and narrower as n grows](figures/clt-panels.svg)

Watch the spread: **2.22 → 0.99 → 0.40 → 0.16** as the sample size goes 1 → 5 → 30 → 200. Exactly in step with $1/\sqrt{n}$.

#### 🧮 The math

If you draw $n$ independent values from a population with mean $\mu$ and SD $\sigma$, then for large enough $n$:

$$\bar{X} \;\approx\; N\!\left(\mu,\; \frac{\sigma^2}{n}\right) \qquad \text{so the SD of the average is} \qquad SE = \frac{\sigma}{\sqrt{n}}$$

Three things to remember:

1. **Works for (almost) any shape**: skewed, lumpy, flat. It needs independent draws and a finite variance.
2. **The centre stays at the truth** ($\mu$). Averages aren't biased.
3. **The spread shrinks like $1/\sqrt{n}$.** More data → more precise averages, predictably.

> ⚠️ **Two caveats worth saying in any interview:**
> 1. "Large enough" is usually $n \ge 30$ for mild skew, but **much more** for very skewed data or data with wild outliers.
> 2. It's about the **average**, not the raw data. Collecting more data never makes the *data itself* normal. Only the distribution of the average becomes normal.

### 4.5 SD vs SE: the mix-up to avoid

| | Standard deviation (SD) | Standard error (SE) |
|---|---|---|
| Describes | how much **individual values** vary | how much your **average** would vary if you repeated the study |
| Formula | $s$ | $s / \sqrt{n}$ |
| More data… | stays about the same | shrinks |
| Report it when | describing the data ("orders vary a lot") | describing how sure you are of the average |

**🌍 Example:** 100 deliveries with SD 12 minutes. Individual deliveries swing by about 12 minutes. But the *average* of 100 deliveries would only swing by about $12 / \sqrt{100} = 1.2$ minutes from study to study.

More data shrinks the SE. It doesn't shrink the SD, because customers don't become more alike just because you counted more of them. 😄

### 4.6 Point estimates vs interval estimates

- **Point estimate:** one number. "Average delivery time: 32.4 minutes." Sounds precise, gives no idea of the error.
- **Interval estimate:** a range. "32.4 minutes, give or take 1.2." Honest about the uncertainty.

> An A/B test reported as "version B converted 12.4%" is useless on its own. With an error of ±1.5 points, you can't tell whether B beat A's 11.8%. **You need the interval.**

**Where do estimates come from? (Maximum likelihood in one minute.)** A coin lands heads 63 times in 100 flips. What's the best guess for its heads probability $p$? Choose the $p$ that makes what you saw **most likely**. Calculus (or trial and error) says that's $\hat{p} = 63/100 = 0.63$, just the sample share. The same recipe gives "use the sample mean" for many other cases. This idea, **maximum likelihood**, is what `.fit()` is doing inside logistic regression and many other models: searching for the parameter values that make the data most probable.

### 4.7 Confidence intervals

#### 🤔 What is it?

A **confidence interval (CI)** is a range of plausible values for a true population number, built so that the *method* captures the truth a stated share of the time (usually 95%).

#### 🧮 The recipe (95% CI for a mean)

$$\bar{x} \;\pm\; \underbrace{1.96 \times \frac{s}{\sqrt{n}}}_{\text{margin of error}}$$

| Step | What | Example: 100 deliveries, mean 32, SD 12 |
|---|---|---|
| 1 | compute $\bar{x}$ and $s$ | $\bar{x} = 32$, $s = 12$ |
| 2 | standard error $= s/\sqrt{n}$ | $12/10 = 1.2$ |
| 3 | critical value (95% → 1.96) | 1.96 |
| 4 | margin of error = critical value × SE | $1.96 \times 1.2 \approx 2.35$ |
| 5 | CI = mean ± margin | **(29.65, 34.35)** minutes |

For small samples, swap 1.96 for a slightly bigger number from the **t-distribution** ($t_{0.975,\,n-1}$; for $n = 25$ it's 2.064). It pays for not knowing the true SD with a slightly wider, *honest* interval. With 5 data points, a z-interval that promises 95% actually delivers only about 88%; the t-interval keeps its promise.

#### 👀 How to say it correctly (the part everyone gets wrong)

✅ **Correct:** "We are 95% confident that the true average delivery time lies between 29.65 and 34.35 minutes."

❌ **Wrong-ish:** "There's a 95% chance the true average is between 29.65 and 34.35."

Why the fuss? The true average is a **fixed** number. It's either in your interval or it isn't. What's random is **the interval**: if you repeated the whole study many times, about 95% of the intervals you'd build would contain the truth.

![Twenty independently computed 95% confidence intervals, nineteen covering the fixed true mean and one missing it](figures/ci-coverage.svg)

> 🎣 **Think of it this way:** the true value is a fish that doesn't move. Your interval is a net you throw. Your net-throwing *technique* catches the fish 95% of the time. Any single throw either caught it or didn't.

> ⚠️ **Second trap:** a CI for the **mean** is not a range for **individual** values. (29.65, 34.35) says where the *average* probably is. Individual deliveries spread far wider: roughly $32 \pm 1.96 \times 12$, i.e. 8.5 to 55.5 minutes. That wider range is called a **prediction interval**.

#### Choosing the confidence level

| Level | Critical $z$ | Interval |
|---|---|---|
| 90% | 1.645 | narrower, less sure |
| **95%** | **1.96** | **the usual default** |
| 99% | 2.576 | wider, more sure (use when mistakes are very costly) |

You can't have "more confident" *and* "narrower" for free. The only way to get both is more data.

#### CI for a percentage (proportion)

$$\hat{p} \pm 1.96\sqrt{\frac{\hat{p}(1-\hat{p})}{n}}$$

⚠️ This textbook version (the "Wald" interval) behaves badly for small samples or percentages near 0% or 100%. For 3 successes out of 20 it gives (−0.006, 0.306): a **negative** conversion rate! 🤦 Use the **Wilson** interval instead: it gives a sensible (0.052, 0.360).

```python
from statsmodels.stats.proportion import proportion_confint
print(proportion_confint(3, 20, method="wilson"))   # (0.052..., 0.360...)
```

#### How big a sample do I need?

To estimate a percentage within ±E with 95% confidence (worst case, true value near 50%):

$$n = \frac{1.96^2 \times 0.5 \times 0.5}{E^2} = \frac{0.9604}{E^2}$$

| Margin | ±3% | ±2% | ±1% |
|---|---|---|---|
| Sample size | 1,068 | 2,401 | 9,604 |

🤯 **Notice what's missing: the population size.** About 1,068 people give ±3% whether you're studying a city or an entire country (as long as the population is much bigger than the sample). Remember the soup: one spoonful works for a small pot or a huge one, *if you stir*.

For a mean: $n = (1.96\,\sigma / E)^2$. Always round **up**.

#### 🤖 In data science

- **A/B tests:** report the lift *with* its confidence interval, never a lonely point estimate.
- **Model evaluation:** "accuracy 87% ± 2%" (from cross-validation or a bootstrap) is far more honest than "87%".
- **Dashboards:** small segments (a city with 30 orders) have wide intervals. Don't celebrate or panic over their swings.

#### ✅ Quick takeaway

The CLT makes averages bell-shaped. The SE ($s/\sqrt{n}$) measures how much an average wobbles. A 95% CI is "estimate ± 1.96 SE": a net that catches the truth 95% of the time.

### 🧠 Test yourself (Part 4)

1. A food app shows a pop-up survey to users who open the app this week. Name two biases.
2. 400 delivery times have mean 32 minutes and SD 10. What's the SE? The 95% CI?
3. A colleague says "the SD is 10, so our average is accurate to about 10 minutes." What's wrong?
4. You want a conversion rate within ±2 points, 95% confidence, no prior idea of the rate. How many users? Does it matter if you have 1 lakh (100,000) or 1 crore (10 million) users?
5. True or false: "95% CI (30, 34) means 95% of deliveries take 30 to 34 minutes."

<details>
<summary>Show answers</summary>

1. **Selection/survivorship bias:** only active users are asked; people who quit unhappy are missing. **Voluntary response bias:** people who bother answering pop-ups aren't typical.
2. SE $= 10/\sqrt{400} = 0.5$. CI $= 32 \pm 1.96 \times 0.5 =$ **(31.02, 32.98)**.
3. The SD describes **single** deliveries. The **average** is much more stable: its SE is only 0.5 minutes with 400 orders.
4. $n = 0.9604 / 0.02^2 =$ **2,401**. The total number of users **doesn't matter**, as long as it's much bigger than the sample.
5. **False.** It's about the *average* delivery time. Individual deliveries spread much wider.

</details>

---

## 🧪 Part 5: Hypothesis Testing (Is It Real or Is It Luck?)

*The design team changed the "Order Now" button from grey to orange. Clicks went from 60% to 65%. Your boss wants to ship it today. Is orange actually better, or did you just get a lucky week?*

**By the end of this part you can:** plan how many users an experiment needs, choose the right test, read a p-value without the usual myths, and spot the habits (peeking, testing everything) that fill reports with fake wins.

### 5.1 The core logic (it's like a courtroom) ⚖️

There are two explanations for the jump to 65%:

1. The orange button **really is** better.
2. Nothing changed, and **random luck** produced 65% even though the true rate is still 60%.

A hypothesis test picks between these while keeping mistakes under control. The trick:

> 🎭 **Assume the boring explanation is true** ("nothing changed"). Then ask: *if nothing changed, how surprising is my data?* If it's very surprising, reject the boring explanation.

**How many people you watched changes everything.** If the true rate is still 60%:

| You saw 65% from… | How often luck alone gives 65% or more |
|---|---|
| 20 users (13+ clicks) | **42%** of the time. Totally normal. 🤷 |
| 2,000 users (1,300+ clicks) | about **0.0002%** of the time. Hard to blame luck. 🎯 |

Same 65%. With 20 users it means nothing. With 2,000 it's convincing.

> 💡 Like a jury, you never *prove* innocence. You either find enough evidence against "nothing changed", or you don't.

### 5.2 The two hypotheses

| | Symbol | Plain meaning | Button example |
|---|---|---|---|
| **Null hypothesis** | $H_0$ | the boring default: no effect, no difference | orange clicks = grey clicks |
| **Alternative hypothesis** | $H_1$ | what you suspect or hope | orange clicks ≠ grey clicks |

- **Two-sided** ($H_1$: "different", either direction) is the safe default.
- **One-sided** ($H_1$: "bigger") only if you decided *before* seeing the data that the other direction is impossible or irrelevant. Switching to one-sided after a near miss halves your p-value. That's quiet cheating. 🙊
- The **null gets the equals sign** ($H_0: \mu = 5$); the alternative gets the inequality. Writing $H_0: \mu \neq 5$ is a common slip.

### 5.3 Two kinds of mistakes

No test is perfect. You can make two kinds of mistake:

| | Reality: no effect ($H_0$ true) | Reality: real effect ($H_0$ false) |
|---|---|---|
| **You say "effect!"** (reject $H_0$) | ❌ **Type I error** (false alarm), probability $\alpha$ | ✅ correct! probability = **power** |
| **You say "no evidence"** | ✅ correct | ❌ **Type II error** (missed it), probability $\beta$ |

🏛️ **Courtroom version:** convicting an innocent person = Type I. Letting a guilty person walk free = Type II.

🩺 **Medical version:** telling a healthy person they're sick = Type I. Missing a real disease = Type II.

- **$\alpha$ (alpha), the significance level:** the false-alarm rate you accept *when nothing is going on*. Usually 0.05. Choose it **before** looking at data.
- **Power = $1 - \beta$:** the chance of detecting an effect that really exists. Aim for at least 80%.

> ⚠️ $\alpha = 0.05$ means $P(\text{reject } H_0 \mid H_0 \text{ true}) = 0.05$. It's **not** the probability that $H_0$ is true, and **not** "the chance my result is a fluke".

### 5.4 Power: how many users do I need? 🔋

Power goes **up** with: a bigger true effect, more data, less noisy data, or a larger $\alpha$.

**Do this before the experiment, not after.**

```python
from statsmodels.stats.power import NormalIndPower
from statsmodels.stats.proportion import proportion_effectsize

# can we detect a lift from 10% to 11% conversion, with 80% power?
h = proportion_effectsize(0.11, 0.10)
n = NormalIndPower().solve_power(effect_size=h, power=0.8, alpha=0.05)
print(round(n))   # 14744 users PER VERSION
```

😱 A one-point lift on a 10% base needs about **15,000 users in each group**. If your site gets 2,000 visitors a week, that test takes months. Knowing this *before* launch saves a lot of wasted experiments.

A handy back-of-envelope rule (5% significance, 80% power): **users per group ≈ $16\, p(1-p) / \delta^2$**, where $p$ is the base rate and $\delta$ the lift you want to detect. For 10% → 11%: $16 \times 0.105 \times 0.895 / 0.01^2 \approx 15{,}000$. ✅

> 💡 An **underpowered** test that finds "nothing" tells you almost nothing. "We didn't detect an effect" ≠ "there is no effect".

### 5.5 The p-value, explained properly

#### 🤔 What is it?

**The p-value is the probability of seeing data at least as extreme as yours, *if the null hypothesis were true*.**

$$p\text{-value} = P(\text{data this extreme or more} \mid H_0 \text{ true})$$

Small p-value → "this would be surprising if nothing were going on" → evidence against $H_0$.

#### 🌍 Example: is this coin rigged?

A coin lands heads **40 times out of 50**. $H_0$: the coin is fair.

If it were fair, getting 40+ heads (or, equally extreme, 10 or fewer) happens with probability about **0.000024**. That's roughly 1 in 42,000. We reject "fair". 🪙🚫

```python
from scipy import stats
print(stats.binomtest(40, 50, 0.5).pvalue)   # about 2.4e-05
```

#### What p-values look like when nothing is going on (the A/A test)

Run 10,000 fake experiments where both groups come from the **same** population:

```python
import numpy as np
from scipy import stats
rng = np.random.default_rng(8)
a = rng.normal(0, 1, size=(10_000, 50))
b = rng.normal(0, 1, size=(10_000, 50))   # same population: no real effect
p = stats.ttest_ind(a, b, axis=1).pvalue
print((p < 0.05).mean())                   # about 0.05
```

With no real effect, p-values are spread **evenly** between 0 and 1, and about **5% land below 0.05 by pure luck**. That 5% *is* $\alpha$, made visible. Real companies run A/A tests on their experiment platforms: if far more than 5% come out "significant", the platform is broken.

#### ⚠️ The four biggest p-value myths

| Myth | Truth |
|---|---|
| "p = 0.03 means a 3% chance the null is true" | No! It's $P(\text{data} \mid H_0)$, not $P(H_0 \mid \text{data})$. Remember Bayes (Part 2): flipping the condition changes the answer. |
| "p = 0.03 means a 3% chance this is a fluke" | Too crude. It's a tail probability under a specific assumption, not a "fluke chance". |
| "p < 0.05 means the effect is important" | No. With a million users, a 0.01% lift can be "significant" and worthless. Always report the **size** of the effect. |
| "p > 0.05 means there's no effect" | No. "Not significant" often just means "not enough data". |

✅ **How to say it:** *"If there were truly no difference, data this extreme would turn up about 3% of the time. That's evidence against no-difference."*

**Reporting tip:** write the actual value (`p = 0.031`), not just `p < 0.05`. Never write `p = 0.000`: a p-value is never exactly zero. Use `p < 0.001`.

### 5.6 The five-step recipe (works for every test)

```text
1. State the hypotheses             H0 (boring) and H1 (interesting)
2. Choose alpha IN ADVANCE          usually 0.05
3. Pick the test                    t-test, chi-square, ANOVA... (see the cheat sheet)
4. Compute the test statistic and p-value
5. Decide and explain in plain words
      p ≤ alpha  →  reject H0  ("statistically significant")
      p > alpha  →  fail to reject H0  ("not enough evidence")
```

> 🗣️ **Word discipline:** say "fail to reject $H_0$", not "accept $H_0$". Absence of evidence isn't evidence of absence. 🦄

---

### 5.7 t-tests: comparing averages

#### 🤔 What is it?

A **t-test** checks whether an average differs from a target value, or whether two averages differ from each other, when you estimate the spread from the data itself (which is almost always).

**Every t-statistic has the same shape:**

$$t = \frac{\text{what you observed} - \text{what } H_0 \text{ predicts}}{\text{standard error}}$$

Read it as: **"how many standard errors away from 'no effect' is my result?"** Around 2 or more (in either direction) usually means a small p-value.

It uses the **t-distribution** (Part 3), whose fatter tails account for estimating the SD from your sample. Use it whenever the population SD is unknown. There's no magic "n = 30" cut-off; with large samples, t and z simply agree.

![The Student t density with five degrees of freedom beside the standard normal, tail regions shaded](figures/t-vs-normal-tails.svg)

#### One-sample t-test: "is our average different from a target?"

$$t = \frac{\bar{x} - \mu_0}{s/\sqrt{n}}, \qquad df = n - 1$$

($df$, **degrees of freedom**, is roughly "how many independent pieces of information you have". It picks the exact t-curve.)

**🌍 Example:** QuickBite promises an average rating of 75/100 for partner restaurants. 25 reviews of one restaurant average **78**, SD **10**. Is it different from 75?

$$t = \frac{78 - 75}{10/\sqrt{25}} = \frac{3}{2} = 1.5, \quad df = 24 \quad \Rightarrow \quad p \approx 0.147$$

Not significant: we **fail to reject** $H_0$. The 95% CI tells the same story *and more*: $78 \pm 2.064 \times 2 = (73.9,\ 82.1)$. It contains 75, and it shows the true average could be anywhere from about 74 to 82. A test gives yes/no; an interval gives the range.

#### Two-sample t-test: "are two separate groups different?"

$$t = \frac{\bar{x}_1 - \bar{x}_2}{\sqrt{\dfrac{s_1^2}{n_1} + \dfrac{s_2^2}{n_2}}}$$

Use **Welch's version** (it doesn't assume the two groups have equal spread). It's the safe default, and barely less powerful when the spreads *are* equal. In scipy you must ask for it: `stats.ttest_ind(a, b, equal_var=False)`, because the default is still the older equal-variance version.

#### Paired t-test: "the same people, before and after"

When each "before" value has a matching "after" value (same customer, same restaurant, same rider), test the **differences**:

$$t = \frac{\bar{d}}{s_d / \sqrt{n}}, \qquad d_i = \text{after}_i - \text{before}_i$$

**Why pairing is a superpower:** six riders' average delivery times, before and after a new route app:

```python
import numpy as np
from scipy import stats
before = np.array([200, 210, 190, 220, 205, 198])   # seconds per km
after  = np.array([190, 195, 180, 200, 195, 185])

t, p = stats.ttest_rel(after, before)   # paired ✅
print(round(t, 2), round(p, 4))          # -7.96 0.0005
t, p = stats.ttest_ind(after, before)   # wrongly treated as unrelated groups ❌
print(round(t, 2), round(p, 4))          # -2.5 0.0315
```

Same twelve numbers, a p-value **60 times smaller** when you respect the pairing. Riders differ a lot from each other (190 to 220), but *every* rider improved by 10 to 20. Pairing removes the rider-to-rider noise and looks only at the improvements.

#### How big is the difference? (effect size)

A p-value tells you "is it real?", not "does it matter?". **Cohen's d** measures the gap in SD units:

$$d = \frac{\bar{x}_1 - \bar{x}_2}{s_{\text{pooled}}}$$

Rough guide: 0.2 small, 0.5 medium, 0.8 large. A significant result with $d = 0.05$ is real but tiny. **Report both.**

#### ⚠️ Common mistakes

- Using an independent test on paired data (throwing away power).
- Trusting t-tests on heavily skewed data with outliers and small samples. Use a log transform or a rank-based test (Part 7).

### 5.8 Chi-square test: are two categories related?

#### 🤔 What is it?

A test for **categorical** data in a table of counts. Are the two variables related, or independent?

#### 🌍 Example: two versions of the home screen

| | Clicked | Didn't click | Total |
|---|---|---|---|
| Version A | 120 | 380 | 500 |
| Version B | 95 | 405 | 500 |
| **Total** | 215 | 785 | 1,000 |

**The idea:** if version and clicking were unrelated, both versions would have the same 21.5% click rate, so we'd **expect** 107.5 clicks in each row. How far are the observed counts from those expected counts?

#### 🧮 The math

$$\chi^2 = \sum \frac{(\text{Observed} - \text{Expected})^2}{\text{Expected}} \qquad \text{Expected} = \frac{\text{row total} \times \text{column total}}{\text{grand total}}$$

$$df = (\text{rows} - 1)(\text{columns} - 1)$$

Here $\chi^2 \approx 3.70$, $p \approx 0.054$: just misses 0.05. (scipy applies a small "Yates correction" to 2×2 tables by default, giving $p \approx 0.065$; pass `correction=False` to match the classic two-proportion z-test. Either is defensible, just say which one you used.)

**Rule:** expected counts should be at least about 5 per cell. If not, use **Fisher's exact test**.

```python
import numpy as np
from scipy import stats
obs = np.array([[120, 380], [95, 405]])
chi2, p, dof, expected = stats.chi2_contingency(obs, correction=False)
print(round(chi2, 2), round(p, 4), dof)   # 3.7 0.0543 1
```

#### 🚨 The most useful chi-square in data science: the SRM check

Before reading *any* A/B test result, check that the traffic split came out as planned. A broken split is called a **sample ratio mismatch (SRM)**, and it usually means a bug in assignment or logging that makes every other number untrustworthy.

```python
from scipy import stats
print(stats.chisquare([50_600, 49_400]).pvalue)   # 0.00015 → a planned 50/50 split is broken!
```

A 1.2% imbalance *looks* harmless, but with 100,000 users it's far too big to be luck. Find the bug first.

### 5.9 ANOVA: comparing three or more groups

Comparing delivery times across **five** cities? Running ten separate t-tests (every pair) inflates your false alarms (see 5.11). **ANOVA** ("analysis of variance") does it in one go.

**The logic:** if all cities truly had the same average, how spread out would the city averages be, just by luck? If they're much more spread out than that, at least one city differs.

$$F = \frac{\text{variation BETWEEN group averages}}{\text{variation WITHIN groups}}$$

![Two panels of box plots: on the left all group means overlap; on the right one group is clearly separated, giving a large F](figures/anova-boxplots.svg)

- Big $F$, small $p$ → at least one group differs.
- ANOVA does **not** say *which* one. Follow up with a **post-hoc** test such as Tukey's HSD.
- It assumes roughly normal data and similar spreads. Otherwise use Welch's ANOVA or the rank-based **Kruskal-Wallis** test (Part 7).

### 5.10 Testing a correlation

Is a correlation $r$ real, or a fluke of a small sample?

$$t = r\sqrt{\frac{n-2}{1-r^2}}, \qquad df = n - 2$$

⚠️ With a million rows, $r = 0.01$ is "highly significant" and completely useless for prediction. **Always report $r$ itself, not just the p-value.**

### 5.11 Multiple testing and p-hacking 🎣

Run **20** independent tests on pure noise at $\alpha = 0.05$:

$$P(\text{at least one false alarm}) = 1 - 0.95^{20} \approx 0.64$$

**64%!** Test enough things and something will "work" by luck. (Remember the 20 servers in Part 2? Same math.)

Ways people fool themselves (often without meaning to):

- **p-hacking:** trying analysis after analysis until one crosses 0.05.
- **HARKing** ("Hypothesising After the Results are Known"): presenting a pattern you stumbled on as if you'd predicted it.
- **Peeking (optional stopping):** checking the A/B dashboard every day and stopping the moment $p < 0.05$.
- **The garden of forking paths:** every choice (which outliers to drop, how to bin ages, which metric to report) is a fork. Choosing them *after* seeing the data inflates false positives even if you only run one final analysis. Fix choices in advance, or confirm on fresh data.

**How bad is peeking?** Simulate two *identical* versions, check after every 100 users per group (20 looks), and stop at the first "significant" result:

```python
import numpy as np
rng = np.random.default_rng(9)
runs, looks, step, false_wins = 2000, 20, 100, 0
for _ in range(runs):
    a = rng.random(looks * step) < 0.10        # both versions convert at 10%
    b = rng.random(looks * step) < 0.10
    for k in range(1, looks + 1):
        n = k * step
        pa, pb = a[:n].mean(), b[:n].mean()
        pooled = (pa + pb) / 2
        se = np.sqrt(2 * pooled * (1 - pooled) / n)
        if abs(pa - pb) / se > 1.96:           # "significant!" → stop and ship 🚢
            false_wins += 1
            break
print(false_wins / runs)                       # about 0.24, not 0.05
```

About **1 in 4** of these do-nothing tests "wins". Peeking nearly **quintuples** the false-alarm rate.

**The fixes:**

| Fix | Idea |
|---|---|
| **Bonferroni** | test each at $\alpha / m$ (simple, strict) |
| **Holm** | a smarter step-by-step Bonferroni (more power) |
| **Benjamini-Hochberg (FDR)** | control the *share* of false discoveries; good for thousands of tests |
| **Fixed sample size** | decide $n$ with a power analysis, look **once** at the end |
| **Sequential methods** | designs built for repeated looks |
| **Fresh data** | confirm exploratory findings on new data |

### 5.12 Part 5 cheat sheet

| Situation | Test | Python (`scipy.stats`) |
|---|---|---|
| One average vs a target value | one-sample t | `ttest_1samp` |
| Two separate groups' averages | Welch's t | `ttest_ind(..., equal_var=False)` |
| Same subjects before/after | paired t | `ttest_rel` |
| 3+ groups' averages | one-way ANOVA | `f_oneway` |
| Two categorical variables | chi-square | `chi2_contingency` |
| Counts vs planned shares (SRM) | chi-square goodness of fit | `chisquare` |
| Two proportions (A/B test) | 2×2 chi-square or z-test | `chi2_contingency` |
| Is a correlation real? | t-test on $r$ | `pearsonr` |
| Skewed, ranked or outlier-heavy data | rank-based tests (Part 7) | `mannwhitneyu`, `wilcoxon`, `kruskal` |

**Always report:** the effect size, a confidence interval, and the p-value. A lonely p-value is half a sentence.

### 🧠 Test yourself (Part 5)

1. A test gives p = 0.03. Your boss says "so there's a 97% chance the new design is better." What do you say?
2. You want to detect a lift from 20% to 22% with 80% power. Compared with the 10% → 11% example, do you need more or fewer users per group? Why?
3. Eight users rate the app before and after a redesign. Which t-test, and why not the independent one?
4. Your A/B tool shows 10,300 users in control and 9,700 in treatment, on a planned 50/50 split. What do you do?
5. You test 15 page designs against control at $\alpha = 0.05$, and one "wins" with p = 0.04. Ship it?

<details>
<summary>Show answers</summary>

1. p = 0.03 means: *if the designs were truly equal*, data this extreme would appear 3% of the time. It is **not** the probability that either design is better. Report the size of the lift with its confidence interval.
2. **Fewer** (about 6,500 per group instead of about 14,700). The lift is 2 points instead of 1: a bigger effect is easier to see.
3. **Paired** (`ttest_rel`). The same users are measured twice, so their scores are linked. Pairing removes the user-to-user differences and makes the test far more sensitive.
4. Run an **SRM check**: `stats.chisquare([10_300, 9_700])` gives p ≈ 0.00002. The split is broken. **Don't trust any result** until you find the assignment or logging bug.
5. **Probably not.** With 15 tests, the chance of at least one p < 0.05 by luck is $1 - 0.95^{15} \approx 54\%$. Bonferroni's bar is $0.05/15 \approx 0.0033$, and 0.04 doesn't clear it. Re-test that design on fresh traffic.

</details>

---

## 🧮 Part 6: Regression (Drawing the Line, and Knowing Its Limits)

*Your boss asks: "Can we tell customers how long their delivery will take, before they order?" You need a model that turns distance into a predicted time.*

**By the end of this part you can:** fit a line and explain its slope in plain words, check whether the line is the right shape, spot the one data point that's bullying your model, explain why correlation isn't causation, model yes/no outcomes, and tell a model that *learned* from one that *memorised*.

### 6.1 The idea

#### 🤔 What is it?

**Linear regression** draws the best straight line through a cloud of points, so you can predict one number ($y$) from another ($x$).

![A scatter of points with the least-squares regression line through them](figures/regression-fit.svg)

#### 🌍 Real-life example

Remember the five deliveries from Part 1?

| Distance $x$ (km) | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Time $y$ (min) | 15 | 18 | 20 | 25 | 27 |

Regression gives the line: **time ≈ 11.7 + 3.1 × distance**.

- **Slope (3.1):** each extra kilometre adds about **3.1 minutes**, on average.
- **Intercept (11.7):** the "baseline" at 0 km: roughly the time to cook, pack and hand over the food. 🍳📦
- **Prediction:** a 6 km order → $11.7 + 3.1 \times 6 = 30.3$ minutes.

#### 🧮 The model

$$y = b_0 + b_1 x + e$$

| Symbol | Name | Plain meaning |
|---|---|---|
| $y$ | response / dependent variable | what you want to predict (delivery time) |
| $x$ | predictor / independent variable / feature | what you know (distance) |
| $b_0$ | intercept | predicted $y$ when $x = 0$ |
| $b_1$ | slope | change in $y$ for each +1 in $x$ |
| $e$ | error / residual | what the line couldn't explain (traffic, rain, a slow lift) |

> ⚠️ **Intercept trap:** the intercept only means something if $x = 0$ is realistic. "Monthly spend at age 0" is nonsense; it just anchors the line. And always say **per what unit**: "3.1 minutes *per km*".

### 6.2 Least squares: what "best fit" means

Each point's vertical gap from the line is its **residual**: $e_i = y_i - \hat{y}_i$ (actual minus predicted; $\hat{y}$ is read "y-hat"). The best line makes the **sum of squared residuals** as small as possible.

![A scatter with the fitted line and vertical residual gaps, the largest residual highlighted](figures/regression-residuals.svg)

**Why square them?** Same reason as variance: positive and negative misses would cancel out, and squaring punishes big misses more. (The flip side: one wild point can drag the whole line toward itself. More on that in 6.5.)

#### 🧮 The formulas (and a worked example)

$$b_1 = \frac{\sum (x_i - \bar{x})(y_i - \bar{y})}{\sum (x_i - \bar{x})^2} = r \cdot \frac{s_y}{s_x} \qquad\qquad b_0 = \bar{y} - b_1 \bar{x}$$

Using our table from Part 1 (where we already found $\sum (x_i - \bar{x})(y_i - \bar{y}) = 31$), and $\sum (x_i - \bar{x})^2 = 4 + 1 + 0 + 1 + 4 = 10$:

$$b_1 = \frac{31}{10} = 3.1 \qquad b_0 = 21 - 3.1 \times 3 = 11.7$$

Notice $b_1 = r \cdot s_y / s_x$: **the slope is the correlation, rescaled into real units.** They always share a sign.

#### 🤖 In data science

**Mean squared error (MSE)** is exactly this "average squared residual". It's the standard loss function of linear regression, and the "best fit line" and the "minimum-loss model" are the same thing.

```python
import numpy as np
from scipy import stats
km = np.array([1, 2, 3, 4, 5]); minutes = np.array([15, 18, 20, 25, 27])
fit = stats.linregress(km, minutes)
print(round(fit.slope, 2), round(fit.intercept, 2), round(fit.rvalue ** 2, 3))   # 3.1 11.7 0.981
print(round(fit.intercept + fit.slope * 6, 1))                                    # 30.3 minutes for 6 km
```

> ⚠️ **Extrapolation warning:** predicting for 40 km gives 135.7 minutes, but your data only covers 1 to 5 km. The line has no idea about highways, rider shifts or cold pizza. Trust predictions **inside** your data's range.

### 6.3 R²: how much does the line explain?

#### 🤔 What is it?

**R²** ("R-squared") is the **share of the ups and downs in $y$ that the model explains**. It runs from 0 (explains nothing) to 1 (explains everything).

$$R^2 = 1 - \frac{SSE}{SST} = 1 - \frac{\sum (y_i - \hat{y}_i)^2}{\sum (y_i - \bar{y})^2}$$

- **SST** (total): how much $y$ varies around its mean, ignoring $x$.
- **SSE** (error): how much variation is *left over* after using the line.

**Worked example:** our predictions are 14.8, 17.9, 21.0, 24.1, 27.2, so the residuals are 0.2, 0.1, −1.0, 0.9, −0.2.

$$SSE = 0.04 + 0.01 + 1 + 0.81 + 0.04 = 1.9 \qquad SST = 36 + 9 + 1 + 16 + 36 = 98 \qquad R^2 = 1 - \frac{1.9}{98} \approx 0.98$$

Distance explains about **98%** of the variation in these five delivery times. (Real data is messier. 😅)

| R² | Rough reading |
|---|---|
| 0.9 | explains most of the variation |
| 0.5 | half; common and often useful in human/social data |
| 0.1 | very little, but may still beat a naive guess |

- In simple regression, $R^2 = r^2$.
- **Adding predictors never lowers R²**, even useless ones. Use **adjusted R²** (penalises extra predictors) or, better, a score on **held-out data**:

$$R^2_{adj} = 1 - (1 - R^2)\frac{n-1}{n-p-1} \quad (p = \text{number of predictors})$$

> ⚠️ A high R² doesn't mean causation, doesn't promise good predictions on new data, and doesn't mean the line is the right *shape*. 🕵️ If R² = 0.99 seems too good to be true, check for **leakage** (e.g. predicting house price using the final sale price).

### 6.4 Residual plots: did the model miss a pattern?

A good model leaves **no pattern** in its residuals, just random scatter. A pattern means there's information you're throwing away.

![Three residual plots against fitted values: random scatter around zero, a U-shaped curve, and a funnel whose spread grows with the fitted value](figures/residual-patterns.svg)

| You see | It means | Try |
|---|---|---|
| Random cloud around 0 | 👍 good | nothing |
| A curve (U or hump) | wrong shape: the relationship bends | a log transform, a squared term |
| A funnel (spread grows) | **heteroscedasticity**: errors get bigger for bigger predictions | log-transform $y$, robust standard errors (`cov_type="HC3"` in statsmodels), quantile regression |

**Heteroscedasticity** (hetero-skeh-das-TISS-ity, "uneven spread") is common: a ₹50 error on a ₹100 order is huge, but on a ₹5,000 catering order it's nothing. If you ignore a funnel, your confidence intervals and p-values become unreliable (usually too optimistic).

> 💡 **R² can't see shape problems.** A straight line through gently curved data can score R² = 0.82 and still systematically under-predict the middle and over-predict both ends. Only the residual plot shows it.

### 6.5 Leverage and influence: the bully point 💪

- **Leverage:** how unusual a point is in $x$ (does it sit alone, far from the others?).
- **Influence:** how much the fitted line changes if you delete that point.

![A scatter with a fitted line and two highlighted points, one with a large residual and one isolated in x with high leverage](figures/leverage-influence.svg)

**🌍 Example:** eight deliveries from 1 to 8 km give a slope of about **3.0 minutes per km**. Add one 20 km delivery that took only 40 minutes (a rider on a motorbike, a clear highway):

| | Slope |
|---|---|
| Without the 20 km order | 3.02 min/km |
| With it | **1.28 min/km** |

One order out of nine cut the slope by more than half! Its leverage is 0.85 (on a 0 to 1 scale) and its **Cook's distance** (a standard influence score; above 1 is a common red flag) is about 20.

**What to do:** don't just delete it. Check whether it's a typo, a different *kind* of delivery (motorbike vs bicycle), or a sign the line bends at long distances. Then report the fit both ways.

### 6.6 The four regression assumptions

For the p-values and confidence intervals on the slope to be trustworthy:

| Assumption | Plain meaning | How to check | If it fails |
|---|---|---|---|
| **1. Linearity** | the relationship is roughly a straight line | residuals vs fitted: no curve | transform, add terms |
| **2. Independence** | rows don't influence each other | think about how data was collected | time-series models, clustered errors |
| **3. Constant spread** | residual spread is the same everywhere | no funnel | log $y$, robust errors |
| **4. Normal residuals** | residuals are roughly bell-shaped (matters mainly for small samples) | Q-Q plot of residuals | larger $n$, transform, bootstrap |

> ⚠️ **Super common misconception:** regression does **not** require $x$ or $y$ to be normally distributed. The assumptions are about the **residuals**.

**Independence is the one most often broken** in real data: daily sales (today resembles yesterday), multiple orders from the same customer, students in the same class.

---

### 6.7 Correlation is not causation (and exactly why) 🍦🏊

Four ways a correlation can trick you:

**1. A hidden third variable (a "confounder")**

![A triangle diagram where hot weather causes both ice-cream sales and drownings, producing a fake correlation between the two](figures/confounding-ice-cream.svg)

Ice cream sales and drownings rise together. Banning ice cream won't save swimmers: **hot weather** drives both. QuickBite version: "customers who use coupons order more". Maybe coupons work… or maybe your most loyal customers simply notice coupons more.

**2. Reverse causation:** does more website traffic bring more inbound links, or do more links bring more traffic? The correlation looks identical either way.

**3. Selection bias:** remember Wald's planes (Part 4). Who got into your data?

**4. Pure chance:** test 20 variables and one will correlate "significantly" by luck (Part 5). There are famous websites full of real data showing things like cheese consumption tracking deaths by bedsheet tangling. 🧀🛏️

#### Simpson's paradox: the winner flips when you split 🔄

A real medical study compared two kidney-stone treatments:

| Patients | Treatment A | Treatment B | Winner |
|---|---|---|---|
| Small stones | 81/87 = **93%** | 234/270 = 87% | A |
| Large stones | 192/263 = **73%** | 55/80 = 69% | A |
| **All together** | 273/350 = 78% | 289/350 = **83%** | **B?!** |

A wins in **both** groups but loses overall. 🤯 How? Doctors gave B mostly to the easy small-stone cases, and A to the hard large-stone ones. Stone size affects both the treatment choice and recovery: a confounder. Pooling hides it because the groups are mixed so unevenly.

**🤖 Lesson:** before comparing rates, split by the big background variable (device, country, customer type, severity). This bites in A/B tests, hiring funnels and medicine all the time.

#### So how DO you show causation?

- 🥇 A **randomised experiment** (an A/B test): randomness breaks every hidden link.
- 🥈 A **natural experiment**: a policy change, a lottery, a cut-off that acts like randomisation (techniques like difference-in-differences).
- 🥉 Observational data with clearly **stated** causal assumptions, openly discussed.

> 💡 **Correlation screens. It never concludes.**

### 6.8 Multiple regression: more than one predictor

Real outcomes have many causes:

$$\text{delivery time} = b_0 + b_1 \cdot \text{distance} + b_2 \cdot \text{rain} + b_3 \cdot \text{peak hour} + \dots + e$$

**The key change:** each coefficient now means "the effect of this variable **holding the others constant**". For example, "each extra km adds $b_1$ minutes, *for the same weather and time of day*".

#### Multicollinearity: when two predictors say the same thing 👯

If two predictors are near-duplicates (house area in m² and number of rooms; distance in km and expected travel minutes), the model can't tell which one deserves the credit. The coefficients become unstable: they swing wildly, flip sign, or get huge standard errors, even though the overall predictions stay fine.

![Two panels: predictor directions 62 degrees apart (good, independent information) versus only 8 degrees apart (bad, nearly the same direction)](figures/multicollinearity.svg)

**Detect it with the VIF** (variance inflation factor):

$$VIF_j = \frac{1}{1 - R_j^2}$$

where $R_j^2$ is how well predictor $j$ can be predicted from the *other* predictors.

| VIF | Reading |
|---|---|
| below 5 | fine |
| 5 to 10 | some concern |
| above 10 | serious problem |

**Fixes:** drop one of the pair, combine them, or use **regularisation** (ridge or lasso regression), which shrinks coefficients and calms them down. Lasso can shrink some to exactly zero, so it also picks features.

### 6.9 Overfitting and underfitting 📚

![Three fits of increasing flexibility to the same curved data: a straight line underfits, a smooth curve fits well, and a wiggly curve overfits the noise, with training and new-data R-squared under each](figures/overfitting.svg)

| | Underfitting | Good fit | Overfitting |
|---|---|---|---|
| What it does | misses the real pattern | captures the pattern | memorises the noise too |
| Training score | bad | good | **amazing** |
| New-data score | bad | good | **bad** |
| Like a student who… | didn't study | understood the material | memorised last year's answer key 📝 |

That last student scores 100% on last year's paper and fails this year's. Nothing was learned, only memorised.

```python
import numpy as np
rng = np.random.default_rng(13)
x_tr = rng.uniform(0, 1, 15);  y_tr = 3.1 * x_tr + 0.23 + rng.normal(0, 0.3, 15)
x_te = rng.uniform(0, 1, 200); y_te = 3.1 * x_te + 0.23 + rng.normal(0, 0.3, 200)
r2 = lambda y, yh: 1 - ((y - yh) ** 2).sum() / ((y - y.mean()) ** 2).sum()
for deg in [1, 3, 9]:
    c = np.polyfit(x_tr, y_tr, deg)
    print(deg, round(r2(y_tr, np.polyval(c, x_tr)), 2), round(r2(y_te, np.polyval(c, x_te)), 2))
# 1 0.89 0.85   ← simple and honest
# 3 0.92 0.81
# 9 0.98 0.64   ← best on training, worst on new data
```

**The cures:** more data, a simpler model, regularisation, early stopping, pruning trees, and above all **cross-validation**.

#### Cross-validation in one picture

```mermaid
flowchart TD
    D["Training data split into 5 blocks"] --> F1["Round 1: test on block 1, train on 2-5"]
    D --> F2["Round 2: test on block 2, train on the rest"]
    D --> F3["Rounds 3, 4, 5: same idea"]
    F1 --> AVG["Average the 5 test scores<br/>= an honest estimate for new data"]
    F2 --> AVG
    F3 --> AVG
```

**The honest workflow:**

1. **Split:** training / validation / test (e.g. 70 / 15 / 15).
2. **Train** on training data.
3. **Tune** settings using validation data (or cross-validation).
4. **Report** the test score **once**, at the very end.
5. If you keep peeking at the test set and tweaking, it silently becomes a validation set, and your reported score is too optimistic.

> 💡 Training scores show **memory**. Held-out scores show **learning**. Only the second one counts.

### 6.10 Logistic regression: when the answer is yes or no

#### 🤔 What is it?

A regression for **yes/no** outcomes: will this customer cancel? Will this order be late? Will this user click? It predicts a **probability** between 0 and 1.

#### ❤️ Why not just use a straight line?

A straight line on 0/1 data happily predicts a "115% chance" or a "−15% chance". 🙃 Logistic regression fits a straight line on a different scale (the **log-odds**), then squashes the result into the 0-to-1 range with an S-shaped curve called the **sigmoid**:

$$\log\frac{p}{1-p} = b_0 + b_1 x \qquad\Longleftrightarrow\qquad p = \frac{1}{1 + e^{-(b_0 + b_1 x)}}$$

![The S-shaped logistic curve squashing any number into a probability between 0 and 1, crossing 0.5 at zero](figures/logistic-sigmoid.svg)

#### Odds vs probability (quick detour)

**Odds** $= p / (1 - p)$. A probability of 0.75 is odds of 3 (to 1): "three times more likely to happen than not". 🏇

#### Reading the coefficients: odds ratios

Raw coefficients are in "log-odds", which nobody thinks in. Take $e^{b_1}$ to get an **odds ratio** (OR):

| OR | Meaning |
|---|---|
| 2.0 | each +1 in $x$ **doubles the odds** (not the probability!) |
| 1.0 | no association |
| 0.6 | 40% lower odds |

**🌍 Example:** a model of exam passing vs study hours gives a coefficient of 0.935 per hour, so $e^{0.935} \approx 2.55$: each extra hour multiplies the **odds** of passing by about 2.55. In probability terms that's a big jump near the middle (from 2 to 3 hours: +6 points; from 5 to 6 hours: +22 points), and a small one near 0% or 100%.

> ⚠️ "Doubles the odds" ≈ "doubles the chance" **only when the outcome is rare**. For common outcomes they're very different (Part 7 shows the numbers).

#### What changes from linear regression

- **Fitting:** no simple formula. The software searches for the coefficients that make the data most likely (maximum likelihood, Part 4).
- **Scoring:** R² doesn't apply. Use **AUC** (the chance the model ranks a random "yes" above a random "no"; 0.5 = coin flip, 1.0 = perfect) or **log loss**, on held-out data.
- **Check class balance first:** if 5% of customers cancel, a model that always says "stays" is 95% accurate and completely useless. 🤡

### 🧠 Test yourself (Part 6)

1. Regressing monthly spend (₹) on customer age gives slope 120 and intercept 800. What does each mean? Trust the intercept?
2. R² = 0.85, but the residual plot shows a clear U shape. Good enough?
3. One store is ten times bigger than the rest. With it, the slope of sales on floor area is 0.4; without it, 2.1. What's this point called, and what do you report?
4. Version B converts better than A overall, but worse than A on mobile **and** worse on desktop. How?
5. A churn model has coefficient 0.69 on `filed_complaint`. A colleague says "a complaint doubles the chance of churning." Fix the sentence.
6. Model A: R² 0.95 on training, 0.60 on test. Model B: 0.80 and 0.78. Which do you ship?

<details>
<summary>Show answers</summary>

1. Each extra year of age goes with **₹120 more spend per month**, on average. The intercept says a newborn spends ₹800/month 👶💸. Age 0 is far outside the data, so the intercept just anchors the line.
2. **No.** A U shape means the wrong form; the errors are predictable. Try a transform or a squared term, then recheck. R² can't detect the wrong shape.
3. A **high-leverage, influential point**. Check whether it's an error or a different kind of store. Report the fit with and without it, and explain. Don't quietly delete it.
4. **Simpson's paradox.** B got far more of the segment that converts well overall (e.g. desktop). Compare within segments, where A wins. Then ask why the device mix differs: in a fair random split both groups should look alike, so run an SRM check per segment.
5. $e^{0.69} \approx 2$, so a complaint goes with about **double the odds** of churning. That's close to "double the chance" only if churn is rare. And it's an **association**: unhappy customers both complain *and* leave.
6. **Model B.** A's big drop from training to test means it memorised noise. The test score is the honest one, and B wins there.

</details>

---

## 🛠 Part 7: When Real Data Misbehaves

*Your boss: "The data is skewed, full of outliers, and some of it is in time order. Can we still trust any of this?" Yes, if you use the right tools.*

**By the end of this part you can:** choose tests that survive skew and outliers, describe messy data without letting one bad row win, report an A/B lift honestly, avoid the classic time-series traps, and put an error bar on *anything* with the bootstrap.

### 7.1 Transform first: the log trick 🪵

Most money-and-time data is right-skewed (Part 3, log-normal). A **log transform** often fixes it:

![A right-skewed income distribution before and after a log transform, which makes it roughly bell-shaped](figures/log-transform.svg)

**Why it works:** the log squeezes big values and stretches small ones. It turns "multiplying" into "adding":

$$\log(2x) - \log(x) = \log 2 \quad \text{whatever } x \text{ is}$$

So "doubled" means the same step everywhere, whether ₹100 → ₹200 or ₹10,000 → ₹20,000. Results on the log scale read naturally as **percentages**.

Use `np.log` for strictly positive values, `np.log1p` (= log(1 + x)) when zeros are possible.

**Your options, best first:**

| Option | When |
|---|---|
| **Transform** (log, square root) | positive, right-skewed data; keeps the power of normal-based tests |
| **Rank-based test** | ratings, heavy outliers, or the transform didn't help |
| **Robust summaries** (median, MAD) | *describing* messy data |
| **Bootstrap** | when you have no formula at all (7.6) |

### 7.2 Rank-based (non-parametric) tests 🏅

#### 🤔 What is it?

Throw away the actual values and keep only their **ranks** (1st, 2nd, 3rd…), then test the ranks.

```text
Values:   12    5000    15    9000    13
Ranks:     1       4     3       5     2     ← the test only sees this row
```

#### ❤️ Why should I care?

Ranks have no outliers, no skew and no units. A billionaire's salary becomes just "1st place". These tests are **far less fooled** by the exact problems that break t-tests. The cost: a little less power when the data actually *is* nicely bell-shaped.

| Rank-based test | Replaces | Use for |
|---|---|---|
| **Mann-Whitney U** | two-sample t-test | two independent groups |
| **Wilcoxon signed-rank** | paired t-test | the same subjects before/after |
| **Kruskal-Wallis** | one-way ANOVA | three or more groups |
| **Friedman** | repeated-measures ANOVA | 3+ conditions on the same subjects |
| **Spearman** | Pearson correlation | ranked or curved-but-monotonic relationships |
| **Sign test** | anything paired | ultra-safe: only counts ups vs downs |

**🌍 Example: one crazy value**

```python
import numpy as np
from scipy import stats
a = np.array([12, 15, 14, 13, 900, 14, 12, 13, 15, 14])   # one 900 (a logging glitch?)
b = np.array([20, 22, 21, 19, 23, 21, 20, 22, 21, 23])

print(round(stats.ttest_ind(a, b, equal_var=False).pvalue, 2))          # 0.38 ← fooled by the 900
print(round(stats.mannwhitneyu(a, b, alternative="two-sided").pvalue, 4))  # 0.0027 ← b is clearly higher
```

The single 900 inflates group A's mean and SD so much that the t-test sees nothing. The rank test notices that nine of A's ten values sit below every value in B.

> ⚠️ **Fine print:** Mann-Whitney really tests "does one group tend to produce larger values?". It reads as "the medians differ" only if both groups have a similar shape. Plot both groups before interpreting.

#### The permutation test: "what would pure chance do?" 🔀

If the group labels meant nothing, shuffling them shouldn't matter. So: shuffle the labels thousands of times, recompute the gap each time, and count how often a shuffled gap is at least as big as your real one. **That share is your p-value.** No bell-curve assumption, and it works for any statistic you like: means, medians, ratios, anything.

```python
import numpy as np
rng = np.random.default_rng(9)
a = np.array([12, 15, 14, 13, 16, 14, 12, 13])
b = np.array([20, 22, 21, 19, 23, 21, 20, 22])
observed = b.mean() - a.mean()
pool = np.concatenate([a, b])
gaps = []
for _ in range(10_000):
    s = rng.permutation(pool)
    gaps.append(s[8:].mean() - s[:8].mean())
print(observed, (np.abs(gaps) >= abs(observed)).mean())   # 7.375 and about 0.0002
```

(`scipy.stats.permutation_test` does this in one call.)

### 7.3 Robust statistics: describing data that misbehaves 🛡️

#### The breakdown point

**How much of your data can be garbage before a statistic becomes garbage?**

![Two panels showing that one corrupted value destroys the mean, while more than half the data must be corrupted to destroy the median](figures/breakdown-point.svg)

- **Mean:** 0%. One single crazy value can drag it anywhere.
- **Median:** 50%. You'd have to corrupt half the data.

This is the formal version of the CEO-salary story from Part 1.

#### MAD: a robust "standard deviation"

The **median absolute deviation**: the median distance from the median.

$$MAD = \text{median}\big(\lvert x_i - \text{median}(x) \rvert\big) \qquad \hat{\sigma}_{robust} = 1.4826 \times MAD$$

(The 1.4826 makes it match the SD for normal data.) The **robust z-score** uses these instead of mean and SD:

$$z_{robust} = \frac{x_i - \text{median}}{1.4826 \times MAD} \qquad \text{flag if } \lvert z_{robust} \rvert > 3.5$$

**🌍 Worked example:** six delivery times: 18, 19, 20, 21, 22, **950** minutes (someone forgot to press "delivered").

```text
sorted: 18, 19, 20, 21, 22, 950     median = (20 + 21) / 2 = 20.5
distances from 20.5:  2.5, 1.5, 0.5, 0.5, 1.5, 929.5
MAD = median of those = 1.5       robust SD = 1.4826 × 1.5 ≈ 2.2
robust z of 950 = (950 − 20.5) / 2.2 ≈ 420   → wildly flagged 🚩
```

#### Masking: why the usual z-score fails 🎭

The usual z-score is built from the mean and SD, **the very things outliers corrupt**. Outliers inflate the SD, which shrinks their own z-scores. With 11 values, the largest possible ordinary z-score is only about 3.02, so a giant outlier *barely* crosses 3. Add a second outlier and they hide behind each other (both drop to about 2.1–2.2), while robust z-scores still flag both at over 300. This hiding effect is called **masking**.

```python
import numpy as np
x = np.array([12, 14, 13, 15, 14, 12, 16, 13, 14, 15, 500, 480])   # two bad rows
naive = (x - x.mean()) / x.std(ddof=1)
mad = np.median(np.abs(x - np.median(x)))
robust = (x - np.median(x)) / (1.4826 * mad)
print(naive[-2:].round(2), robust[-2:].round(0))   # [2.19 2.09] vs [328. 314.]
```

**Other robust tools:** the **trimmed mean** (drop the top and bottom 10–20%, then average), the **IQR**, and robust regression (e.g. `HuberRegressor` in scikit-learn).

> 💡 Robust methods are **insurance**: you pay a small efficiency cost on clean data, in exchange for protection on messy data. Buy it when your data is genuinely suspect.

---

### 7.4 Yes/no outcomes: risk, odds, and honest reporting 📰

A chi-square test (Part 5) answers "is there a difference?". These measures answer "**how big**, and does it matter?".

| Measure | Formula | Plain meaning |
|---|---|---|
| **Risk** (proportion) | $\hat{p} = \text{events} / \text{total}$ | share who had the outcome |
| **Relative risk (RR)** | $p_1 / p_0$ | how many *times* the risk changed |
| **Relative lift** | $p_1 / p_0 - 1$ | the "+12%" marketers love |
| **Absolute difference (ARR)** | $p_0 - p_1$ | the change in percentage **points** |
| **NNT** (number needed to treat) | $1 / \text{ARR}$ | how many people you must treat for **one** to benefit |
| **Odds ratio (OR)** | $\dfrac{p_1/(1-p_1)}{p_0/(1-p_0)}$ | how many times the *odds* changed |

#### 🗞️ How headlines mislead

"New drug **cuts risk by 50%**!" 😮 …from 2% to 1%. That's 1 percentage point. **NNT = 100**: treat 100 people to prevent one case. Both statements are true; only one tells the whole story.

> 🎯 **Always report the baseline next to any relative number.**

#### Odds ratio vs relative risk

They agree only when the outcome is **rare**:

| Risk goes from… | RR | Odds go from… | OR |
|---|---|---|---|
| 1% → 2% | 2.0 ("risk doubled") | 0.0101 → 0.0204 | 2.02 (close) |
| 50% → 60% | 1.2 ("risk up 20%") | 1.0 → 1.5 | **1.5** ("odds up 50%"!) |

**Rule:** if you can measure risks directly (an A/B test, following customers over time), report the **relative risk** and the absolute difference. Odds ratios are needed in **case-control** studies, where people are chosen *by their outcome* (say, 100 churners and 100 non-churners), and they're what logistic regression gives you.

#### An A/B result, reported properly ✅

```text
Version A:  1,204 / 10,000 = 12.04% ordered
Version B:  1,351 / 10,000 = 13.51% ordered

Absolute lift:   +1.47 percentage points
Relative lift:   13.51 / 12.04 − 1 = +12.2%
95% CI for the difference:  (+0.54, +2.40) points
p = 0.0018 (two-proportion z-test)
About 68 extra visitors per extra order (1 / 0.0147)
SRM check: 10,000 vs 10,000 ✓

Verdict: ship it. The effect is modest but real, and the whole CI is above zero.
```

```python
import numpy as np
from scipy import stats
a, b, n = 1204, 1351, 10_000
pa, pb = a / n, b / n
se = np.sqrt(pa * (1 - pa) / n + pb * (1 - pb) / n)
diff = pb - pa
print(round(diff * 100, 2), np.round(np.array([diff - 1.96 * se, diff + 1.96 * se]) * 100, 2))
# 1.47 [0.54 2.4]
```

> ⚠️ Generic effect-size labels ("small", "medium") don't know your business. A "small" 1.5-point lift in conversion can be worth a fortune.

### 7.5 Time series: when order matters ⏰

A **time series** is data where the **order** carries information: daily orders, hourly server load, monthly revenue.

![A time series split into its upward trend, its repeating seasonal component, and leftover noise](figures/time-series-decomp.svg)

$$\text{observed} = \text{trend} + \text{seasonality} + \text{noise}$$

| Ingredient | Meaning | QuickBite example |
|---|---|---|
| **Trend** | the long-run direction | orders growing month after month 📈 |
| **Seasonality** | a pattern that repeats | Friday-night spikes, festival-season peaks 🎉 |
| **Noise** | everything else | a random rainy Tuesday |

#### Why time series break ordinary statistics

**Rows are not independent.** Today's orders look a lot like yesterday's. That breaks the independence assumption of t-tests, regression standard errors and confidence intervals: they become too narrow and too confident, and a long trend can look like a "significant" effect.

> 🚨 **The #1 time-series mistake:** a **random** train/test split. It lets the model train on Wednesday and "predict" Tuesday, which is impossible in real life. **Split by time:** train on the past, test on the future (a "walk-forward" evaluation).

#### Stationarity, in plain words

A series is **stationary** if its average level and its wiggle size stay about the same over time. Many classic forecasting methods (like ARIMA) need this.

![A stationary series with constant level and spread next to a trending series whose level and spread both grow](figures/stationarity.svg)

A common formal check is the **ADF test** (`adfuller` in statsmodels), whose null hypothesis is "not stationary": a small p-value suggests the series is stationary.

**Standard fix: differencing.** Model the *change* instead of the level:

```text
orders:   100, 103, 101, 108, 112
change:     –,  +3,  −2,  +7,  +4     ← the upward trend is gone
```

#### Autocorrelation: does today predict tomorrow?

**Autocorrelation** is the correlation of a series with itself, shifted by some number of steps (a "lag").

![An autocorrelation plot starting near 1 at lag 0 and decaying smoothly](figures/acf.svg)

| Pattern in the autocorrelation plot | Means |
|---|---|
| high at lag 1, slowly fading | short-term memory, or a trend |
| spike at lag 7 (daily data) | a **weekly** cycle |
| spike at lag 12 (monthly data) | a **yearly** cycle |
| everything near 0 | no memory: unpredictable noise |

(The figure above shows only the slow fade. A weekly cycle would add a bump at lag 7.)

#### Practical rules

- 📊 Plot the series before doing anything.
- 🥱 **Always compare with a naive baseline**: "tomorrow = today", and "same day last week". In a QuickBite-style simulation with a weekly cycle, the one-line "same day last week" forecast beat an ARIMA model that ignored the cycle. A fancy model that loses to a one-liner shouldn't ship.
- 🔮 Beware leakage through time: "average of the last 7 days" is fine; anything computed using future days is not.

### 7.6 The bootstrap: error bars for anything 🥾

#### 🤔 What is it?

A way to estimate how much a statistic would wobble, **using only your one sample**, by resampling it.

```text
1. From your n values, draw n values WITH replacement
   (some appear twice, some not at all)
2. Compute your statistic (mean, median, 90th percentile, AUC...)
3. Repeat 10,000 times
4. The middle 95% of those 10,000 results ≈ a 95% confidence interval
```

> 🎩 **Think of it this way:** you have one hand of cards, not the whole deck. Write each card on a slip, put the slips in a hat, draw a full hand *with replacement*, note the result, and repeat thousands of times. How much the results wobble tells you how uncertain your one real hand is.

#### ❤️ Why should I care?

There's no neat formula for the CI of a **median**, a **ratio of two means**, a **90th percentile delivery time**, or a model's **AUC**. The bootstrap handles them all with the same recipe.

```python
import numpy as np
rng = np.random.default_rng(30)
orders = rng.lognormal(mean=6, sigma=0.8, size=400)    # 400 skewed order values (₹)

boot = [np.median(rng.choice(orders, size=len(orders), replace=True)) for _ in range(10_000)]
lo, hi = np.percentile(boot, [2.5, 97.5])
print(f"median = {np.median(orders):.0f}, 95% CI = ({lo:.0f}, {hi:.0f})")
```

(Or in one line: `scipy.stats.bootstrap((orders,), np.median)`.)

**Its limits:** it still assumes independent rows and a representative sample, and it struggles with tiny samples and extreme statistics like the maximum. It's not magic, just very handy.

### 🧠 Test yourself (Part 7)

1. Support response times are badly right-skewed, with a few 10-hour waits. You compare two teams, 25 tickets each. What do you do before testing, and which tests would you consider?
2. A side effect drops from 4% to 3%. Give the relative risk, relative reduction, absolute reduction and NNT. Which goes in the headline?
3. A colleague forecasts daily orders, splits the days into train and test **at random**, and reports a tiny error. What's wrong?
4. You need a 95% CI for the **median** order value and have no formula. How?

<details>
<summary>Show answers</summary>

1. **Plot first** (box plots or histograms). If all times are positive, try a log transform and a Welch t-test on the logs. If that doesn't fix the shape, use **Mann-Whitney U**. Decide *before* looking at p-values.
2. RR = 0.03 / 0.04 = **0.75**, so a **25% relative reduction**. Absolute reduction = **1 percentage point**, NNT = 1 / 0.01 = **100**. Lead with the absolute numbers ("4% → 3%; treat 100 people to prevent one case"), because "25% lower" sounds bigger than it is.
3. A random split lets the model learn from days **after** the ones it's tested on: impossible in production. **Split by time**, and compare against naive and "same day last week" baselines.
4. **Bootstrap it:** resample the orders with replacement, take the median each time, repeat 10,000 times, and read off the 2.5th and 97.5th percentiles.

</details>

---

## 🏁 Part 8: The Whole Journey in One Project

*The big one. Your boss: "About a third of our QuickBite Gold subscribers cancel. Should we offer them a discount to stay? And if so, to whom?"*

This project uses **every part** of the guide. Re-read it before any data science interview. 🎓

### The plan

```mermaid
flowchart LR
    A["Describe<br/>(Part 1)"] --> B["Test what's real<br/>(Parts 4-5)"]
    B --> C["Model the risk<br/>(Part 6)"]
    C --> D["Decide with<br/>expected value (Part 2)"]
    D --> E["Confirm with an<br/>A/B test (Part 5)"]
```

### The code (simulated data, so a real signal is built in)

```python
import numpy as np, pandas as pd
from scipy import stats
import statsmodels.formula.api as smf
from sklearn.model_selection import train_test_split
from sklearn.metrics import roc_auc_score

# 1. simulate 5,000 QuickBite Gold subscribers (a real signal is built in)
rng = np.random.default_rng(42)
n = 5000
tenure   = rng.integers(1, 72, n)                          # months subscribed
monthly  = np.round(rng.lognormal(3.6, 0.6, n), 2)          # monthly spend, skewed
plan     = rng.choice(["Basic", "Standard", "Premium"], n, p=[0.5, 0.3, 0.2])
support  = rng.poisson(1.5, n)                             # support chats
contract = rng.choice(["Month-to-month", "One year", "Two year"], n, p=[0.55, 0.3, 0.15])
logit = (-0.03 * tenure + 0.8 * (contract == "Month-to-month")
         - 0.25 * support + 0.5 * (plan == "Basic"))
churn = (rng.random(n) < 1 / (1 + np.exp(-logit))).astype(int)
df = pd.DataFrame({"tenure": tenure, "monthly": monthly, "plan": plan,
                   "support": support, "contract": contract, "churn": churn})

# 2. describe first (Part 1)
print(f"churn rate = {df['churn'].mean():.1%}")                       # 33.8%
print(f"monthly spend skew = {df['monthly'].skew():.2f}")              # 2.18 → use medians
print(df.groupby("contract")["churn"].mean().round(3))

# 3. is it real? (Part 5)
ct = pd.crosstab(df["contract"], df["churn"])
chi2, p, dof, _ = stats.chi2_contingency(ct)
print(f"contract vs churn: p = {p:.2g}, Cramer's V = {np.sqrt(chi2 / ct.values.sum()):.3f}")
churned, stayed = df.loc[df.churn == 1, "monthly"], df.loc[df.churn == 0, "monthly"]
print(f"spend, Mann-Whitney p = {stats.mannwhitneyu(churned, stayed).pvalue:.3f}")
res = stats.ttest_ind(df.loc[df.churn == 1, "tenure"], df.loc[df.churn == 0, "tenure"], equal_var=False)
ci = res.confidence_interval()
print(f"tenure gap 95% CI = ({ci.low:.1f}, {ci.high:.1f}) months")

# 4. model on 75%, score on the held-out 25% (Part 6)
train, test = train_test_split(df, test_size=0.25, random_state=42, stratify=df["churn"])
model = smf.logit("churn ~ tenure + np.log(monthly) + support + C(contract) + C(plan)",
                  data=train).fit(disp=0)
print(np.exp(model.params).round(2))                                   # odds ratios
pred = model.predict(test)
print(f"held-out AUC = {roc_auc_score(test['churn'], pred):.3f}")

# 5. decide with expected value (Part 2)
value, cost, save_rate = 100, 5, 0.25
gain = pred * save_rate * value - cost
for rule, mask in [("everyone", pred >= 0), ("p >= 0.5", pred >= 0.5), ("p >= 0.2", pred >= 0.2)]:
    print(f"{rule:9s}: {mask.sum():4d} offers, expected gain {gain[mask].sum():6.0f}")
```

### What we found, step by step

**Step 1–2: Describe first.** Churn is **33.8%**. Monthly spend has skew 2.18 (strongly right-skewed), so we compare **medians**, not means. Month-to-month subscribers churn at **42%**, versus about 23–24% on yearly contracts. 👀

**Step 3: Is it real?**

| Question | Test | Result | Plain English |
|---|---|---|---|
| Does contract type relate to churn? | chi-square | p ≈ 1e-42, Cramér's V = 0.20 | very real, small-to-medium strength |
| Do churners spend differently? | Mann-Whitney (skewed data) | p = 0.10 | no clear difference |
| Are churners newer customers? | Welch t-test with CI | gap of 9.2 to 11.5 months | yes: churners are about 10 months newer |

⚠️ This shows **association**, not causation. We can't randomly assign people to contracts.

**Step 4: Model the risk.** A logistic regression scores **AUC ≈ 0.73** on held-out customers: decent, far from perfect. Reading the odds ratios: a one-year contract has about **0.39 times** the odds of churning compared with month-to-month; each support chat multiplies the odds by about **0.77**.

**Step 5: Decide with expected value.** Say a discount costs ₹5, a saved customer is worth ₹100, and the offer saves 1 in 4 customers who were about to leave. For a customer with churn probability $p$:

$$E[\text{gain}] = p \times 0.25 \times 100 - 5 \quad > 0 \quad \text{whenever} \quad p > 0.2$$

| Who gets the offer | Offers | Expected gain (₹) |
|---|---|---|
| Everyone | 1,250 | 4,515 |
| Only if $p \ge 0.5$ (the "default" cut-off) | 244 | 2,396 |
| Only if $p \ge 0.2$ (the cost-based cut-off) | 968 | **4,946** ✅ |

The usual 0.5 threshold leaves half the money on the table. **The right threshold comes from the costs, not from the model.**

**Step 6: Confirm causally.** Run an A/B test of the offer on high-risk customers. Some customers would leave no matter what, and some would stay anyway. The money is in the ones the offer actually *changes* (this idea is called **uplift modelling**).

### 🎤 How to defend this analysis in an interview

1. "I checked **data quality** first: missing values, duplicates, units, class balance, and whether rows are independent."
2. "I looked at **distributions** before choosing summaries, and used medians because spend is skewed."
3. "I picked a **test that fits each variable type** and checked assumptions instead of assuming them."
4. "I reported **effect sizes and confidence intervals**, not just p-values, and the **baseline** next to every relative number."
5. "I validated on **held-out data** with a stratified split, and compared with a **naive baseline**."
6. "I set the decision threshold from **costs**, using expected value."
7. "I'm careful about **causation**: this is observational data, so I'd confirm with an **A/B test**."
8. "I know the **limits**: unmeasured confounders (income, competitor offers), and customer behaviour drifts over time."

Every line of that list is a concept from this guide. 🎉

---

## 📎 Appendices

### A. Formula Sheet (with translations)

*Greek letters = population (the truth). Latin letters = sample (your estimate).*

#### A.1 Describing data

| Name | Formula | In plain English |
|---|---|---|
| Mean | $\bar{x} = \frac{1}{n}\sum x_i$ | add up, divide by the count |
| Median | middle of the sorted data | half below, half above |
| Range | $\max - \min$ | total width |
| Sample variance | $s^2 = \frac{1}{n-1}\sum (x_i - \bar{x})^2$ | average squared distance from the mean |
| Population variance | $\sigma^2 = \frac{1}{N}\sum (x_i - \mu)^2$ | same, when you have everyone |
| Standard deviation | $s = \sqrt{s^2}$ | typical distance from the mean |
| Coefficient of variation | $CV = s / \bar{x}$ | spread relative to size |
| IQR | $Q_3 - Q_1$ | width of the middle half |
| Outlier fences | $Q_1 - 1.5\,IQR,\;\; Q_3 + 1.5\,IQR$ | "look closer" beyond these |
| z-score | $z = (x - \bar{x}) / s$ | SDs away from the mean |
| Min-max scaling | $(x - \min)/(\max - \min)$ | squeeze into $[0, 1]$ |
| Covariance | $\frac{1}{n-1}\sum (x_i - \bar{x})(y_i - \bar{y})$ | do they move together? (in units) |
| Pearson $r$ | $\text{cov}(x,y) / (s_x s_y)$ | straight-line togetherness, −1 to 1 |

#### A.2 Probability

| Rule | Formula |
|---|---|
| Complement | $P(\text{not } A) = 1 - P(A)$ |
| At least one | $1 - P(\text{none})$ |
| Addition (overlapping) | $P(A \cup B) = P(A) + P(B) - P(A \cap B)$ |
| Conditional | $P(A \mid B) = P(A \cap B) / P(B)$ |
| Independence | $P(A \cap B) = P(A)\,P(B)$ |
| Total probability | $P(A) = \sum_i P(A \mid B_i)\,P(B_i)$ |
| Bayes | $P(A \mid B) = P(B \mid A)\,P(A) / P(B)$ |
| Expected value | $E[X] = \sum x\,P(x)$ |
| Permutations | $n! / (n-r)!$ (order matters) |
| Combinations | $n! / [r!\,(n-r)!]$ (order doesn't) |

($\cup$ = "or", $\cap$ = "and".)

#### A.3 Distributions

| Distribution | Probability | Mean | Variance |
|---|---|---|---|
| Bernoulli($p$) | $P(1) = p$ | $p$ | $p(1-p)$ |
| Binomial($n,p$) | $\binom{n}{k}p^k(1-p)^{n-k}$ | $np$ | $np(1-p)$ |
| Poisson($\lambda$) | $e^{-\lambda}\lambda^k / k!$ | $\lambda$ | $\lambda$ |
| Geometric($p$) | $(1-p)^{k-1}p$ | $1/p$ | $(1-p)/p^2$ |
| Uniform($a,b$) | $1/(b-a)$ | $(a+b)/2$ | $(b-a)^2/12$ |
| Normal($\mu,\sigma^2$) | bell curve | $\mu$ | $\sigma^2$ |
| Exponential($\lambda$) | $\lambda e^{-\lambda x}$ | $1/\lambda$ | $1/\lambda^2$ |
| Beta($a,b$) | on $[0, 1]$ | $a/(a+b)$ | $\frac{ab}{(a+b)^2(a+b+1)}$ |
| Log-normal | $\log X \sim N(\mu, \sigma^2)$ | $e^{\mu + \sigma^2/2}$ | $(e^{\sigma^2}-1)e^{2\mu+\sigma^2}$ |

**Critical values:** 90% → 1.645 · 95% → **1.96** · 99% → 2.576 (two-sided). One-sided 95% → 1.645.

**Empirical rule:** about 68% / 95% / 99.7% of normal data within 1 / 2 / 3 SDs.

#### A.4 Estimation

| Name | Formula |
|---|---|
| Standard error of the mean | $SE = s / \sqrt{n}$ |
| 95% CI for a mean | $\bar{x} \pm 1.96\,s/\sqrt{n}$ (small $n$: use $t_{0.975,\,n-1}$) |
| 95% CI for a proportion (Wald) | $\hat{p} \pm 1.96\sqrt{\hat{p}(1-\hat{p})/n}$ (prefer Wilson for small $n$) |
| CI for a difference in means | $(\bar{x}_1 - \bar{x}_2) \pm 1.96\sqrt{s_1^2/n_1 + s_2^2/n_2}$ |
| Sample size, mean | $n = (1.96\,\sigma / E)^2$ |
| Sample size, proportion | $n = 1.96^2\,p(1-p) / E^2$ |
| A/B users per group (α 0.05, power 80%) | $n \approx 16\,p(1-p) / \delta^2$ |

#### A.5 Testing

| Test | Statistic | df |
|---|---|---|
| One-sample t | $(\bar{x} - \mu_0) / (s/\sqrt{n})$ | $n - 1$ |
| Welch two-sample t | $(\bar{x}_1 - \bar{x}_2) / \sqrt{s_1^2/n_1 + s_2^2/n_2}$ | Welch-Satterthwaite |
| Paired t | $\bar{d} / (s_d / \sqrt{n})$ | $n - 1$ |
| ANOVA | $F = \frac{SS_{between}/(k-1)}{SS_{within}/(N-k)}$ | $k-1,\; N-k$ |
| Chi-square | $\sum (O - E)^2 / E$ | $(r-1)(c-1)$ |
| Correlation | $r\sqrt{(n-2)/(1-r^2)}$ | $n - 2$ |

#### A.6 Regression and effect sizes

| Name | Formula |
|---|---|
| Slope | $b_1 = \frac{\sum (x_i-\bar{x})(y_i-\bar{y})}{\sum (x_i-\bar{x})^2} = r\,s_y/s_x$ |
| Intercept | $b_0 = \bar{y} - b_1\bar{x}$ |
| Residual | $e = y - \hat{y}$ |
| R² | $1 - SSE/SST$ |
| Adjusted R² | $1 - (1-R^2)(n-1)/(n-p-1)$ |
| VIF | $1 / (1 - R_j^2)$ |
| Logistic model | $p = 1 / (1 + e^{-(b_0 + b_1 x)})$ |
| Odds ratio from a coefficient | $e^{b}$ |
| Cohen's d | $(\bar{x}_1 - \bar{x}_2) / s_{pooled}$ |
| Relative risk / lift | $p_1 / p_0$ and $p_1/p_0 - 1$ |
| NNT | $1 / \lvert p_0 - p_1 \rvert$ |
| Cramér's V | $\sqrt{\chi^2 / (n \cdot \min(r-1, c-1))}$ |
| MAD and robust z ($\tilde{x}$ = median) | $\text{median}\lvert x_i - \tilde{x}\rvert$; $\;(x_i - \tilde{x}) / (1.4826\,MAD)$ |

### B. Which Tool Do I Use? Cheat Tables

#### B.1 Which test?

```mermaid
flowchart TD
    Q{"What are you comparing?"}
    Q -->|"one average vs a target"| A1["One-sample t-test"]
    Q -->|"two averages"| A2{"Same subjects twice?"}
    A2 -->|no| A21["Welch's t-test"]
    A2 -->|yes| A22["Paired t-test"]
    Q -->|"3+ averages"| B1["ANOVA, then Tukey"]
    Q -->|"counts in categories"| C1{"Expected counts at least 5?"}
    C1 -->|yes| C11["Chi-square"]
    C1 -->|no| C12["Fisher's exact"]
    Q -->|"a relationship"| D1{"Straight line, no wild outliers?"}
    D1 -->|yes| D11["Pearson r"]
    D1 -->|no| D12["Spearman rho"]
    Q -->|"unsure or nasty data"| E1["Bootstrap or permutation test"]
```

**Skewed, ranked or outlier-heavy data?** Try a log transform; if that fails, swap in the rank-based version:

| Classic test | Rank-based swap |
|---|---|
| Welch's t-test | Mann-Whitney U |
| Paired t-test | Wilcoxon signed-rank |
| One-way ANOVA | Kruskal-Wallis |
| Repeated-measures ANOVA | Friedman |
| Pearson r | Spearman rho |

**Want to predict rather than compare?** A number → linear regression. Yes/no → logistic regression.

#### B.2 Which distribution?

| Your data is… | Try |
|---|---|
| one yes/no | Bernoulli |
| successes out of $n$ tries | Binomial |
| events per time window | Poisson (negative binomial if variance ≫ mean) |
| tries until first success | Geometric |
| sampling without replacement from a small group | Hypergeometric |
| time until next event | Exponential |
| an unknown rate between 0 and 1 | Beta |
| symmetric measurements, or averages | Normal |
| positive with a long right tail (money, time) | Log-normal |
| a small-sample average with estimated SD | Student's t |

#### B.3 Choosing a significance level

| Situation | α |
|---|---|
| everyday business work | 0.05 |
| medical or safety decisions | 0.01 or stricter |
| many comparisons | correct (Holm, Benjamini-Hochberg) |

**Never change α after seeing the data.**

#### B.4 Effect size rough guide

| Measure | Small | Medium | Large |
|---|---|---|---|
| Pearson $r$ | 0.1 | 0.3 | 0.5 |
| Cohen's $d$ | 0.2 | 0.5 | 0.8 |
| Cramér's V (2×2) | 0.1 | 0.3 | 0.5 |
| η² (ANOVA) | 0.01 | 0.06 | 0.14 |

These are generic defaults. Your business context matters more.

---

### C. Mixed Practice Questions

Every part has its own quiz. These mix topics, for revision once you've finished.

**Q1.** Ten students scored 45, 50, 52, 53, 55, 55, 58, 60, 65, 72. Find the mean, median, mode, range and SD.

<details>
<summary>Answer</summary>

```text
sum = 565  →  mean = 56.5
median = (55 + 55) / 2 = 55      mode = 55      range = 72 − 45 = 27
squared distances from 56.5: 132.25, 42.25, 20.25, 12.25, 2.25, 2.25, 2.25, 12.25, 72.25, 240.25
sum = 538.5   →   s² = 538.5 / 9 = 59.83   →   s ≈ 7.74
```

</details>

**Q2.** Salaries (thousands): 45, 47, 50, 52, 55, 5000. Mean or median?

<details>
<summary>Answer</summary>

**Median (51).** The mean is 874.8, which no employee earns. Report "median 51, IQR 6.5".

</details>

**Q3.** Can a standard deviation be negative?

<details>
<summary>Answer</summary>

**No.** It's the square root of an average of squares, so it's always ≥ 0. It's 0 only when every value is identical.

</details>

**Q4.** A bag has 4 red and 6 blue balls. Draw two without replacement. P(both red)?

<details>
<summary>Answer</summary>

$\frac{4}{10} \times \frac{3}{9} = \frac{12}{90} \approx 0.133$. The second draw is 3/9, not 4/10, because the first red ball is gone.

</details>

**Q5.** A test is 99% sensitive and 99% specific, for a disease affecting 1% of people. You test positive. Chance you're sick?

<details>
<summary>Answer</summary>

**About 50%.** Out of 100,000 people: 1,000 are sick and 990 test positive; 99,000 are healthy and 1% of them (990) also test positive. So $990 / 1980 = 0.5$. A positive moves you from 1% to 50%: a huge update, but still a coin flip. That's why confirmatory tests exist. **The base rate matters as much as the accuracy.**

</details>

**Q6.** A call centre gets 4 calls per minute on average. P(no calls in a minute)?

<details>
<summary>Answer</summary>

Poisson: $e^{-4} \approx 0.018$, about **1.8%**.

</details>

**Q7.** A sample of 64 values has mean 50 and SD 8. 95% CI for the population mean?

<details>
<summary>Answer</summary>

SE = 8/8 = 1, so CI = 50 ± 1.96 = **(48.04, 51.96)**.

</details>

**Q8.** How big a sample for a margin of error of 2, if the SD is about 10?

<details>
<summary>Answer</summary>

$n = (1.96 \times 10 / 2)^2 = 96.04$ → round **up** to **97**.

</details>

**Q9.** A t-test gives p = 0.20. Does that prove the groups are identical?

<details>
<summary>Answer</summary>

**No.** Failing to reject isn't accepting. The study may have been too small. To claim "no meaningful difference" you'd need an **equivalence test** with a pre-chosen margin and enough power.

</details>

**Q10.** A/B test: B converts 5.2% vs A's 5.0%, with 50,000 users each. Is B better?

<details>
<summary>Answer</summary>

```text
difference = 0.2 points
SE ≈ sqrt(0.05×0.95/50000 + 0.052×0.948/50000) ≈ 0.00139
z = 0.002 / 0.00139 ≈ 1.44   →   p ≈ 0.15   →   not significant
```

Even 50,000 per group can't reliably detect a 0.2-point lift. The rule of thumb gives about 194,000 per group for 80% power. Plan sample sizes **before** the test.

</details>

**Q11.** $r = -0.85$ between screen time and exam marks. Does screen time reduce marks?

<details>
<summary>Answer</summary>

**Can't conclude that.** Correlation isn't causation; a confounder (poor sleep → more scrolling *and* lower marks) or reverse causation could explain it. Also, $r^2 = 0.72$: about 72% of the variation lines up, not 85%.

</details>

**Q12.** Training error 0.01, test error 0.25. Diagnosis?

<details>
<summary>Answer</summary>

**Overfitting.** The model memorised the training data. Try more data, regularisation, a simpler model, early stopping, and cross-validation.

</details>

**Short-answer practice (write these out in full):**

1. Explain the Central Limit Theorem and two of its uses.
2. Explain Type I and Type II errors with an example of each.
3. What is a p-value? Name three things it is **not**.
4. Why do we usually report the SD rather than the variance?
5. Why does $n - 1$ appear in the sample variance?
6. Describe the four regression assumptions and how to check each.
7. What is multicollinearity, how do you detect it, and how do you fix it?
8. Statistical vs practical significance: explain with an example.
9. SD vs SE: what's the difference, and when do you report each?
10. Explain the base-rate fallacy with numbers.

<details>
<summary>Sample answer for #3</summary>

A p-value is the probability of data at least as extreme as yours, **assuming the null hypothesis is true**. It is **not** the probability that the null is true, **not** the probability your result is a coincidence, **not** the probability your alternative is correct, and **not** a measure of how big or important the effect is.

</details>

---

### D. Glossary in Plain English

| Term | Plain meaning |
|---|---|
| **Alternative hypothesis ($H_1$)** | the "something is going on" claim you're looking for evidence for |
| **ANOVA** | a test of whether 3+ group averages differ |
| **AUC** | chance a model ranks a random "yes" above a random "no"; 0.5 = coin flip, 1 = perfect |
| **Autocorrelation** | how much a series resembles itself shifted in time |
| **Base rate** | how common something is to begin with |
| **Bayes' theorem** | the rule for updating beliefs with evidence |
| **Bias** | a systematic error that more data doesn't fix |
| **Bootstrap** | resampling your own data to see how much a statistic wobbles |
| **Breakdown point** | share of garbage data a statistic can survive (mean 0%, median 50%) |
| **Central Limit Theorem** | averages of many values become bell-shaped |
| **Chi-square test** | a test of whether two categorical variables are related |
| **Coefficient of variation** | SD divided by mean: spread relative to size |
| **Cohen's d** | a gap between two means, in SD units |
| **Conditional probability** | probability of A *given* that B happened |
| **Confidence interval** | a range built so the method catches the true value, e.g. 95% of the time |
| **Confounder** | a hidden third variable that affects both things you're comparing |
| **Cook's distance** | how much the whole regression moves if you delete one point |
| **Correlation ($r$)** | straight-line togetherness, from −1 to +1 |
| **Covariance** | whether two variables move together, in their combined units |
| **Cross-validation** | rotating which chunk of data is held out for testing |
| **Data leakage** | using information a model won't have in real life |
| **Degrees of freedom** | roughly, the number of independent pieces of information |
| **Distribution** | the full list of possible values and how likely each is |
| **Effect size** | *how big* an effect is (vs whether it's "significant") |
| **Expected value** | the long-run average outcome |
| **Heteroscedasticity** | errors that get bigger (or smaller) across the range: a funnel |
| **Hypothesis test** | a procedure for deciding if data is surprising under "no effect" |
| **Independence** | knowing one thing tells you nothing about the other |
| **IQR** | width of the middle 50% of the data |
| **Law of large numbers** | averages settle toward the expected value as you repeat |
| **Leverage** | how isolated a point is in $x$ |
| **Logistic regression** | regression for yes/no outcomes; predicts probabilities |
| **MAD** | median distance from the median: a robust spread |
| **Margin of error** | half the width of a confidence interval |
| **Masking** | several outliers hiding each other from a z-score check |
| **Maximum likelihood** | choosing parameters that make the observed data most likely |
| **Mean / median / mode** | fair-share average / middle value / most common value |
| **Multicollinearity** | predictors that are near-duplicates, making coefficients unstable |
| **Mutually exclusive** | can't both happen |
| **NNT** | how many people you must treat for one to benefit |
| **Normal distribution** | the symmetric bell curve |
| **Null hypothesis ($H_0$)** | the boring "nothing is going on" default |
| **Odds** | $p/(1-p)$: how much more likely to happen than not |
| **Odds ratio** | ratio of two odds; close to relative risk only for rare outcomes |
| **Outlier** | a value unusually far from the rest |
| **Overfitting** | memorising noise: great on training data, bad on new data |
| **p-value** | chance of data this extreme *if* the null is true |
| **Parameter / statistic** | a number about the population / about the sample |
| **Peeking** | checking a test repeatedly and stopping at the first good result |
| **Percentile** | the value below which a given % of data falls |
| **Permutation test** | shuffling labels to see what chance alone produces |
| **Population / sample** | everyone you care about / the part you measured |
| **Power** | chance of detecting an effect that's really there |
| **Prediction interval** | a range for one new value (wider than a CI for the mean) |
| **Q-Q plot** | a plot to check if data looks normal (straight line = yes) |
| **R²** | share of the variation in $y$ the model explains |
| **Regression to the mean** | extreme results tend to be followed by less extreme ones, because part of any extreme was luck |
| **Relative risk** | how many times a risk changed |
| **Residual** | actual minus predicted |
| **Robust statistic** | one that isn't thrown off by a few weird values |
| **Sampling distribution** | how a statistic would vary across many repeated samples |
| **Simpson's paradox** | a trend in every group that flips when the groups are combined |
| **Skewness** | lopsidedness; which way the long tail points |
| **SRM (sample ratio mismatch)** | an A/B split that's off by more than chance allows: usually a bug |
| **Standard deviation** | typical distance from the mean |
| **Standard error** | the SD of an *estimate* (like a mean): $s/\sqrt{n}$ |
| **Standardization / normalization** | rescaling to mean 0, SD 1 / squeezing into 0 to 1 |
| **Stationarity** | a time series whose level and wiggles stay the same over time |
| **t-distribution** | a bell curve with fatter tails, for small samples |
| **Type I / Type II error** | false alarm / missed real effect |
| **Variance** | average squared distance from the mean |
| **z-score** | how many SDs a value is from the mean |

---

### E. The Top 20 Statistical Mistakes

*Print this. Stick it near your desk. 📌*

| # | Mistake | The fix |
|---|---|---|
| 1 | Reporting only a p-value | Add the effect size and a confidence interval |
| 2 | Treating "significant" as "important" | With huge samples, tiny useless effects are significant. Report the size. |
| 3 | Skipping data-quality checks | Look for missing values, duplicates and unit errors first |
| 4 | Random train/test split on time-ordered data | Split by time: train on the past, test on the future |
| 5 | Mean and SD on skewed data | Median and IQR, or log-transform first |
| 6 | Assuming normality without looking | Q-Q plot; rank-based tests if needed |
| 7 | Reporting accuracy on training data | Always score on held-out data |
| 8 | No naive baseline | If you can't beat "always predict the majority" or "same as last week", don't ship |
| 9 | Using mean/SD to hunt outliers | They're already corrupted by the outliers. Use the IQR or MAD. |
| 10 | Dropping missing rows without thinking | Ask whether it's MCAR, MAR or MNAR |
| 11 | Treating a convenience sample as representative | The most common fatal flaw in projects |
| 12 | Claiming causation from observational data | Say "associated with" and propose an experiment |
| 13 | Data leakage | Features must be known *before* the outcome |
| 14 | Running 100 tests and reporting the best | Correct for multiple comparisons |
| 15 | Ignoring residual plots | Check for curves and funnels |
| 16 | A relative number without the baseline | "50% lower" from 2% to 1% is 1 point (NNT 100) |
| 17 | Peeking at A/B tests | Fix the sample size with a power analysis; look once |
| 18 | Averaging star ratings as if gaps were equal | Medians and rank-based methods for ordinal data |
| 19 | Tweaking until the test-set score looks good | The test set is used up the first time you look |
| 20 | Trusting one metric | Pair it with a second view: a CI, a confusion matrix, a plot |

**Three habits that prevent almost all of them:**

1. 📊 **Plot first.** Histogram, box plot, scatter plot, before any number.
2. 🤔 **Ask "what could make this number wrong?"** before you report it.
3. 📝 **State your assumptions** and check each one. A checked assumption is a strength; an unchecked one is a surprise waiting for your boss.

---

## 🙌 You Made It!

Look at what you can do now:

- **Describe** any dataset with a centre *and* a spread, and spot when the mean is lying. (Part 1)
- **Reason** about chance without falling for the base-rate trap. (Part 2)
- **Match** data to the right distribution. (Part 3)
- **Estimate** from samples, with honest error bars. (Part 4)
- **Test** claims without being fooled by luck, peeking or p-hacking. (Part 5)
- **Model** relationships, and know when a line is lying to you. (Part 6)
- **Survive** skew, outliers, time order and messy data. (Part 7)
- **Turn** all of it into a business decision. (Part 8)

Three ideas run through everything:

1. 🌫️ **There is always uncertainty.** Your job is to measure it and say it out loud, not to hide it behind one confident number.
2. 🧱 **Assumptions matter more than formulas.** Check them.
3. 🧭 **A number without context is meaningless.** Give the effect size, the interval, the baseline, and who was in your sample.

Statistics is less about memorising formulas and more about one habit: asking, of every number, ***"how sure can I be, and why?"***

So… was it really that scary? 😉

---

*End of guide. Now go plot something.* 📈
