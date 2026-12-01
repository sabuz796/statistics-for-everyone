# 📊 Basic Statistics for Data Science

> A plain guide to statistics for data science. Each idea gets what it needs: a plain sentence, a picture from daily life, the formula, and Python where it helps.

![Python](https://img.shields.io/badge/python-3.11%2B-3776AB?logo=python&logoColor=white)
![NumPy](https://img.shields.io/badge/numpy-013243?logo=numpy&logoColor=white)
![SciPy](https://img.shields.io/badge/scipy-8CAAE6?logo=scipy&logoColor=white)
![pandas](https://img.shields.io/badge/pandas-150458?logo=pandas&logoColor=white)
![statsmodels](https://img.shields.io/badge/statsmodels-3C3C3C?logo=python&logoColor=white)
![scikit--learn](https://img.shields.io/badge/scikit--learn-F7931E?logo=scikit-learn&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-green)

**8 parts + 5 appendices**  ·  **51 Python examples**  ·  **Beginner → Confident**

---

## 📑 Table of Contents

- [🚀 Getting Started](#-getting-started)
- [🎯 PART 0: Orientation (What Statistics Is, and Why)](#-part-0-orientation-what-statistics-is-and-why)
  - [0.1 Statistics = Decision-Making Under Uncertainty](#01-statistics--decision-making-under-uncertainty)
  - [0.2 Why a Data Science Student Cannot Escape It](#02-why-a-data-science-student-cannot-escape-it)
  - [0.3 The Two Branches](#03-the-two-branches)
  - [0.4 Key Vocabulary (Learn These Words First)](#04-key-vocabulary-learn-these-words-first)
  - [0.5 Types of Variables](#05-types-of-variables)
  - [0.6 Measurement Scales (4 levels)](#06-measurement-scales-4-levels)
- [📊 PART 1: Descriptive Statistics](#-part-1-descriptive-statistics)
  - [1.1 What is a typical value?](#11-what-is-a-typical-value)
    - [Mean](#mean)
    - [Median](#median)
    - [Mode](#mode)
    - [Which one to use](#which-one-to-use)
  - [1.2 How spread out is it?](#12-how-spread-out-is-it)
    - [Range](#range)
    - [Variance](#variance)
    - [Standard deviation](#standard-deviation)
    - [Percentiles and quartiles](#percentiles-and-quartiles)
    - [Skew: which way is the tail?](#skew-which-way-is-the-tail)
  - [1.3 Box plot in 30 seconds](#13-box-plot-in-30-seconds)
  - [1.4 Z-score: how unusual is this point?](#14-z-score-how-unusual-is-this-point)
  - [1.5 Do two things move together?](#15-do-two-things-move-together)
  - [1.6 Part 1 Cheat Sheet](#16-part-1-cheat-sheet)
  - [1.7 Try it](#17-try-it)
- [🎲 PART 2: Probability](#-part-2-probability)
  - [2.1 The Three Axioms (the rules everything must obey)](#21-the-three-axioms-the-rules-everything-must-obey)
    - [Axiom 1: every probability is between 0 and 1](#axiom-1-every-probability-is-between-0-and-1)
    - [Axiom 2: the certain event](#axiom-2-the-certain-event)
    - [Axiom 3: add mutually exclusive events](#axiom-3-add-mutually-exclusive-events)
    - [The subtraction rule (complement)](#the-subtraction-rule-complement)
    - [General addition rule (overlapping events)](#general-addition-rule-overlapping-events)
  - [2.2 Sample Space, Events, and Diagrams](#22-sample-space-events-and-diagrams)
  - [2.3 Counting: Permutations and Combinations](#23-counting-permutations-and-combinations)
    - [Permutations (order MATTERS)](#permutations-order-matters)
    - [Combinations (order does NOT matter)](#combinations-order-does-not-matter)
    - [Real data science uses](#real-data-science-uses)
  - [2.4 Conditional Probability](#24-conditional-probability)
    - [Law of Total Probability](#law-of-total-probability)
  - [2.5 Bayes' Theorem: Thinking Backwards](#25-bayes-theorem-thinking-backwards)
    - [The Medical Test Problem (understand this and you understand Bayes)](#the-medical-test-problem-understand-this-and-you-understand-bayes)
    - [Bayes in machine learning](#bayes-in-machine-learning)
  - [2.6 Independence](#26-independence)
  - [2.7 Expected Value: the long-run average](#27-expected-value-the-long-run-average)
  - [2.8 Common Probability Mistakes](#28-common-probability-mistakes)
  - [2.9 Try it](#29-try-it)
- [📉 PART 3: Probability Distributions](#-part-3-probability-distributions)
  - [3.1 What Is a Distribution?](#31-what-is-a-distribution)
    - [Notation](#notation)
    - [The five scipy functions you will use](#the-five-scipy-functions-you-will-use)
  - [3.2 Discrete Distributions](#32-discrete-distributions)
    - [Bernoulli: one trial, success or failure](#bernoulli-one-trial-success-or-failure)
    - [Binomial: n independent Bernoulli trials, count the successes](#binomial-n-independent-bernoulli-trials-count-the-successes)
    - [Poisson: counting rare events in a fixed interval](#poisson-counting-rare-events-in-a-fixed-interval)
    - [Geometric: trials until the first success](#geometric-trials-until-the-first-success)
    - [Hypergeometric: sampling without replacement](#hypergeometric-sampling-without-replacement)
    - [Discrete Cheat Sheet](#discrete-cheat-sheet)
  - [3.3 Continuous Distributions](#33-continuous-distributions)
    - [Uniform: everything equally likely (the beginner's friend)](#uniform-everything-equally-likely-the-beginners-friend)
    - [Normal (Gaussian): the king of distributions](#normal-gaussian-the-king-of-distributions)
    - [Is my data normal? Look, do not test](#is-my-data-normal-look-do-not-test)
    - [Standard Normal and Z-scores](#standard-normal-and-z-scores)
    - [Log-normal: when the log is normal](#log-normal-when-the-log-is-normal)
    - [Exponential: "waiting time" distribution](#exponential-waiting-time-distribution)
    - [Beta: the distribution of a probability (used in A/B tests and optimisation)](#beta-the-distribution-of-a-probability-used-in-ab-tests-and-optimisation)
    - [Poisson vs Exponential: do not confuse them](#poisson-vs-exponential-do-not-confuse-them)
  - [3.4 Continuous Cheat Sheet](#34-continuous-cheat-sheet)
  - [3.5 Choosing a Distribution (a decision flow)](#35-choosing-a-distribution-a-decision-flow)
  - [3.6 Try it](#36-try-it)
- [🔍 PART 4: Sampling and Estimation](#-part-4-sampling-and-estimation)
  - [4.1 Population vs Sample: The Core Idea](#41-population-vs-sample-the-core-idea)
  - [4.2 Sampling Methods](#42-sampling-methods)
    - [1. Simple Random Sampling (SRS)](#1-simple-random-sampling-srs)
    - [2. Systematic Sampling](#2-systematic-sampling)
    - [3. Stratified Sampling](#3-stratified-sampling)
    - [4. Cluster Sampling](#4-cluster-sampling)
    - [5. Convenience and Voluntary Response: the biased ones](#5-convenience-and-voluntary-response-the-biased-ones)
    - [Sampling in pandas](#sampling-in-pandas)
  - [4.3 Bias: The Silent Killer](#43-bias-the-silent-killer)
    - [Types of bias you must know](#types-of-bias-you-must-know)
    - [Missing data matters too](#missing-data-matters-too)
  - [4.4 The Central Limit Theorem (CLT)](#44-the-central-limit-theorem-clt)
    - [SD vs SE: the mix-up to avoid](#sd-vs-se-the-mix-up-to-avoid)
  - [4.5 Point Estimate vs Interval Estimate](#45-point-estimate-vs-interval-estimate)
    - [Finding point estimates: maximum likelihood in five minutes](#finding-point-estimates-maximum-likelihood-in-five-minutes)
  - [4.6 Confidence Intervals](#46-confidence-intervals)
    - [See the 95% for yourself](#see-the-95-for-yourself)
    - [Confidence intervals for other quantities](#confidence-intervals-for-other-quantities)
  - [4.7 Try it](#47-try-it)
- [🧪 PART 5: Hypothesis Testing](#-part-5-hypothesis-testing)
  - [5.1 The Core Logic](#51-the-core-logic)
  - [5.2 The Hypotheses](#52-the-hypotheses)
    - [Significance level and the two errors](#significance-level-and-the-two-errors)
    - [Power analysis: how many users do I need?](#power-analysis-how-many-users-do-i-need)
  - [5.3 The p-value: Explained Properly](#53-the-p-value-explained-properly)
    - [A concrete example](#a-concrete-example)
    - [When nothing is going on: the A/A test](#when-nothing-is-going-on-the-aa-test)
    - [The four biggest p-value misconceptions](#the-four-biggest-p-value-misconceptions)
  - [5.4 The 5-Step Procedure (any hypothesis test)](#54-the-5-step-procedure-any-hypothesis-test)
  - [5.5 t-Tests](#55-t-tests)
    - [The general form of a t-statistic](#the-general-form-of-a-t-statistic)
    - [5.5.1 One-sample t-test](#551-one-sample-t-test)
    - [5.5.2 Two-sample (independent) t-test](#552-two-sample-independent-t-test)
  - [5.6 Chi-Square Test of Independence](#56-chi-square-test-of-independence)
    - [Goodness of fit: did the split come out as planned?](#goodness-of-fit-did-the-split-come-out-as-planned)
  - [5.7 ANOVA (Comparing More Than Two Groups)](#57-anova-comparing-more-than-two-groups)
  - [5.8 Testing a Correlation](#58-testing-a-correlation)
  - [5.9 Multiple Testing and p-hacking](#59-multiple-testing-and-p-hacking)
    - [Peeking, simulated](#peeking-simulated)
  - [5.10 Part 5 Cheat Sheet](#510-part-5-cheat-sheet)
  - [5.11 Try it](#511-try-it)
- [🧮 PART 6: Regression Analysis](#-part-6-regression-analysis)
  - [6.1 The Idea](#61-the-idea)
  - [6.2 Least Squares: Why "Best Fit" Means What It Does](#62-least-squares-why-best-fit-means-what-it-does)
  - [6.3 Understanding R-Squared](#63-understanding-r-squared)
  - [6.4 Residuals: did the model miss a pattern?](#64-residuals-did-the-model-miss-a-pattern)
  - [6.5 The Four Regression Assumptions](#65-the-four-regression-assumptions)
  - [6.6 Correlation Is Not Causation (and Why Not)](#66-correlation-is-not-causation-and-why-not)
    - [Simpson's paradox: the winner flips when you split](#simpsons-paradox-the-winner-flips-when-you-split)
  - [6.7 Multiple Linear Regression](#67-multiple-linear-regression)
  - [6.8 Overfitting and Underfitting](#68-overfitting-and-underfitting)
  - [6.9 Logistic Regression: When the Answer Is Yes or No](#69-logistic-regression-when-the-answer-is-yes-or-no)
  - [6.10 Try it](#610-try-it)
- [🛠️ PART 7: Non-Parametric Methods and Practical Data Science Topics](#-part-7-non-parametric-methods-and-practical-data-science-topics)
  - [7.1 When the Normal Assumption Fails](#71-when-the-normal-assumption-fails)
  - [7.2 Non-Parametric (Rank-Based) Tests](#72-non-parametric-rank-based-tests)
    - [The main tests](#the-main-tests)
    - [The permutation test: what would chance do?](#the-permutation-test-what-would-chance-do)
  - [7.3 Robust Statistics: Describing Data That Misbehaves](#73-robust-statistics-describing-data-that-misbehaves)
    - [The breakdown point: the key idea](#the-breakdown-point-the-key-idea)
    - [The robust toolkit](#the-robust-toolkit)
  - [7.4 Categorical Data: Proportions, Odds and Ratios](#74-categorical-data-proportions-odds-and-ratios)
    - [Proportion](#proportion)
    - [The three risk measures](#the-three-risk-measures)
    - [What a chi-square test cannot tell you](#what-a-chi-square-test-cannot-tell-you)
  - [7.5 Time Series: A Brief, Honest Introduction](#75-time-series-a-brief-honest-introduction)
    - [The three ingredients of any time series](#the-three-ingredients-of-any-time-series)
    - [Why time series break ordinary statistics](#why-time-series-break-ordinary-statistics)
    - [Stationarity, in plain words](#stationarity-in-plain-words)
    - [Autocorrelation (ACF): "does today predict tomorrow?"](#autocorrelation-acf-does-today-predict-tomorrow)
  - [7.6 The Bootstrap: The Universal Escape Hatch](#76-the-bootstrap-the-universal-escape-hatch)
  - [7.7 A Complete Worked Example: Customer Churn](#77-a-complete-worked-example-customer-churn)
    - [The business question](#the-business-question)
    - [Step 1: Load and inspect](#step-1-load-and-inspect)
    - [Step 2: Descriptive statistics FIRST (Part 1)](#step-2-descriptive-statistics-first-part-1)
    - [Step 3: Is the difference real? (Part 5)](#step-3-is-the-difference-real-part-5)
    - [Step 4: Logistic regression (6.9, on the churn data)](#step-4-logistic-regression-69-on-the-churn-data)
    - [Step 5: Decision, with uncertainty attached](#step-5-decision-with-uncertainty-attached)
    - [How to defend this analysis in an interview](#how-to-defend-this-analysis-in-an-interview)
  - [7.8 Try it](#78-try-it)
- [📎 Appendices](#-appendices)
  - [🧾 APPENDIX A: Formula Sheet](#-appendix-a-formula-sheet)
    - [A.1 Descriptive](#a1-descriptive)
    - [A.2 Correlation and Regression](#a2-correlation-and-regression)
    - [A.3 Probability](#a3-probability)
    - [A.4 Distributions](#a4-distributions)
    - [A.5 Sampling and Estimation](#a5-sampling-and-estimation)
    - [A.6 Hypothesis Testing](#a6-hypothesis-testing)
    - [A.7 Robust Statistics](#a7-robust-statistics)
    - [A.8 Effect Sizes](#a8-effect-sizes)
  - [📋 APPENDIX B: Distribution and Test Cheat Tables](#-appendix-b-distribution-and-test-cheat-tables)
    - [B.1 Discrete distributions at a glance](#b1-discrete-distributions-at-a-glance)
    - [B.2 Continuous distributions at a glance](#b2-continuous-distributions-at-a-glance)
    - [B.3 Which test? (the decision tree)](#b3-which-test-the-decision-tree)
    - [B.4 Choosing a significance level](#b4-choosing-a-significance-level)
    - [B.5 Effect size reference](#b5-effect-size-reference)
  - [✍️ APPENDIX C: Practice Questions with Worked Answers](#-appendix-c-practice-questions-with-worked-answers)
    - [C.1 Descriptive Statistics](#c1-descriptive-statistics)
    - [C.2 Probability](#c2-probability)
    - [C.3 Distributions](#c3-distributions)
    - [C.4 Estimation and Testing](#c4-estimation-and-testing)
    - [C.5 Correlation and Regression](#c5-correlation-and-regression)
    - [C.6 Exam-style Short Answers (write these out in full)](#c6-exam-style-short-answers-write-these-out-in-full)
  - [📖 APPENDIX D: Glossary](#-appendix-d-glossary)
  - [🚨 APPENDIX E: Top 20 Statistical Mistakes in Data Science](#-appendix-e-top-20-statistical-mistakes-in-data-science)
- [🙌 Closing Note](#-closing-note)

## 🚀 Getting Started

This book is written for a student who can code but feels uneasy about
statistics. Every idea is presented the same way:

1. What it says, in one or two lines
2. A picture from daily life
3. Where you meet it in real work
4. The formula
5. Short Python

> **Tip:** Read [Part 1](#-part-1-descriptive-statistics) and
> [Part 2](#-part-2-probability) first. Everything else builds on them.

---

## 🎯 PART 0: Orientation (What Statistics Is, and Why)

### 0.1 Statistics = Decision-Making Under Uncertainty

Imagine a medicine that "works" for 8 out of 10 patients. Sounds great, right?
But what if 8 out of 10 people who took a harmless sugar pill also got better?
Is the medicine doing anything, or did the patients get better on their own?

That question is statistics.

> Statistics means collecting and reading data so we can decide even when we are not fully sure.

Real data is always messy and noisy. Statistics gives us a principled way to say
*"I am 95% confident"* instead of *"I think so"*.

### 0.2 Why a Data Science Student Cannot Escape It

The data science workflow already contains statistics at every stage:

```mermaid
flowchart LR
    A["COLLECT<br/>data"] --> B["DESCRIBE<br/>EDA"]
    B --> C["PREDICT / MODEL"]
    C --> D["DECIDE & MEASURE"]
    B -.->|"Descriptive statistics<br/>mean, SD, correlation"| X["Part 1"]
    C -.->|"Statistical inference<br/>p-values, CIs"| Y["Parts 4 & 5"]
    D -.->|"Hypothesis testing<br/>A/B tests"| Z["Part 5"]
    style A fill:#dbeafe,stroke:#0969da
    style B fill:#dbeafe,stroke:#0969da
    style C fill:#dbeafe,stroke:#0969da
    style D fill:#dbeafe,stroke:#0969da
```

- **Describing your data** -> descriptive statistics (Part 1)
- **Quantifying the chance of chance** -> probability (Part 2, 3)
- **Generalising from a sample** -> inference (Part 4, 5)
- **Relating variables and predicting** -> regression (Part 6)

Every time someone says *"our model is 94% accurate, so it is great"*, a
statistician asks: accurate **on what**? How big was the test set? Is that better
than guessing? Statistics is the reality check on machine learning.

### 0.3 The Two Branches

| Branch | Question it answers | Tools |
|---|---|---|
| **Descriptive** | What does my data look like? | mean, median, SD, charts, correlation |
| **Inferential** | What can I conclude about the *world* from this data? | t-test, confidence interval, p-value |

Think of it this way: descriptive is the nurse noting your temperature. Inferential is the doctor judging whether you are sick or it is just a one day blip.

### 0.4 Key Vocabulary (Learn These Words First)

| Term | Meaning | Everyday example |
|---|---|---|
| **Population** | The *entire* group you care about | All 1.4 billion people in India |
| **Sample** | The small piece you actually measured | 1,000 people you surveyed |
| **Variable** | A characteristic you measure | Height, age, salary |
| **Data point (observation)** | One row / one measurement | "Rahul is 172 cm" |
| **Parameter** | A *number about the population* (mu, sigma, p) | India's true average height |
| **Statistic** | A *number computed from a sample* (x-bar, s, p-hat) | Average height of your 1,000 people |
| **Unit of analysis** | What one row represents | One student, one transaction, one day |

> **Classic trap:** Greek letters (mu, sigma, p) = population.
> Latin letters (x-bar, s, p-hat) = sample.
> You estimate parameters with statistics. People often say
> "mean" for both.

### 0.5 Types of Variables

```mermaid
flowchart TD
    D["DATA"] --> C1["CATEGORICAL<br/>(Qualitative)"]
    D --> N1["NUMERICAL<br/>(Quantitative)"]
    C1 --> C1a["Nominal — no order<br/>gender, blood group, city"]
    C1 --> C1b["Ordinal — has order<br/>satisfaction 1-5, class rank"]
    N1 --> N1a["Discrete — countable<br/>clicks = 7"]
    N1 --> N1b["Continuous — measurable<br/>height, weight, salary"]
    style D fill:#f6e8ff,stroke:#8250df,stroke-width:2px
    style C1 fill:#dbeafe,stroke:#0969da
    style C1a fill:#ffffff,stroke:#57606a
    style C1b fill:#ffffff,stroke:#57606a
    style N1 fill:#dbeafe,stroke:#0969da
    style N1a fill:#ffffff,stroke:#57606a
    style N1b fill:#ffffff,stroke:#57606a
```

The statistical method you use depends on the variable type. Averaging *heights*
gives a mean that means something. Averaging *blood groups* does not, because the
mean of A, B, AB and O is nonsense.

### 0.6 Measurement Scales (4 levels)

| Scale | Examples | Can you add? | Can you average? |
|---|---|---|---|
| **Nominal** | gender, city, eye colour | No | No |
| **Ordinal** | satisfaction rating, class rank | No, gaps are not equal | No; use the median |
| **Interval** | temperature in C, calendar year | Yes | Yes |
| **Ratio** | height, weight, income, time | Yes | Yes, meaningful zero |

Only *interval* and *ratio* data support means and standard deviations in the
strict sense. An average satisfaction score of 4.1 is common, but treat it as a
rough summary and prefer the median for ordinal data. An average of "which car
brand" is nonsense.

---
## 📊 PART 1: Descriptive Statistics

*Descriptive statistics answers: what shape is my data?*

By the end of this part you can sum up any number column with a centre and a spread, spot odd values two ways, read a box plot, and say whether two columns move together.

### 1.1 What is a typical value?

A teacher collects 5 marks. A company looks at 5 salaries. Both ask the same thing: what is normal here?

Three answers work in different cases: mean, median and mode.

#### Mean

Add everything, divide by how many there are.

```text
marks: 70, 80, 75, 90, 85
sum = 400
mean = 400 / 5 = 80
```

Think of it as the balance point. If the marks sat on a seesaw, 80 is where it balances.

The mean uses every value, so maths built on top of it works well. Regression, t-tests and the average error in machine learning all start from the mean.

The problem is one odd value can pull it far away.

Say 5 people earn (in thousands):

```text
30, 35, 40, 45, 2000
```

Four people earn around 30 to 45 thousand. One person earns 2000 thousand. The mean is 430 thousand. Nobody earns near that.

![Dot plot of five salaries 30, 35, 40, 45, 2000 on a broken axis, showing the mean at 430 far from the cluster and the median at 40 inside it](statistics-figures/outlier-mean-vs-median.svg)

> **In words:** one extreme value drags the mean to 430, while the median stays at 40 with the group.

In code:

```python
marks = [70, 80, 75, 90, 85]
print(sum(marks) / len(marks))  # 80.0
```

In symbols, for a sample:

```text
x-bar = (1/n) * SUM xi, i = 1 to n
```

Use the mean when the data is roughly symmetric and has no wild outliers.

#### Median

Sort the data, pick the middle.

```text
marks sorted: 70, 75, 80, 85, 90
median = 80
```

If there are 4 values, take the middle two and average them:

```text
data: 10, 12, 15, 20 -> median = (12 + 15) / 2 = 13.5
```

The median only cares about order, so a huge outlier cannot move it much. That is why salary reports, house prices, delivery times and app response times use the median. It is also called the 50th percentile: half the data sits below it.

```python
import statistics
print(statistics.median([30, 35, 40, 45, 2000]))  # 40
```

#### Mode

The value that shows up most.

```text
sizes: S, M, M, L, M, S, M
mode = M
```

It is the only one of the three that works for categories. Example:

| Blood group | A | B | O |
|---|---|---|---|
| Count | 5 | 2 | 1 |

Mode is A.

Sometimes there are two peaks. That usually means two groups got mixed. Put men and women in one height column and you get two peaks. Split them before you analyse further.

#### Which one to use

|  | Mean | Median | Mode |
|---|---|---|---|
| Works on numbers | yes | yes | yes, and on categories |
| Uses every value | yes | no | no |
| Moves a lot with outliers | yes | no | no |
| Good for skewed data | no | yes | yes |
| Always exists | yes | yes | sometimes there is no clear winner |
| Stays inside min to max | yes | yes | yes |

Exam rule that helps (it usually holds, though not always): if the shape is symmetric, all three sit together. If the tail stretches right, as with income, mean comes first, then median, then mode. If the tail stretches left, the order flips.

---

### 1.2 How spread out is it?

Mean alone can mislead. These two groups share the same mean:

```text
Group A: 10  10  10  10  10   mean = 10
Group B:  2  10  10  10  18   mean = 10
```

A is identical every time. B jumps around. Always report a centre with a spread.

#### Range

Max minus min.

```text
range = max - min
```

A has range 0. B has range 16. It is a fast check, but it uses only two values, so one odd point can change it fully. Do not rely on it alone.

#### Variance

How far do values sit from the mean, on average?

Steps with data 2, 4, 4, 4, 5, 5, 7, 9. Mean is 5.

```text
take each value minus mean: -3 -1 -1 -1 0 0 2 4
square each: 9 1 1 1 0 0 4 16, sum = 32
divide: 32 / 7 = 4.571
```

We square because minus and plus would cancel to zero otherwise. Squaring also gives large gaps extra weight, which matches how we feel about them.

If you have the full population, divide by n. If you have a sample and want to guess the population, divide by n-1. That small fix is called Bessel's correction. With n = 5 it makes the variance 25% bigger. With n = 100, only 1%.

```text
population: sigma^2 = (1/n) * SUM (xi - mu)^2
sample: s^2 = (1/(n-1)) * SUM (xi - x-bar)^2
```

Watch out in code. NumPy and pandas pick different defaults:

```python
import numpy as np, pandas as pd

data = [2, 4, 4, 4, 5, 5, 7, 9]
print(np.var(data))                    # 4.0    NumPy divides by n (ddof=0)
print(round(np.var(data, ddof=1), 3))  # 4.571  the sample variance
print(round(pd.Series(data).var(), 3)) # 4.571  pandas divides by n-1 (ddof=1)
print(round(np.std(data, ddof=1), 2))  # 2.14
```

Your data is almost always a sample, so pass `ddof=1` to NumPy.

#### Standard deviation

Square root of variance. It brings the unit back to normal.

```text
s = sqrt(4.571) = 2.14
```

Read it as: a typical value sits about 2.14 away from the mean. Variance would say 4.57 squared units, which is hard to picture.

![Two dartboards: shots tightly clustered at the centre (low standard deviation) versus shots scattered widely (high standard deviation)](statistics-figures/sd-dartboards.svg)

In words: same aim, different spread. Standard deviation measures consistency.

One rule that always holds, whatever the shape (Chebyshev's rule): at least 75% of values sit within 2 standard deviations of the mean, at least 89% within 3. This is the worst case promise. For bell shaped data the real share is higher.

To compare spread across different scales, divide by the mean. That is the coefficient of variation, CV = SD / mean.

```text
delivery time: mean 30 min,    SD 6 min      -> CV = 0.2
salary:        mean 50,000,    SD 15,000     -> CV = 0.3
```

Relative to its size, salary varies more. Use CV only when the mean is positive and zero means "none", like time or money. It means nothing for temperature in C.

#### Percentiles and quartiles

Sort the data, then cut by position.

```text
Q1 = 25th percentile, a quarter sits below it
Q2 = median
Q3 = 75th percentile
IQR = Q3 - Q1, the middle half lives here
```

Example: marks 50, 60, 65, 70, 75, 80, 90. Q1 = 62.5, median = 70, Q3 = 77.5, IQR = 15.

Heads up: there are several ways to cut quartiles, and on small data they disagree a little. The numbers in this book match NumPy's default (`np.percentile`). A calculator or textbook may give Q3 = 6 for the box plot data in 1.3, where NumPy gives 5.5. Both are fine. Just say which tool you used.

The IQR ignores the ends, so outliers cannot move it. That helps with income, house rent, server latency.

Box plot rule for flagging:

```text
lower fence = Q1 - 1.5 * IQR
upper fence = Q3 + 1.5 * IQR
outside the fences = look closer
```

Saying "90th percentile of delivery is 42 minutes" means 90% arrived within 42, 10% took longer. Teams write service promises in this language.

#### Skew: which way is the tail?

![Three distribution shapes: right-skewed, symmetric and left-skewed, with their mean, median and mode ordering](statistics-figures/skewness-three-panels.svg)

In words: a long right tail pulls the mean toward itself and leaves the median behind.

Right skew means a few very large values. Income, house prices, spend per customer, page load time. Use median and IQR here, or take log of the values.

Left skew means a few very small values. Exam scores when most score near 95 is a common one.

```text
right skew: usually mean > median > mode
left skew: usually mean < median < mode
```

Code:

```python
import pandas as pd
s = pd.Series([2, 4, 4, 4, 5, 5, 7, 9, 200])
print(s.skew())  # large positive means right tail
```

---

### 1.3 Box plot in 30 seconds

Take data 2, 4, 4, 4, 5, 5, 7, 9. Five numbers sum it up: min 2, Q1 4, median 4.5, Q3 5.5, max 9.

The IQR is 1.5, so the fences sit at 4 - 2.25 = 1.75 and 5.5 + 2.25 = 7.75. The upper whisker stops at 7, the last value inside the fence, and 9 is drawn as a separate dot.

![Box plot labelled min, Q1, median and Q3, with the upper whisker stopping at 7 and the value 9 drawn as an outlier dot](statistics-figures/boxplot-anatomy.svg)

In words: the box runs Q1 to Q3, the line inside is the median, and each whisker reaches the furthest value still inside the 1.5 × IQR fence.

How to read it: wide box means spread out. Line inside is the middle. Dots past the whiskers deserve a look. Long top whisker often means right tail. Long bottom means left tail.

![Two box plots, Group A and Group B, sharing a median of about 6 but with very different spreads](statistics-figures/boxplots-two-groups.svg)

In words: same median can hide a tight group and a scattered one.

Habit that pays off: plot your target split by main category before any model. Ten seconds of looking beats ten numbers.

```python
import numpy as np, pandas as pd
import matplotlib.pyplot as plt

rng = np.random.default_rng(0)
df = pd.DataFrame({
    "city": ["Delhi"] * 50 + ["Pune"] * 50,
    "delivery_min": np.concatenate([rng.normal(35, 5, 50), rng.normal(30, 12, 50)]),
})
print(df.groupby("city")["delivery_min"].describe().round(1))

df.boxplot(column="delivery_min", by="city")
plt.show()
```

Pune is faster on average (mean about 30 vs 36 minutes) but far less predictable (SD about 12 vs 5). The box plot shows that in one glance. The two means alone would hide it.

---

### 1.4 Z-score: how unusual is this point?

```text
z = (value - mean) / standard deviation
```

190 cm is tall for adults, normal for basketball players. Unusual depends on context. Z-score fixes the context.

Example: data 2, 4, 4, 4, 5, 5, 7, 9. Mean 5, SD 2.14. Value 9 gives z = (9 - 5) / 2.14 = 1.87.

![Normal curve with the area below z = +1.87 shaded, showing how a raw value becomes a standard position](statistics-figures/z-score-shading.svg)

In words: 9 sits 1.87 standard deviations above the mean. On a bell curve about 97% of values fall below that, so it is high but not extreme.

Three uses:

1. Flag outliers. Past 3 in either direction is worth a look, if the data is roughly bell shaped. For skewed data use the IQR fences from 1.2 instead.
2. Compare across units. Z-scores let you say whether a maths score or a height is more unusual.
3. Scale features for models. This is what StandardScaler does. Needed for k-NN, k-means, PCA, regularised regression, neural nets. Trees do not need it.

```python
import pandas as pd
from sklearn.preprocessing import StandardScaler

df = pd.DataFrame({"marks": [70, 80, 75, 90, 85]})
print(df.describe())

x = df["marks"]
z = (x - x.mean()) / x.std(ddof=1)
print(z.round(2).tolist())

print(StandardScaler().fit_transform(x.values.reshape(-1, 1)).ravel().round(2))
```

---

### 1.5 Do two things move together?

Correlation checks for a straight line link between two numbers. If one goes up, does the other tend to go up or down?

![Four scatter plots: strong positive, strong negative, moderate positive, and a curved relationship whose correlation is near zero](statistics-figures/correlation-panels.svg)

In words: the last panel curves like a U, so r sits near zero even though the link is strong. Always plot.

Under the hood, r starts from covariance. For each row, multiply how far x sits from its mean by how far y sits from its mean, then average. Positive means they rise together. But covariance carries units (hours x marks), so its size is hard to read. Divide by both SDs and you get r, which has no units.

```text
cov(x, y) = (1/(n-1)) * SUM (xi - x-bar)(yi - y-bar)
r         = cov(x, y) / (s_x * s_y)
```

Pearson r runs -1 to 1. Plus 1 is a clean upward line. Minus 1 is a clean downward line. Zero means no straight line link.

```text
study hours vs marks: positive
study hours vs TV hours: negative
```

What r means in practice: square it. r = 0.6 gives r squared = 0.36, so about 36% of the swing in y follows a line with x. Do not read r itself as a percent.

Rough guide:

| r | r squared | read |
|---|---|---|
| 0 to 0.3 | 0 to 9% | weak |
| 0.3 to 0.5 | 9 to 25% | moderate |
| 0.5 to 0.7 | 25 to 49% | strong |
| above 0.7 | above 49% | very strong; if x is a feature and y your target, check for leakage |

The same guide works for negative r: -0.6 is as strong as 0.6, just pointing down.

When Pearson struggles (ranks, skew, outliers, curved but steady climb), use Spearman. It works on order, so one wild point moves it far less.

Link is not cause. More ice cream sales and more drownings move together because summer drives both. Full story is in 6.6.

```python
import numpy as np, pandas as pd
from scipy import stats

df = pd.DataFrame({
    "hours": [1, 2, 3, 4, 5, 6, 7, 8],
    "marks": [50, 55, 58, 65, 70, 74, 82, 88]
})
print(df["hours"].corr(df["marks"]))

r, pval = stats.pearsonr(df["hours"], df["marks"])
print(f"r = {r:.3f}, p = {pval:.4f}")

rng = np.random.default_rng(0)
x = np.linspace(-3, 3, 200)
y = x**2 + rng.normal(0, 1, 200)
print(np.corrcoef(x, y)[0, 1])  # near 0, yet y follows x squared

# one wild row: Pearson drops hard, Spearman holds up better
df.loc[len(df)] = [9, 10]        # studied 9 hours, scored 10
print(round(df["hours"].corr(df["marks"]), 2))                     # -0.01, was 0.996
print(round(df["hours"].corr(df["marks"], method="spearman"), 2))  # 0.4, still positive
```

---

### 1.6 Part 1 Cheat Sheet

| Measure | Sensitive to outliers | Robust to outliers | Works on categorical |
| :--- | :---: | :---: | :---: |
| mean / x-bar | YES | no | no |
| median | no | YES | no |
| mode | no | YES | YES |
| range | YES | no | no |
| variance / SD | YES | no | no |
| IQR | no | YES | no |
| z-score | YES | no | no |
| correlation r | YES | no | no |

Report a pair: centre with spread.

> "Mean 50, SD 3" is complete. "Mean 50" alone is half a sentence.

---

### 1.7 Try it

Work these out on paper first, then check below.

**Q1.** Five delivery times in minutes: 22, 25, 24, 23, 95. Which centre do you report, and why?

**Q2.** Class A has mean 70, SD 5. Class B has mean 70, SD 15. Riya scores 85 in both. In which class is her score more unusual?

**Q3.** Data: 3, 5, 6, 7, 30. Q1 = 5, Q3 = 7. Is 30 an outlier by the box plot rule?

**Q4.** Minutes in an app and monthly spend have r = 0.6. What share of the swing in spend lines up with app time? Does more app time cause more spend?

**Q5.** A column has mean 40 and median 25. Which way is the skew?

**Answers**

1. The median, 24. The mean is 37.8, pulled up by one late order. Nobody waited anywhere near 37.8 minutes.
2. Class A. Her z-score there is (85 - 70) / 5 = 3, against (85 - 70) / 15 = 1 in class B.
3. Yes. IQR = 7 - 5 = 2, so the upper fence is 7 + 1.5 x 2 = 10. 30 is far past it, so look closer.
4. r squared = 0.36, so about 36%. No, that is only a link. Users who already like the brand may both open the app more and buy more.
5. Right skew. A tail of large values pulls the mean above the median.

---
## 🎲 PART 2: Probability

*Probability is how we write down uncertainty.*

By the end of this part you can combine chances with a few rules, count outcomes, turn "given that" questions into code, use Bayes to avoid the base-rate trap, and work out an expected value for a business decision.

### 2.1 The Three Axioms (the rules everything must obey)

First, what does a probability mean? One common reading is a long-run share:

```text
             number of times the outcome occurred
P(A)  =  ------------------------------------------
                 total number of trials
```

> *"Heads has probability 0.5"* does not say what this toss will be.
> It says: toss a fair coin a million times and about half land heads.
> It describes the long run, not the next toss.

You can watch the long run settle with a few lines of code:

```python
import numpy as np
rng = np.random.default_rng(1)

for n in [10, 100, 1000, 100_000]:
    heads = rng.random(n) < 0.5          # True = heads
    print(n, heads.mean())               # 0.5, 0.46, 0.508, 0.50041
```

Ten tosses can land anywhere. A hundred thousand sit close to 0.5. Small samples are noisy, and that idea comes back in every later part.

Everything else in probability follows from three rules, called axioms.

#### Axiom 1: every probability is between 0 and 1

```text
0  <=  P(A)  <=  1
```

- P(A) = 0 -> impossible (rolling a 7 on a die)
- P(A) = 1 -> certain (the sun will rise tomorrow, practically speaking)
- P(A) = 0.5 -> coin flip

#### Axiom 2: the certain event

```text
P(S) = 1      where S is the whole sample space
```

#### Axiom 3: add mutually exclusive events

Mutually exclusive means the two things can never happen together. Then just add:

```text
P(A or B) = P(A) + P(B)     only if A and B are mutually exclusive
```

```text
  One die, roll a 5 or a 6:
    5  -> P = 1/6
    6  -> P = 1/6
    (one roll cannot be both, so: total = 1/6 + 1/6 = 2/6 = 1/3)

  Two dice are different: both can show 6, so "at least one 6" is
  1/6 + 1/6 - 1/36 = 11/36, not 1/3.
```

#### The subtraction rule (complement)

The most used trick in stats. The complement of A is everything that is not A.

```text
P(not A) = 1 - P(A)     written as  P(A') or  P(A-bar)
```

Its best use is any "at least one" question. Counting every way to get at least one is painful. Counting the single way to get none is easy.

```text
  Roll a die 4 times. Chance of at least one 6?
    P(no 6 in 4 rolls)   = (5/6)^4 = 0.482
    P(at least one 6)    = 1 - 0.482 = 0.518

  20 servers, each fails on a given day with chance 1%, independently.
    P(no failures)       = 0.99^20 = 0.818
    P(at least one fails)= 1 - 0.818 = 0.18   -> about 18% of days
```

Each server looks safe on its own. Together, a failure somewhere is routine. The same sum explains why running 20 tests at once almost guarantees a false alarm (Part 5.9).

#### General addition rule (overlapping events)

```text
P(A or B) = P(A) + P(B) - P(A and B)
```

You subtract the overlap because it got counted twice.

```text
  Card is a King or a Heart.
  P(King) = 4/52,  P(Heart) = 13/52,  P(King of Hearts) = 1/52
  P(King or Heart) = 4/52 + 13/52 - 1/52 = 16/52
```

---

### 2.2 Sample Space, Events, and Diagrams

- **Sample space S** = the set of *all* possible outcomes
- **Event** = any *subset* of S

```text
Two fair coins tossed.

S = { HH, HT, TH, TT }      -> 2^2 = 4 outcomes

A = "at least one head" = { HH, HT, TH }
P(A) = 3/4

B = "exactly two heads"  = { HH }
P(B) = 1/4
```

In a Venn diagram the overlap is `P(A and B)`. Add the two circles and you count the overlap twice, so subtract it once.

```mermaid
flowchart TD
    subgraph S[" "]
        A(("A"))
        B(("B"))
        A ---|"A ∩ B<br/>the intersection"| B
    end
    style A fill:#dbeafe,stroke:#0969da,stroke-width:2px
    style B fill:#dbeafe,stroke:#0969da,stroke-width:2px
```

---

### 2.3 Counting: Permutations and Combinations

You need this for lottery numbers, committees, passwords, any place where you count ways things can happen.

#### Permutations (order MATTERS)

Gold versus silver matters. Giving gold to Amit and silver to Sumit is a different result from the reverse.

```text
              n!
P(n, r) = ----------
           (n - r)!
```

```text
  Arrange 3 of 5 runners on a podium (1st, 2nd, 3rd):
  P(5,3) = 5 x 4 x 3 = 60
```

#### Combinations (order does NOT matter)

Picking a 3 person team from 5 students. Nobody is first or second in the team, so order does not count.

```text
           n!
C(n, r) = ----------   =  n! / [ r! * (n - r)! ]
          r!(n - r)!
```

```text
  Choose 3 students from 5:
  C(5,3) = 10
  Compare: P(5,3) = 60 = C(5,3) * 3! = 10 * 6  (order of the 3 chosen matters 6 ways)
```

Memory hook: combination means order does not count, permutation means it does.

One more case: if items can repeat, like digits in a PIN, every slot has all n choices, so there are n^r ways. A 4-digit PIN has 10^4 = 10,000.

#### Real data science uses

| Situation | Tool |
|---|---|
| Password / PIN space size (repeats allowed) | n^r |
| How many possible 10-digit PINs | 10^10 = 10 billion |
| Randomly picking 10 customers from 50,000 | C(50000, 10) |
| Number of feature subsets in a model | 2^p (each feature is in or out) |
| Sampling without replacement | hypergeometric (Part 3) |

That 2^p line is why "try every feature combination" dies fast. With 30 features there are over a billion subsets.

Note: C(50000, 10) has about 41 digits. Do not run `factorial()` on it. Use `scipy.special.comb` or work with logs.

```python
from math import factorial, comb, perm
from scipy.special import comb as scomb, gammaln
import numpy as np

print(comb(5, 3))            # 10
print(perm(5, 3))            # 60
print(factorial(5))           # 120

# safe way for huge numbers
print(scomb(50000, 10))      # 2.69e+40, as a float
logC = gammaln(50001) - gammaln(11) - gammaln(49991)
print(logC)                  # 93.09 -- the natural log of the result, easy to handle
print(logC / np.log(10))     # 40.4 -> the number has 41 digits
```

---

### 2.4 Conditional Probability

Conditional probability asks: *given that something already happened, how likely is the other thing?*

```text
             P(A and B)
P(A | B) = --------------
               P(B)
```

Read it as **"A given B"**.

For a coder, this is just a filter. Keep only the rows where B is true, then take the share where A is true. Dividing by P(B) is what "keep only those rows" looks like in a formula.

Example:

```text
A bag has: 3 red, 2 blue marbles. Two are drawn (without replacement).

Q1: P(second is red | first was red)?
Q2: P(second is blue | first was red)?
```

A tree makes it easy:

```mermaid
flowchart TD
    S["Bag: 3 red, 2 blue<br/>draw 2 without replacement"] --> D1{"First draw?"}
    D1 -->|"RED 3/5"| R1["2 red, 2 blue left"]
    D1 -->|"BLUE 2/5"| B1["3 red, 1 blue left"]
    R1 -->|"RED 2/4"| RR["P = 3/5 x 2/4 = 6/20"]
    R1 -->|"BLUE 2/4"| RB["P = 3/5 x 2/4 = 6/20"]
    B1 -->|"RED 3/4"| BR["P = 2/5 x 3/4 = 6/20"]
    B1 -->|"BLUE 1/4"| BB["P = 2/5 x 1/4 = 2/20"]
    RR --> Q["P(second RED given first RED)<br/>= (6/20) / (3/5)<br/>= 1/2"]:::note
    RB --> Q2["P(second BLUE given first RED)<br/>= (6/20) / (3/5)<br/>= 1/2"]:::note
    classDef note font-size:11px,fill:#f6f8fa,stroke:#d0d7de
    style S fill:#f6e8ff,stroke:#8250df,stroke-width:2px
    style R1 fill:#dbeafe,stroke:#0969da
    style B1 fill:#dbeafe,stroke:#0969da
    style RR fill:#dcfce7,stroke:#1a7f37
    style RB fill:#dcfce7,stroke:#1a7f37
    style BR fill:#dcfce7,stroke:#1a7f37
    style BB fill:#dcfce7,stroke:#1a7f37
    style Q fill:#dcfce7,stroke:#1a7f37,stroke-width:2px
    style Q2 fill:#dcfce7,stroke:#1a7f37,stroke-width:2px
```

The conditional probability is the both-red path divided by the first-red path:

```text
P(second red | first red) = P(both red) / P(first red)
                         = (3/5 x 2/4) / (3/5)
                         = (6/20) / (12/20)
                         = 1/2
```

Check by thinking: after one red is out, 2 red and 2 blue stay in the bag. So red next is 2/4 = 1/2. The formula agrees. Run this kind of check every time.

**Q2** by symmetry = 1/2 as well.

The same idea on a real table:

```python
import pandas as pd

df = pd.DataFrame({
    "plan":  ["Basic"] * 6 + ["Premium"] * 4,
    "churn": [1, 1, 1, 0, 0, 0,   1, 0, 0, 0],
})

print(df["churn"].mean())                             # P(churn)          = 0.4
print(df.loc[df["plan"] == "Basic", "churn"].mean())  # P(churn | Basic)  = 0.5
print(df.loc[df["churn"] == 1, "plan"].eq("Basic").mean())  # P(Basic | churn) = 0.75

# every conditional rate at once: each row sums to 1
print(pd.crosstab(df["plan"], df["churn"], normalize="index"))
```

Watch the order. P(churn | Basic) is 0.5, but P(Basic | churn) is 0.75. They answer different questions. Mixing them up is the most common probability mistake in practice:

```text
P(fever | flu)  is high   most people with flu have a fever
P(flu | fever)  is low    most fevers are not flu
```

Bayes' theorem in 2.5 is the tool for turning one into the other.

#### Law of Total Probability

When `B` is actually several cases together, split it up:

```text
P(A) = SUM  P(A | Bi) * P(Bi)
```

Example:  60% of a shop's customers are online, 40% in-store. Online buyers
convert at 20%; in-store at 50%. What is the overall conversion rate?

```text
P(buy) = P(buy|online)*P(online) + P(buy|store)*P(store)
       = 0.20 * 0.60          + 0.50 * 0.40
       = 0.12                  + 0.20
       = 0.32                    -> 32%
```

Shop, app and hospital reports use this split all the time.

---

### 2.5 Bayes' Theorem: Thinking Backwards

Bayes answers: I saw an *effect*. What is the probability of the *cause*?

```text
              P(B | A) * P(A)
P(A | B) = --------------------
                 P(B)
```

In words: prior times likelihood, divided by total chance of seeing this evidence.

#### The Medical Test Problem (understand this and you understand Bayes)

```text
A disease affects 1 in 1000 people.              P(D)      = 0.001
It catches 99% of real cases (sensitivity):      P(+|D)    = 0.99
It also flags 5% of healthy people (false alarms) P(+|notD) = 0.05

Q: A person tests positive. What is P(disease | positive)?
```

First guess many people make: 99%, because the test catches 99% of cases. That guess is wrong. It ignores how rare the disease is.

Count it out with 100,000 people:

| 100,000 people | Disease | No disease | Total |
|---|---|---|---|
| **Test positive** | 99 | 4,995 | 5,094 |
| **Test negative** | 1 | 94,905 | 94,906 |
| **Total** | 100 | 99,900 | 100,000 |

> P(disease | positive) = 99 / 5,094 ≈ **1.94%, about 2%**.

```text
P(D | +) = 99 / 5094 = 0.0194 = about 2%
```

Even though the test catches 99% of real cases, a positive result means only
about a **2% chance of disease**. The disease is so rare that the 5% false-alarm rate generates a *flood*
of false positives next to the few real cases.

A needle in a haystack, with a detector that also beeps on some straw. When straw is huge and needles are few, most beeps are straw.

This is why medical screening of rare diseases requires confirmatory tests, and
why fraud detection needs such careful threshold design.

Watch what a second, independent positive test does. Today's answer, about 2%,
becomes tomorrow's starting belief:

```text
  after test 1:  P(D) goes from 0.1%  to about  2%
  after test 2:  P(D) goes from 2%    to about 28%
```

Each piece of evidence moves the belief, and the moves stack. That is Bayes in
one line: the posterior from one step is the prior for the next.

#### Bayes in machine learning

- The **Naive Bayes classifier** assumes features are conditionally independent
  given the class. Surprisingly strong for text classification and spam
  detection, even though the assumption is almost always false in practice.
- **Bayesian A/B testing** reports "the probability that B beats A" directly,
  which many teams find easier to act on. It does not make peeking free; see 5.9.
- **Markov-chain Monte Carlo** is the workhorse for fitting Bayesian models: it
  draws samples from the posterior that this formula defines.
- **Posterior distributions** in Bayesian modelling: your belief before seeing
  data (prior), updated by the data, giving your belief after (posterior).

Start with a belief, then let evidence move it. Surprising evidence moves it more.

```python
# Bayes with integers -- the medical test example, no formula confusion
P_disease = 1/1000
P_pos_given_disease = 0.99
P_pos_given_healthy  = 0.05

def update(prior):
    """Belief in disease after one more positive test."""
    numerator   = P_pos_given_disease * prior
    denominator = numerator + P_pos_given_healthy * (1 - prior)
    return numerator / denominator

after_one = update(P_disease)
after_two = update(after_one)
print(f"after one positive:  {after_one:.4f}")   # 0.0194
print(f"after two positives: {after_two:.4f}")   # 0.2818
```

---

### 2.6 Independence

A and B are independent if knowing B tells you nothing new about A:

```text
P(A and B) = P(A) * P(B)
P(A | B)   = P(A)
```

Example:  a person's height and their favourite colour are independent.
Height and weight are *not*.

Why it matters in data science:

1. The whole logic of Naive Bayes is built on assuming feature independence.
2. In regression, if two predictors are highly correlated with each other, the
   model becomes unstable (multicollinearity, Part 6).
3. In A/B testing, randomisation makes treatment and user identity independent,
   which is exactly why the test is unbiased.

To check it in data, compare the conditional share with the overall share. In
the churn table from 2.4, P(churn) = 0.4 but P(churn | Basic) = 0.5. Knowing the
plan changes the churn rate, so plan and churn are not independent. (With ten
rows that gap could be luck. Part 5.6 shows how to test it.)

Mutually exclusive versus independent, a very common confusion:

```text
Mutually exclusive: the two CANNOT both happen.
Independent:        knowing one tells you NOTHING about the other.

Can two events be both? Only if one of them has probability 0.
  Mutually exclusive and P(A)>0 and P(B)>0  ->  NOT independent.
```

```mermaid
flowchart LR
    subgraph MX["Mutually exclusive"]
        direction LR
        A1(("A"))
        B1(("B"))
        A1 x--x B1
    end
    subgraph IN["Independent"]
        direction LR
        A2(("A"))
        B2(("B"))
        A2 ---|"A ∩ B"| B2
    end
    F1["A and B cannot both occur<br/>P(A ∩ B) = 0"]:::note
    F2["Knowing B tells you nothing<br/>P(A) = P(A given B)"]:::note
    MX ~~~ F1
    IN ~~~ F2
    style A1 fill:#fee2e2,stroke:#cf222e
    style B1 fill:#fee2e2,stroke:#cf222e
    style A2 fill:#dcfce7,stroke:#1a7f37
    style B2 fill:#dcfce7,stroke:#1a7f37
    classDef note font-size:11px,fill:#f6f8fa,stroke:#d0d7de
```

---

### 2.7 Expected Value: the long-run average

The expected value is what you get on average if you repeat something many times. Multiply each outcome by its chance, then add.

```text
E[X] = SUM  x * P(x)

one fair die:  E[X] = (1 + 2 + 3 + 4 + 5 + 6) / 6 = 3.5
```

No single roll ever shows 3.5. Roll many times, though, and the average creeps toward it. That is the long-run reading from 2.1 again, now for averages. It is called the law of large numbers.

Where you meet it: every "is this worth doing?" question.

```text
  A retention offer costs 5 per customer.
  A saved customer is worth 100.
  The offer saves a customer with chance 0.1.

  E[gain per customer] = 0.1 * 100 - 5 = +5   -> worth sending, on average
```

If the offer only worked 4% of the time, the same sum gives 0.04 * 100 - 5 = -1. You would lose money on every customer, on average. Expected value turns a vague "it might work" into a number you can decide on. The churn case in 7.7 ends with this exact sum.

```python
import numpy as np
rng = np.random.default_rng(3)

rolls = rng.integers(1, 7, size=100_000)   # 1 to 6
print(rolls.mean())                         # 3.497, close to 3.5

# the retention offer, simulated for 10,000 customers
saved = rng.random(10_000) < 0.1
gain = saved * 100 - 5
print(gain.mean())                          # close to +5
```

---

### 2.8 Common Probability Mistakes

| Mistake | Truth |
|---|---|
| "P(A given B) is the same as P(B given A)" | No. P(fever given flu) is high; P(flu given fever) is low. See 2.4. |
| "A 1% chance event happens once every 100 tries" | Only on average. It can happen twice in a row, or not at all in 300 tries (about a 5% chance). |
| "After five heads, tails is due" | No. A fair coin has no memory. This is the **gambler's fallacy**. |
| "A detailed story is more likely than a plain one" | No. "Works at a bank AND codes in Python" can never be more likely than "works at a bank". Every extra AND keeps or shrinks the chance. |
| "P-value = probability the null hypothesis is true" | **No.** See Part 5. |
| "High correlation proves causation" | **No.** See 6.6. |
| "If the test is 99% accurate, a positive means 99%" | **No.** Base-rate fallacy, see 2.5. |
| "P(A) = 0.5 means this next toss will be heads" | No. It is a long-run statement. |
| "The expected value is the most likely outcome" | No. It is a probability-weighted average and may not even be possible, like 3.5 on a die. See 2.7. |

Gambler's fallacy: after five heads, the next fair toss is still 50% heads. The coin has no memory. Real systems can still show runs, like faulty batches on a line, because some hidden cause drifts slowly. That is a different story from one fair coin.

---

### 2.9 Try it

Work these out on paper first, then check below.

**Q1.** Two dice are rolled. What is the chance the sum is 7?

**Q2.** An app crashes in 2% of sessions, independently. A user opens it 10 times. What is the chance of at least one crash?

**Q3.** 30% of users are on iOS. iOS users convert at 10%, Android users at 5%. What is the overall conversion rate? Of the users who converted, what share are on iOS?

**Q4.** 20% of email is spam. A filter flags 95% of spam and 2% of real mail. An email is flagged. How likely is it spam? Why is this so different from the medical test in 2.5?

**Q5.** A lottery ticket costs 10 and pays 1,000 with chance 1 in 200. What is the expected gain per ticket?

**Q6.** One die. Are "the roll is even" and "the roll is greater than 3" independent?

**Answers**

1. 6/36 = 1/6. The pairs (1,6), (2,5), (3,4), (4,3), (5,2), (6,1) all work.
2. 1 - 0.98^10 = 1 - 0.817 = 0.183, about 18%.
3. Overall: 0.3 x 0.10 + 0.7 x 0.05 = 0.03 + 0.035 = 0.065, so 6.5%. Share on iOS: 0.03 / 0.065 = 0.46. iOS is 30% of users but 46% of converters.
4. Spam and flagged: 0.2 x 0.95 = 0.19. Real and flagged: 0.8 x 0.02 = 0.016. P(spam | flagged) = 0.19 / 0.206 = 0.92, about 92%. Spam is common, so a flag usually means spam. The disease was rare, so most positives were false alarms. Same formula, different base rate.
5. 1,000 / 200 - 10 = 5 - 10 = -5. You lose 5 per ticket on average.
6. No. P(even) = 1/2 and P(greater than 3) = 1/2, so independence would need P(both) = 1/4. But "both" is {4, 6}, which is 2/6 = 1/3.

---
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

## 🧮 PART 6: Regression Analysis

*Regression turns description into prediction.*

By the end of this part you can fit a line and read its slope in plain words, check its residuals for the shape it missed, spot the one point that drags the fit, model a yes/no outcome with logistic regression, and tell a model that learned from one that memorised.

### 6.1 The Idea

We want to predict a number like price, marks, sales or temperature from other variables.

Simple linear regression fits the best straight line through a cloud of points.

![A scatter of points with the least-squares regression line through them](statistics-figures/regression-fit.svg)

> **In words:** The line is chosen to make the sum of the squared residuals as small as possible.

A delivery app notices that each extra kilometre adds about 3 minutes to the
delivery time, on average. That is a regression line: a straight-line summary
of how one number moves with another.

**The model:**

```text
  y = b0 + b1 * x  +  e

  y  = the value you want to predict        (the response / dependent variable)
  x  = the variable you know               (the predictor / independent variable)
  b0 = the intercept  ("what happens when x = 0")
  b1 = the slope      ("how much y changes per unit of x")
  e  = the error / residual (what the model could not explain)
```

Two unknowns, two meanings:

- **b1 (slope):** *the rate of change.* "For each extra hour of study, marks
  rise by 1.8 points."
- **b0 (intercept):** *the baseline.* "With zero study hours, a student scores
  about 52."

Reporting the slope is a "per unit" statement, so it is only meaningful if you
also say *per what unit*, and in what units.

Careful with the intercept. "Marks at zero study hours" may sit outside your data, since most students study something. The intercept only means something when x = 0 is a real case.

---

### 6.2 Least Squares: Why "Best Fit" Means What It Does

The line must keep the squared vertical gaps to the points as small as possible. Each gap is a residual, e = y - y-hat.

![A scatter with the fitted line and vertical residual gaps, the largest residual highlighted](statistics-figures/regression-residuals.svg)

> **In words:** Squaring the errors stops them cancelling and punishes large misses harder.

Why square the errors?

1. Squaring removes the sign. Without it, errors above and below the line cancel, and every line looks equally good.
2. Squaring punishes large errors more, so the line works hard to avoid big misses. The flip side: one wild point can drag the whole line toward it (robust alternatives are in 7.3).

Aiming at a dartboard: mean absolute error is your average distance from the bullseye. Mean squared error punishes one dart far from the centre more than a few darts slightly off. It is the standard choice because it is smooth and easy to optimise.

> In machine learning, MSE and RMSE are the loss functions of linear regression. The best fit line and the minimum loss model are the same thing.

The formulas:

```text
              n
       SUM (xi - x-bar)(yi - y-bar)
b1  =  ------------------------------          (this is cov(x,y)/var(x))
              n
       SUM (xi - x-bar)^2

b0  =  y-bar  -  b1 * x-bar
```

Note that b1 is literally the correlation scaled by the ratio of the standard
deviations:

```text
       cov(x, y)          r * s_y
b1  =  ---------  =   --------------
       var(x)                s_x
```

Worth noting:

```text
  - If b1 = 0  then  r = 0.    The slope and r share a sign and a zero,
                               but they are not the same number.
  - If s_x = s_y  then  b1 = r.  With standardised X and Y, slope = correlation.
  - The SIGN of b1 is always the sign of r.
```

Standardising X and Y is like converting kilometres and miles to metres. Once both share a unit, slope equals correlation.

```python
import numpy as np
from scipy import stats

x = np.array([1, 2, 3, 4, 5, 6, 7, 8])
y = np.array([50, 55, 58, 65, 70, 74, 82, 88])

b1 = np.cov(x, y, ddof=0)[0, 1] / np.var(x)
b0 = y.mean() - b1 * x.mean()
print(f"b1 = {b1:.4f}, b0 = {b0:.4f}")   # b1 = 5.4048, b0 = 43.4286

res = stats.linregress(x, y)       # same line, plus r, p and standard errors
print(f"slope {res.slope:.2f} +/- {res.stderr:.2f}, r^2 = {res.rvalue**2:.3f}")
# slope 5.40 +/- 0.21, r^2 = 0.991

# predict: plug a new x into the line
print(f"10 hours -> {res.intercept + res.slope * 10:.1f} marks")   # 97.5
```

Read it out loud: each extra hour adds about 5.4 marks. The 10-hour prediction sits outside the data (1 to 8 hours), so trust it less. The line has no idea marks stop at 100.

---

### 6.3 Understanding R-Squared

```text
                SSR                    SSE
  R^2  =  -------------  =  1  -  --------------
                SST                    SST

  SSR = explained sum of squares, SSE = error sum of squares,
  SST = total sum of squares.
```

It is the share of the swing in y that the model explains.

Saying study explains 40% of the swing in marks leaves 60% to other factors like prior ability, sleep, luck and teaching quality.

Reading R^2:

| R^2 | Interpretation |
|---|---|
| 0.9 | the model explains 90% of the variation, excellent for most purposes |
| 0.5 | half, moderate and typical in social science |
| 0.1 | very little, but might still beat a naive baseline |
| 0.0 | the model explains nothing |

> Warning: a high R^2 does not mean cause, and does not promise good predictions on new data. R^2 is measured on the data you fitted. On new data it usually drops.

In simple linear regression, `R^2 = r^2`. This fails for multiple regression, where R^2 can climb just because you added predictors.

Adjusted R^2 penalises extra predictors:

```text
  R^2_adj = 1 - (1 - R^2)(n - 1)/(n - p - 1)
```

where p counts predictors. Use adjusted R^2 to compare models with different counts, since it rises only when a predictor earns its place.

Honesty check: predicting house prices from the current sale price gives R^2 = 0.99. That is leakage, not skill. A feature known only after prediction time must stay out of the model.

---

### 6.4 Residuals: did the model miss a pattern?

A residual is the mistake on one row: `e_i = y_i - y-hat_i`.

```text
   perfect fit: all residuals ~ 0
   underfitting: a clear pattern (a curve) is left over
   overfitting:  residuals are ~0 on training data but bad on new data
```

A good model leaves no pattern in its residuals. A pattern means the shape is wrong and you waste information.

![Three residual plots against fitted values: random scatter, a visible curve, and a funnel shape](statistics-figures/residual-patterns.svg)

> **In words:** A good fit leaves no pattern. A curve means the model form is wrong,
> a funnel means the variance is not constant.

Plots worth checking:

| Plot | x-axis | What a bad look means |
|---|---|---|
| **Residuals vs fitted** | y-hat | curvature -> wrong functional form |
| **Q-Q plot** | theoretical quantiles | points off the diagonal -> non-normal errors |
| **Scale-Location** | y-hat | funnel shape -> **heteroscedasticity** |
| **Residuals vs a predictor** | that predictor | curve -> a transformation is needed |

Making the first two takes a few lines. Here ad spend has diminishing returns, and we fit a straight line anyway:

```python
import numpy as np, pandas as pd
import statsmodels.formula.api as smf
import matplotlib.pyplot as plt
from scipy import stats

rng = np.random.default_rng(12)
spend = rng.uniform(1, 50, 120)                       # ad spend, thousands
sales = 20 + 15 * np.log(spend) + rng.normal(0, 3, 120)
ads = pd.DataFrame({"spend": spend, "sales": sales})

line = smf.ols("sales ~ spend", data=ads).fit()
logm = smf.ols("sales ~ np.log(spend)", data=ads).fit()
print(f"R^2: line {line.rsquared:.3f}, log {logm.rsquared:.3f}")   # 0.823, 0.950

fig, ax = plt.subplots(1, 3, figsize=(12, 3.5))
ax[0].scatter(line.fittedvalues, line.resid, s=10)
ax[0].axhline(0, color="grey"); ax[0].set_title("straight line: a hump")
ax[1].scatter(logm.fittedvalues, logm.resid, s=10)
ax[1].axhline(0, color="grey"); ax[1].set_title("log(spend): no pattern")
stats.probplot(logm.resid, dist="norm", plot=ax[2])   # Q-Q of the good model
for a in ax[:2]:
    a.set_xlabel("fitted"); a.set_ylabel("residual")
plt.tight_layout()
plt.show()

# the same check in numbers: mean residual in the low, mid, high thirds
for name, m in [("line", line), ("log", logm)]:
    third = pd.qcut(m.fittedvalues, 3, labels=["low", "mid", "high"])
    print(name, m.resid.groupby(third, observed=True).mean().round(2).to_dict())
# line {'low': -1.04, 'mid': 2.95, 'high': -1.91}   <- under, over, under
# log  {'low': 0.09, 'mid': -0.15, 'high': 0.06}    <- centred everywhere
```

The straight line still scores R^2 = 0.82, which sounds fine. The residual plot shows it is the wrong shape: it under-predicts the middle and over-predicts both ends. R^2 alone would never tell you that.

**Heteroscedasticity** (the most common assumption violation):

![Two residual plots, one with even spread and one with a funnel showing variance growing with the fitted value](statistics-figures/homoscedastic-vs-funnel.svg)

> **In words:** A funnel breaks the constant-variance assumption, so the usual standard errors and p-values are wrong, often too optimistic.

A $20 error on a $20 purchase is not the same as a $20 error on a
$20,000 house. Predicting a large number is naturally less precise in absolute
terms.

The fix: use a **log transformation** on y, or use **heteroscedasticity-robust
standard errors** (`statsmodels` `cov_type="HC3"`), or switch to quantile
regression. Never ignore it if your residual-vs-fitted plot shows a funnel,
because your confidence intervals can no longer be trusted (they are often too
narrow).

**Leverage and influential points:**

- Leverage = how *unusual* a point is in x (does it sit alone at the edge?).
- Influence = how much the point *changes* the fitted line if removed.
  (There is a technical definition based on hat values and residuals; the
  practical test is simple: **delete it, refit, and see if the coefficients
  change much.**)

![A scatter with a fitted line and two highlighted points, one with a large residual and one isolated in x with high leverage](statistics-figures/leverage-influence.svg)

> **In words:** Leverage is how isolated a point is in x; influence is how much
> the fit moves if you delete it.

Outliers and influential points differ. An odd y with normal x is often noise. A point far out in x can drag the whole slope.

Delete-and-refit in code. Take the study-hours data from 6.2 and add one student who studied 20 hours but scored 60:

```python
import numpy as np, pandas as pd
import statsmodels.formula.api as smf

d = pd.DataFrame({"hours": [1, 2, 3, 4, 5, 6, 7, 8, 20],
                  "marks": [50, 55, 58, 65, 70, 74, 82, 88, 60]})

full = smf.ols("marks ~ hours", data=d).fit()
without = smf.ols("marks ~ hours", data=d.iloc[:-1]).fit()
print(f"slope with the point {full.params['hours']:.2f}, "
      f"without {without.params['hours']:.2f}")          # 0.47 vs 5.40

infl = full.get_influence()
print("leverage:", infl.hat_matrix_diag.round(2))         # last one 0.85
print("Cook's D:", infl.cooks_distance[0].round(1))       # last one 20.3
```

One student out of nine turns "5.4 marks per hour" into "half a mark per hour". Leverage runs from 0 to 1, and Cook's distance above 1 is a common flag, so this point fails both. Do not just delete it. Check whether it is a typo, a different kind of case, or a sign the line bends at high x, then report the fit both ways.

---

### 6.5 The Four Regression Assumptions

For confidence intervals and p-values on the coefficients to be valid:

```text
  1. LINEARITY
     The relationship between x and y is a straight line.
     Check: residuals vs fitted shows no curve.

  2. INDEPENDENCE
     Observations are independent of each other.
     Check: think about the data collection.
     *** This is the assumption most often violated in real datasets ***
     Time-series data (one row per day) is almost always dependent.
     Fix: time-series models, GEE / mixed models, clustered standard errors.

  3. HOMOSCEDASTICITY
     The residual variance is constant across x.
     Check: Scale-Location plot -- no funnel.
     Fix: log transform, robust standard errors, quantile regression.

  4. NORMALITY of residuals (for small n)
     The residuals are approximately normal.
     Check: Q-Q plot.
     IMPORTANT: this assumption is about the RESIDUALS, not about y itself!
     For large n, regression is robust to this. It matters mainly for
     small-sample t-tests and CIs.
```

Easy to miss:

> These rules cover the errors, not X or Y. X and Y need not be normal. The residuals should behave. Without that, small sample p-values suffer first.

Linearity and independence matter most. The other two mainly shape your error bars and small sample tests.

---

### 6.6 Correlation Is Not Causation (and Why Not)

Four ways a correlation can mislead:

1. A lurking third variable

![A triangle diagram where hot weather causes both ice-cream sales and drownings, producing a spurious correlation between the two](statistics-figures/confounding-ice-cream.svg)

> **In words:** A lurking third variable can manufacture a strong fake correlation.

Ice cream sales and drownings both rise in summer. The temperature causes both,
and there is no link between ice cream and drowning.

2. Reverse cause

```mermaid
flowchart LR
    A["more inbound links"] -->|"story 1: causes"| B["more traffic"]
    C["more traffic"] -->|"story 2: causes"| D["more inbound links"]
    N["Both stories produce the same correlation.<br/>The data alone cannot tell them apart."]:::note
    style A fill:#dbeafe,stroke:#0969da
    style B fill:#dbeafe,stroke:#0969da
    style C fill:#fee2e2,stroke:#cf222e
    style D fill:#fee2e2,stroke:#cf222e
    classDef note font-size:11px,fill:#fff4e5,stroke:#bc4c00
```

"Blogs with more links get more traffic" and "more traffic gets you more links"
both look identical in the data. An experiment, or a careful study design (see
the list below), is needed to tell them apart.

3. Selection bias (Part 4.3, the returning airplanes).

4. Pure chance. Test 20 variables at p < 0.05 and one will look "significant" by luck (Part 5.9).

#### Simpson's paradox: the winner flips when you split

A real kidney-stone study compared two treatments:

| Patients | Treatment A | Treatment B |
|---|---|---|
| All | 273/350 = 78% | 289/350 = 83%, B wins |
| Small stones | 81/87 = 93% | 234/270 = 87%, A wins |
| Large stones | 192/263 = 73% | 55/80 = 69%, A wins |

A wins in both groups but loses overall. How? Doctors gave B mostly to easy
small-stone cases and A to the hard large-stone ones. Stone size drives both
the treatment choice and recovery, so it is a confounder (item 1 above), and
the pooled rate hides it because the group sizes differ so much.

In pandas, the flip is one `groupby` apart:

```python
import pandas as pd

k = pd.DataFrame({"treatment": ["A", "A", "B", "B"],
                  "stone":     ["small", "large", "small", "large"],
                  "patients":  [87, 263, 270, 80],
                  "recovered": [81, 192, 234, 55]})

pooled = k.groupby("treatment")[["recovered", "patients"]].sum()
print((pooled["recovered"] / pooled["patients"]).round(2))   # A 0.78, B 0.83

k["rate"] = k["recovered"] / k["patients"]
print(k.pivot(index="stone", columns="treatment", values="rate").round(2))
# large: A 0.73, B 0.69    small: A 0.93, B 0.87  -> A wins both
```

Rule: split by the big background variable before comparing rates. Pooled
rates lie whenever the groups are mixed unevenly. This bites in A/B tests
(split by device or country), hiring funnels (split by role), and medicine
(split by severity).

Correlation screens, it never concludes. For cause you need one of:

- a randomised experiment (A/B test), the best case
- a natural experiment (difference-in-differences, instruments, discontinuity)
- clear causal assumptions in observational data, stated openly

---

### 6.7 Multiple Linear Regression

Real problems have many causes, so the model generalises:

```text
  y = b0 + b1*x1 + b2*x2 + b3*x3 + ... + bn*xn + e
```

House price:

```text
  price = b0
        + b1 * area
        + b2 * bedrooms
        + b3 * distance_to_metro
        + ...
```

The challenge is that each coefficient means something only if the others are
held constant. "Holding bedrooms and distance constant, each extra square metre adds
b1." Coefficient interpretation in multiple regression is therefore harder and
always conditional.

The risk is multicollinearity:

If two predictors are nearly duplicates of each other, the model becomes
unstable. The coefficients can swing wildly, flip sign, and become huge, while
the overall fit barely changes.

![Two panels showing predictor directions sixty-two degrees apart versus only eight degrees apart](statistics-figures/multicollinearity.svg)

> **In words:** When two predictors point the same way, the model cannot separate
> them and the coefficients become unstable.

Detection:

```text
                    1                 1
  VIF_i  =  ----------------  = --------
              1 - r_i^2         (1 - R^2_i)
```

- VIF < 5 -> fine
- VIF 5-10 -> moderate concern
- VIF > 10 -> serious problem

Fixes: drop one of the pair, combine them with PCA, or use ridge or Lasso.

> Lasso can shrink coefficients to exactly zero, so it selects features. Ridge shrinks toward zero without removing. Both express doubt about large coefficients.

```python
import numpy as np, pandas as pd
import statsmodels.api as sm
from statsmodels.stats.outliers_influence import variance_inflation_factor

rng = np.random.default_rng(11)
n = 200
x1 = rng.normal(0, 1, n)                 # area
x2 = 0.9 * x1 + rng.normal(0, 0.4, n)    # bedrooms -- highly correlated with x1
x3 = rng.normal(0, 1, n)                 # age, independent
y = 5 + 3*x1 + 1.5*x2 - 2*x3 + rng.normal(0, 2, n)

df = pd.DataFrame({"area": x1, "bedrooms": x2, "age": x3, "price": y})

# add a constant explicitly -- statsmodels does NOT do this for you
X = sm.add_constant(df[["area", "bedrooms", "age"]])
model = sm.OLS(df["price"], X).fit()
print(model.summary())
# true slopes 3, 1.5, -2; estimates 3.49, 1.14, -2.19
# standard errors 0.39, 0.38, 0.16: the correlated pair is ~2.4x vaguer

# multicollinearity check
print("VIF:", [round(variance_inflation_factor(X.values, i), 2) for i in range(1, X.shape[1])])
# [5.82, 5.81, 1.03]: area and bedrooms are a moderate concern, age is fine

# heteroscedasticity-robust standard errors (HC3); the errors here have
# constant variance, so they barely move
robust = sm.OLS(df["price"], X).fit(cov_type="HC3")
print(pd.DataFrame({"usual SE": model.bse, "HC3 SE": robust.bse}).round(2))

# Lasso shrinks every coefficient a little toward zero
from sklearn.linear_model import Lasso
print(Lasso(alpha=0.1).fit(df[["area","bedrooms","age"]], y).coef_.round(2))
# [ 3.39  1.09 -2.06]
```

Why "2.4x vaguer"? The standard error grows with the square root of the VIF, and sqrt(5.8) is about 2.4. The fit as a whole is fine (R^2 = 0.82). It is the split between area and bedrooms that the data cannot pin down.

---

### 6.8 Overfitting and Underfitting

This idea carries straight into machine learning.

![Three least-squares fits of degree 1, 2 and 9 to the same curved data, showing underfitting, a good fit, and overfitting that follows the noise, with training and new-data R-squared under each](statistics-figures/overfitting.svg)

> **In words:** More parameters fit the training data better while generalising
> worse. Score on held-out data, not training data.

| | Underfitting | Overfitting |
|---|---|---|
| Meaning | misses the real pattern | memorises noise |
| Train error | high | very low |
| Test error | high | high |
| Bias | high bias | low bias |
| Variance | low variance | high variance |
| Model | too simple | too complex |
| Fix | more features, a better form | more data, regularisation, simpler model |

A story that makes it stick:

A friend memorises last year's paper with the answer key and scores 100% on it. Hand them this year's paper and the score drops. Nothing was learned, only memorised.

Overfitting works the same way. Too many parameters memorise training rows plus their noise, and fail on new rows.

Learning the noise looks like this. The true pattern is a straight line plus noise. We fit 15 training points and score on 200 fresh ones:

```python
import numpy as np

rng = np.random.default_rng(13)
x_train = rng.uniform(0, 1, 15)
y_train = 3.1 * x_train + 0.23 + rng.normal(0, 0.3, 15)
x_test = rng.uniform(0, 1, 200)
y_test = 3.1 * x_test + 0.23 + rng.normal(0, 0.3, 200)

def r2(y, y_hat):
    return 1 - ((y - y_hat) ** 2).sum() / ((y - y.mean()) ** 2).sum()

for degree in [1, 3, 9]:
    coefs = np.polyfit(x_train, y_train, degree)
    print(f"degree {degree}: train R^2 {r2(y_train, np.polyval(coefs, x_train)):.2f}, "
          f"test R^2 {r2(y_test, np.polyval(coefs, x_test)):.2f}")
# degree 1: train 0.89, test 0.85   -> generalises
# degree 3: train 0.92, test 0.81
# degree 9: train 0.98, test 0.64   -> learned the noise
```

Training R^2 rises with every extra term. Test R^2 falls. If you only looked at the training score, you would pick the worst model.

The remedies:

| Technique | Effect |
|---|---|
| **More data** | the most reliable cure, since noise cannot be memorised if it varies |
| **Simpler model** | fewer parameters, less to overfit |
| **Regularisation** (L1/L2, ridge/lasso) | penalises large coefficients |
| **Cross-validation** | estimate generalisation *before* touching the test set |
| **Early stopping** | stop training when validation error starts rising |
| **Dropout / batch norm** (deep learning) | the neural-network equivalents |
| **Pruning / depth limits** (trees) | stop splitting before the tree memorises single rows |
| **Feature selection** | remove useless predictors |

**Cross-validation in one picture:**

```mermaid
flowchart TD
    D["Data split into 5 blocks"] --> F1["Fold 1: TEST block 1<br/>train on 2, 3, 4, 5"]
    D --> F2["Fold 2: TEST block 2<br/>train on 1, 3, 4, 5"]
    D --> F3["Fold 3: TEST block 3<br/>train on 1, 2, 4, 5"]
    D --> F4["Fold 4: TEST block 4<br/>train on 1, 2, 3, 5"]
    D --> F5["Fold 5: TEST block 5<br/>train on 1, 2, 3, 4"]
    F1 --> AVG["Average the 5 scores<br/>= robust estimate of<br/>generalisation error"]
    F2 --> AVG
    F3 --> AVG
    F4 --> AVG
    F5 --> AVG
    AVG --> NOTE["Every point is tested exactly once,<br/>and helps train the other four folds."]:::note
    classDef note font-size:11px,fill:#f6f8fa,stroke:#d0d7de
    style D fill:#f6e8ff,stroke:#8250df,stroke-width:2px
    style F1 fill:#dbeafe,stroke:#0969da
    style F2 fill:#dbeafe,stroke:#0969da
    style F3 fill:#dbeafe,stroke:#0969da
    style F4 fill:#dbeafe,stroke:#0969da
    style F5 fill:#dbeafe,stroke:#0969da
    style AVG fill:#dcfce7,stroke:#1a7f37,stroke-width:2px
```

Honest workflow:

```text
  1. SPLIT: train (70%) / validation (15%) / test (15%)
        -- the test set is touched EXACTLY ONCE, at the very end
  2. TRAIN on the training set
  3. TUNE using the validation set (or cross-validation within the training set)
  4. REPORT metrics on the test set, once
  5. If you iterate on the test set, it has silently become a validation set
     and your reported number is optimistic.
```

Scores on training data show memory. Scores on held-out data show learning. Only the second counts.

---

### 6.9 Logistic Regression: When the Answer Is Yes or No

Pass or fail, churn or stay, click or not. The column is 0 or 1, and you want the probability of a 1.

Why not fit a straight line to the 0/1 column? It will happily predict a 115% chance of passing, or a negative one. Logistic regression fits a straight line to the **log-odds** instead, then squashes it back into a probability:

```text
  log( p / (1 - p) )  =  b0 + b1 * x         the log-odds is a straight line

                 1
  p  =  ---------------------------           the sigmoid turns it back
         1 + exp(-(b0 + b1 * x))              into a probability in (0, 1)
```

![Logistic curve squashing any real number into the probability range zero to one, crossing 0.5 at a linear predictor of zero](statistics-figures/logistic-sigmoid.svg)

> **In words:** The sigmoid keeps every predicted probability inside [0, 1], which a
> straight line cannot.

Back to students, but now the outcome is pass or fail:

```python
import numpy as np, pandas as pd
import statsmodels.formula.api as smf

rng = np.random.default_rng(14)
hours = rng.uniform(0, 10, 300)
p_true = 1 / (1 + np.exp(-(-4 + 0.8 * hours)))
exam = pd.DataFrame({"hours": hours,
                     "passed": (rng.random(300) < p_true).astype(int)})

new = pd.DataFrame({"hours": [0, 2, 5, 8, 10]})

line = smf.ols("passed ~ hours", data=exam).fit()
print("straight line:", line.predict(new).round(2).tolist())
# [-0.15, 0.1, 0.49, 0.87, 1.13]   <- below 0 and above 1

model = smf.logit("passed ~ hours", data=exam).fit(disp=0)
print("logistic:     ", model.predict(new).round(2).tolist())
# [0.01, 0.05, 0.45, 0.93, 0.99]   <- always a real probability

print(model.params.round(3))           # Intercept -4.888, hours 0.935
odds_ratio = np.exp(model.params["hours"])
ci = np.exp(model.conf_int().loc["hours"])
print(f"odds ratio per hour {odds_ratio:.2f}, 95% CI {ci[0]:.2f} to {ci[1]:.2f}")
# odds ratio per hour 2.55, 95% CI 2.09 to 3.10

# same odds ratio, very different jumps in probability
print(model.predict(pd.DataFrame({"hours": [2, 3, 5, 6]})).round(2).tolist())
# [0.05, 0.11, 0.45, 0.67]: 2->3 hours adds 6 points, 5->6 adds 22
```

**Reading the coefficient.** The slope 0.935 is in log-odds, which nobody thinks in. Take `exp` of it: each extra hour multiplies the **odds** of passing by about 2.55. It does not multiply the probability. The last line shows why: one more hour helps a lot near 50%, and little near 0% or 100%.

**Reading an odds ratio:**

```text
  OR = 2.0  ->  double the ODDS (not "double the probability")
  OR = 1.0  ->  no association
  OR = 0.6  ->  40% lower odds
  A logistic coefficient of 0.7 -> exp(0.7) = 2.01, so ~2x the odds
```

Odds and probability differ (Part 7.4). An OR of 2 means "chance doubled" only when the baseline risk is small.

What changes from linear regression:

- **The fit.** There is no least-squares formula. The coefficients come from maximum likelihood, the numeric search in 4.5.
- **The checks.** No normal residuals, no constant variance. You still need independent rows, and a straight-line relationship on the log-odds scale.
- **The score.** R^2 does not apply. Score on held-out rows with AUC or log loss, and check the class balance first. If 5% of customers churn, a model that always says "stays" is 95% accurate and useless.
- **Perfect separation.** If one predictor splits the 0s and 1s perfectly, the coefficients run off to infinity and statsmodels raises an error. The usual fixes are more data, dropping that predictor, or regularisation.

For a full worked case, 7.7 Step 4 fits a churn model with several predictors, a train/test split, AUC and a confusion matrix.

---

### 6.10 Try it

Work these out first, then check below.

**Q1.** A regression of monthly spend (₹) on customer age gives slope 120 and intercept 800. Say what each number means. Should you trust the intercept?

**Q2.** Your model has R^2 = 0.85, but the residuals-vs-fitted plot shows a clear U shape. Is the model good enough?

**Q3.** One store has ten times the floor area of the rest. With it, the slope of sales on area is 0.4. Without it, 2.1. What is this point called, and what do you report?

**Q4.** Variant B converts better than A overall, but worse than A on mobile and worse on desktop. How can both be true, and which result do you trust?

**Q5.** A churn model has a coefficient of 0.69 on `has_support_ticket`. A colleague says "a support ticket doubles the chance of churning." Fix the sentence.

**Q6.** Model A scores R^2 = 0.95 on training data and 0.60 on the test set. Model B scores 0.80 and 0.78. Which do you ship, and why?

**Answers**

1. Each extra year of age goes with ₹120 more spend per month, on average. The intercept says a newborn spends ₹800 a month. Age 0 is far outside the data, so the intercept only anchors the line and means nothing on its own.
2. No. A U shape means the model has the wrong form, and its errors are predictable. Try a transform such as `np.log(x)` or a squared term, then re-check the residuals. R^2 cannot detect the wrong shape.
3. A high-leverage, influential point. Check whether it is a data error or a different kind of store. Report the fit with and without it, and say why. Do not quietly delete it.
4. Simpson's paradox (6.6). B got far more of the segment that converts well overall, such as desktop. Compare within each segment, where A wins. Then ask why B got a different device mix. In a fair random split both arms should look alike, so run the 5.6 sample ratio check on each segment.
5. exp(0.69) = 2.0, so a ticket goes with about **double the odds** of churning. That is near "double the chance" only if churn is rare. And it is an association: unhappy customers both file tickets and leave.
6. Model B. A's big drop from training to test means it memorised noise (overfitting). The test score is the honest one, and B wins there.

---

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
comp = seasonal_decompose(s, model="additive", period=7, extrapolate_trend=7)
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

## 📎 Appendices

Formula sheets, cheat tables, worked practice questions, a glossary,
and the mistakes that trip up most data scientists.

### 🧾 APPENDIX A: Formula Sheet

*Everything in one place. Greek letters = population, Latin = sample.*

#### A.1 Descriptive

```text
mean (x-bar)                 = (1/n) SUM xi
median                       = the 50th percentile
mode                         = the most frequent value
range                        = max - min
variance (sample, s^2)       = (1/(n-1)) SUM (xi - x-bar)^2    (pandas default)
variance (population)        = (1/n) SUM (xi - mu)^2          (numpy default)
standard deviation           = sqrt(variance)
coefficient of variation     = s / x-bar
IQR                          = Q3 - Q1
outlier fences               = Q1 - 1.5*IQR   and   Q3 + 1.5*IQR
skewness                     = [(1/n) SUM (xi - x-bar)^3] / s^3
kurtosis                     = [(1/n) SUM (xi - x-bar)^4] / s^4   (normal = 3)
excess kurtosis              = kurtosis - 3                       (what pandas .kurt() shows)
z-score (sample)             = (x - x-bar) / s
z-score (population)         = (x - mu) / sigma
```

pandas `.skew()` and `.kurt()` add small-sample corrections, so they differ a little from these textbook forms on small data.

#### A.2 Correlation and Regression

```text
covariance                   = (1/(n-1)) SUM (xi - x-bar)(yi - y-bar)
Pearson r                    = cov(x,y) / (s_x * s_y)
Spearman rho                 = Pearson r computed on the ranks
r^2                          = (explained variation) / (total variation)
R^2 for simple regression    = r^2
adjusted R^2                 = 1 - (1 - R^2)(n-1)/(n-p-1)
regression slope (b1)        = cov(x,y) / var(x)  =  r * s_y / s_x
regression intercept (b0)    = y-bar - b1 * x-bar
line                         = y = b0 + b1*x + e
residual                     = e = y - y-hat
VIF                          = 1 / (1 - R^2_i)
log-odds                     = ln( p / (1 - p) )
logistic model               = p(x) = 1 / (1 + exp(-(b0 + b1*x1 + ...)))
odds ratio                   = exp(coefficient)
```

#### A.3 Probability

```text
P(A), equally likely outcomes = number of favourable / total outcomes
P(A or B)  disjoint          = P(A) + P(B)
P(A or B)  overlapping       = P(A) + P(B) - P(A and B)
P(not A)                     = 1 - P(A)
P(at least one)              = 1 - P(none)
P(A and B)  independent      = P(A) * P(B)
P(A | B)                     = P(A and B) / P(B)
P(A | B)  independent        = P(A)
law of total probability     = SUM P(A|Bi) * P(Bi)
expected value               = E[X] = SUM x * P(x)
```

**Bayes' theorem:**

```text
                   P(B | A) * P(A)
P(A | B)  =  -------------------------
                      P(B)
```

**Permutations and combinations:**

```text
P(n, r)  = n! / (n - r)!              order matters
C(n, r)  = n! / [ r! (n - r)! ]       order does not matter
n^r                                   r picks, repeats allowed, order matters
```

#### A.4 Distributions

```text
Bernoulli(p)     P(X=1) = p                        E = p              Var = p(1-p)
Binomial(n,p)    P(X=k) = C(n,k) p^k (1-p)^(n-k)   E = np             Var = np(1-p)
Poisson(lambda)  P(X=k) = e^-lambda lambda^k / k!   E = lambda         Var = lambda
Geometric(p)     P(X=k) = (1-p)^(k-1) p            E = 1/p            Var = (1-p)/p^2
Hypergeometric   P(X=k) = C(K,k)C(N-K,n-k)/C(N,n)  E = nK/N
                 Var = n (K/N)(1 - K/N)(N - n)/(N - 1)
Uniform(a,b)     f(x) = 1/(b-a)                     E = (a+b)/2       Var = (b-a)^2/12
Normal(mu,sigma^2)  f(x) = 1/(sigma*sqrt(2pi)) e^(-(x-mu)^2/(2 sigma^2))
                                                     E = mu            Var = sigma^2
Exponential(lambda) f(x) = lambda e^(-lambda x)     E = 1/lambda      Var = 1/lambda^2
Beta(a,b)        f(x) = x^(a-1)(1-x)^(b-1)/B(a,b)   E = a/(a+b)       Var = ab/[(a+b)^2(a+b+1)]
```

**Useful critical values (z):**

```text
90% CI  ->  z = 1.645      95th percentile (one tail)
95% CI  ->  z = 1.96       97.5th percentile (one tail)
99% CI  ->  z = 2.576      99.5th percentile (one tail)
(one-sided 95% threshold -> z = 1.645)
```

**Empirical rule (normal data):** 68% within 1 SD, 95% within 2 SD, 99.7% within 3 SD.

#### A.5 Sampling and Estimation

```text
standard error of the mean    = sigma / sqrt(n), estimated by s / sqrt(n)   <- note the sqrt(n)!
95% CI for a mean (z)         = x-bar +/- 1.96 * (s/sqrt(n))
95% CI for a mean (t)         = x-bar +/- t(0.025, n-1) * (s/sqrt(n))
95% CI for a proportion       = p-hat +/- 1.96 * sqrt(p-hat(1-p-hat)/n)
                                (Wald; use Wilson when n is small or p is near 0 or 1)
CI for a difference of means  = (x1-bar - x2-bar) +/- z*sqrt(s1^2/n1 + s2^2/n2)
CI for a correlation          = Fisher z = 0.5 ln[(1+r)/(1-r)], then z +/- 1.96/sqrt(n-3),
                                then convert both ends back with r = tanh(z)
CI for an odds ratio          = ln(OR) +/- 1.96 * sqrt(1/a + 1/b + 1/c + 1/d)

power                         = 1 - beta
Type I error (alpha)          = P(reject H0 | H0 true)
Type II error (beta)          = P(fail to reject H0 | H0 false)
sample size for a mean        = (1.96 * sigma / E)^2
sample size for a proportion  = 1.96^2 * p(1-p) / E^2
A/B test, users per arm       ~ 16 * p(1-p) / delta^2    (alpha 0.05, power 80%)
                                (delta = the lift to detect; 10% -> 11% gives ~15,000)
```

**Central Limit Theorem:**

```text
X-bar  ~  N( mu ,  sigma^2/n )
```

#### A.6 Hypothesis Testing

```text
p-value = P(data this extreme or more | H0 is true)

one-sample t      t = (x-bar - mu0)/(s/sqrt(n))                  df = n-1
two-sample t (W)  t = (x1-bar - x2-bar)/sqrt(s1^2/n1 + s2^2/n2)   df = Welch-Satterthwaite (pooled: n1+n2-2)
paired t          t = mean(d)/(s_d/sqrt(n))                      df = n-1
ANOVA             F = (SS_between/(k-1)) / (SS_within/(N-k))     df = k-1, N-k
chi-square        chi^2 = SUM (O-E)^2 / E                        df = (r-1)(c-1)
correlation       t = r*sqrt((n-2)/(1-r^2))                       df = n-2
z statistic       z = (x-bar - mu0)/(s/sqrt(n))   ~  N(0,1) for large n

expected count in a cell = (row total * column total) / grand total
```

#### A.7 Robust Statistics

```text
MAD                      = median(|xi - median(x)|)
robust sigma             = 1.4826 * MAD
robust z                 = (xi - median(x)) / (1.4826 * MAD)
trimmed mean             = mean after discarding the top and bottom p%
breakdown point of the mean   = 0%      (one bad point is fatal)
breakdown point of the median = 50%
```

#### A.8 Effect Sizes

```text
Cohen's d            = (x1-bar - x2-bar) / s_pooled
eta-squared          = SS_between / SS_total
partial eta-squared  = SS_effect / (SS_effect + SS_error)
Cramer's V           = sqrt(chi^2 / (n * min(r-1, c-1)))
odds ratio           = (a*d)/(b*c)     for a 2x2 table
risk ratio           = risk1 / risk0
absolute risk diff   = p0 - p1
relative lift        = p1 / p0 - 1
NNT                  = 1 / |absolute risk difference|
R^2                  = 1 - SSE/SST
log-loss (cross-entropy) = -SUM [y*log(p) + (1-y)*log(1-p)]
```

---
### 📋 APPENDIX B: Distribution and Test Cheat Tables

#### B.1 Discrete distributions at a glance

| Distribution | Notation | Parameters | Support | E[X] | Var(X) | Use it for | `scipy.stats` |
|---|---|---|---|---|---|---|---|
| Bernoulli | B(p) | p | 0, 1 | p | p(1-p) | one yes/no trial | `stats.bernoulli` |
| Binomial | Bin(n,p) | n, p | 0..n | np | np(1-p) | n independent yes/no trials | `stats.binom` |
| Poisson | Poi(lambda) | lambda | 0,1,2,... | lambda | lambda | rare events per interval | `stats.poisson` |
| Geometric | Geo(p) | p | 1,2,3,... | 1/p | (1-p)/p^2 | trials to first success | `stats.geom` |
| Hypergeometric | Hyper(N,K,n) | N,K,n | max(0, n-N+K)..min(K,n) | nK/N | nK/N (1-K/N)(N-n)/(N-1) | sampling without replacement | `stats.hypergeom(M=N, n=K, N=n)`, careful: scipy's letters differ |

#### B.2 Continuous distributions at a glance

| Distribution | Notation | E[X] | Var(X) | Shape | `scipy.stats` |
|---|---|---|---|---|---|
| Uniform | Unif(a,b) | (a+b)/2 | (b-a)^2/12 | flat | `stats.uniform` |
| Normal | N(mu, sigma^2) | mu | sigma^2 | symmetric bell | `stats.norm` |
| Log-normal | LN(mu, sigma), of log X | e^(mu+sigma^2/2) | (e^sigma^2-1)e^(2mu+sigma^2) | right-skewed | `stats.lognorm(s=sigma, scale=e^mu)` |
| Exponential | Exp(lambda) | 1/lambda | 1/lambda^2 | right-skewed | `stats.expon(scale=1/lambda)` |
| Gamma | Gam(a, rate) | a/rate | a/rate^2 | right-skewed | `stats.gamma(a, scale=1/rate)` |
| Beta | Beta(a,b) | a/(a+b) | ab/[(a+b)^2(a+b+1)] | on [0,1] | `stats.beta` |
| Student t | t(df) | 0 for df > 1 | df/(df-2) for df > 2 | bell, fat tails | `stats.t` |
| Chi-square | chi2(df) | df | 2*df | right-skewed | `stats.chi2` |
| F | F(d1,d2) | d2/(d2-2) for d2 > 2 | 2 d2^2 (d1+d2-2) / [d1 (d2-2)^2 (d2-4)] for d2 > 4 | right-skewed | `stats.f` |

scipy uses `scale` where most books use a rate. If a number looks wildly off, check that first.

#### B.3 Which test? (the decision tree)

```mermaid
flowchart TD
    Q{"What is your data or question?"}
    Q -->|"Compare a MEAN to a known value"| A1["One-sample t-test<br/>ttest_1samp"]
    Q -->|"Compare TWO means"| A2{"Independent<br/>or matched?"}
    A2 -->|independent| A21["Welch's t-test<br/>ttest_ind"]
    A2 -->|same people measured twice| A22["Paired t-test<br/>ttest_rel"]
    Q -->|"Compare 3 or more means"| B1{"Independent<br/>or matched?"}
    B1 -->|independent| B11["One-way ANOVA<br/>f_oneway"]
    B1 -->|matched| B12["Repeated-measures ANOVA<br/>(or Friedman)"]
    Q -->|"Compare CATEGORIES<br/>(counts in a table)"| C1{"Expected cell<br/>counts >= 5?"}
    C1 -->|yes| C11["Chi-square test<br/>chi2_contingency"]
    C1 -->|no| C12["Fisher's exact test<br/>fisher_exact"]
    Q -->|"Compare two PROPORTIONS"| C2["2x2 chi-square<br/>or proportion z-test"]
    Q -->|"Is there a RELATIONSHIP?"| D1{"Linear and normal?"}
    D1 -->|yes| D11["Pearson r"]
    D1 -->|monotonic or ordinal| D12["Spearman rho"]
    Q -->|"Anything else, or unsure"| E1["Bootstrap it"]:::boot
    classDef boot font-size:11px,fill:#fff4e5,stroke:#bc4c00
    style Q fill:#f6e8ff,stroke:#8250df,stroke-width:2px
    style A1 fill:#dbeafe,stroke:#0969da
    style A21 fill:#dbeafe,stroke:#0969da
    style A22 fill:#dbeafe,stroke:#0969da
    style B11 fill:#dbeafe,stroke:#0969da
    style B12 fill:#dbeafe,stroke:#0969da
    style C11 fill:#dbeafe,stroke:#0969da
    style C12 fill:#dbeafe,stroke:#0969da
    style C2 fill:#dbeafe,stroke:#0969da
    style D11 fill:#dbeafe,stroke:#0969da
    style D12 fill:#dbeafe,stroke:#0969da
    style E1 fill:#fff4e5,stroke:#bc4c00
```

The tree gives the classic test for each case. If the data are skewed, ranked or full of outliers, and a log transform does not help, swap in the rank-based version (7.2):

| Classic test | Rank-based swap | `scipy.stats` |
|---|---|---|
| Welch's t-test | Mann-Whitney U | `mannwhitneyu` |
| Paired t-test | Wilcoxon signed-rank | `wilcoxon` |
| One-way ANOVA | Kruskal-Wallis | `kruskal` |
| Repeated-measures ANOVA | Friedman | `friedmanchisquare` |
| Pearson r | Spearman rho | `spearmanr` |

To predict rather than compare, use linear regression for a number (Part 6) and logistic regression for a yes/no outcome (6.9).

#### B.4 Choosing a significance level

| Situation | alpha | Note |
|---|---|---|
| General exploratory work | 0.05 | the standard convention |
| Medical / safety decisions | 0.01 or 0.001 | cost of a false positive is high |
| Many comparisons (screening) | lower, or use FDR | otherwise false discoveries pile up |
| Publishing a headline result | 0.05 with a power analysis | power >= 0.80 is a minimum |

**Never** change alpha after seeing the data. Choosing it in advance is what
makes the error rate meaningful.

#### B.5 Effect size reference

| Measure | Value | Interpretation |
|---|---|---|
| Pearson r (Cohen) | 0.10 | small |
| | 0.30 | medium |
| | 0.50 | large |
| Cohen's d | 0.2 | small |
| | 0.5 | medium |
| | 0.8 | large |
| Cramér's V (2x2 table) | 0.1 / 0.3 / 0.5 | small / medium / large |
| eta-squared (ANOVA) | 0.01 / 0.06 / 0.14 | small / medium / large |
| R^2 | 0.02 / 0.13 / 0.26 | small / medium / large (Cohen) |

These labels are generic defaults. Your field's own numbers matter more: a "small" 1-point lift in conversion can be worth millions (7.4).

---
### ✍️ APPENDIX C: Practice Questions with Worked Answers

Each part ends with its own "Try it" section. The questions here mix topics, for revision once you have finished the book.

#### C.1 Descriptive Statistics

**Q1.** The marks of 10 students are 45, 50, 52, 53, 55, 55, 58, 60, 65, 72.
Find the mean, median, mode, range and SD.

```text
sum  = 45+50+52+53+55+55+58+60+65+72 = 565
mean = 565/10 = 56.5

median = average of the 5th and 6th values = (55+55)/2 = 55
mode   = 55 (appears twice; everything else once)
range  = 72 - 45 = 27

deviations from 56.5: -11.5 -6.5 -4.5 -3.5 -1.5 -1.5  1.5  3.5  8.5  15.5
squares:              132.25 42.25 20.25 12.25 2.25 2.25 2.25 12.25 72.25 240.25
sum of squares = 538.5
s^2 = 538.5/9 = 59.83
s   = sqrt(59.83) = 7.74
```

**Q2.** Salaries in a company: 45, 47, 50, 52, 55, 5000 (in thousands). Which is
better for reporting the "typical" salary, the mean or the median?

> **Median** (= 51). The mean is 874.8, which no employee earns. The outlier
> destroys the mean. Always pair a centre with a spread: "median 51, IQR 6.5".

**Q3.** Is it possible for the standard deviation to be negative?

> No. Every deviation is squared before summing, so s^2 >= 0, and s = sqrt(s^2) is
> defined only for s^2 >= 0. Hence s >= 0 always.

**Q4.** The mean of 5 values is 20 and the variance is 4. What is the SD?

```text
s = sqrt(4) = 2
```

**Q5.** You add 10 to every value in a dataset. What happens to the mean and SD?

> The mean increases by 10; the SD is **unchanged**. Adding a constant shifts
> the whole distribution without stretching it. The z-scores are identical too.

**Q6.** You multiply every value by 3. What happens?

> The mean and the SD are **both multiplied by 3**. Variance is multiplied by 9.
> This is exactly why StandardScaler is needed before distance-based models.

#### C.2 Probability

**Q7.** A bag has 4 red and 6 blue balls. Two are drawn without replacement.
What is the probability both are red?

```text
P = (4/10) x (3/9) = 12/90 = 2/15 = 0.1333
```
Note the second probability is 3/9, **not** 4/10. Drawing without replacement
changes the probabilities. (This is why the hypergeometric exists.)

**Q8.** Is `P(A) * P(B) = P(A and B)` always true?

> No. Only when A and B are **independent**. Two tosses of a fair coin are
> independent, so P(two heads) = 0.5 * 0.5 = 0.25. But on one die,
> P(even) * P(roll is 2) = 1/2 * 1/6 = 1/12, while P(even and 2) = 1/6.
> In general, use `P(A and B) = P(A) * P(B given A)`.

**Q9.** A test is 99% sensitive and 99% specific for a disease affecting 1% of
people. A person tests positive. What is the probability they are sick?

> **About 50%.** Setup with 100,000 people:
>
> ```
>                    | Disease  | No disease |  Total
>  Positive          |    990   |      990   |   1,980
>  Negative          |     10   |    98,010  |  98,020
>  ------------------+----------+------------+--------
>  Total             |  1,000   |   99,000   | 100,000
> ```
>
> `P(disease | positive) = 990/1980 = 0.50`.
> The test looks superb and is nearly useless, because the disease is so rare.
> **The base rate beats the accuracy.** This is the single most important
> intuition in the whole book.

**Q10.** Give an example of two mutually exclusive but not independent events.

> One fair die. A = "the roll is even", B = "the roll is exactly 3". They cannot
> both happen, so P(A and B) = 0: mutually exclusive. But P(A) = 1/2, while
> P(A|B) = 0. Knowing B changes everything, so they are **not independent**.

#### C.3 Distributions

**Q11.** A call centre gets 4 calls per minute on average. What is the
probability of 0 calls in a minute?

```text
Poisson: P(X=0) = e^-4 * 4^0/0! = e^-4 = 0.0183   -> about 1.8%
```

**Q12.** A die is rolled 12 times and X counts the sixes. Which distribution, and what are E[X] and Var(X)?

> Binomial(n=12, p=1/6). E[X] = 12/6 = 2. Var[X] = 12 * (1/6) * (5/6) = 1.667.

**Q13.** A random variable is Normal with mean 100 and variance 25. What is its SD,
and what interval covers 95% of single observations?

```text
sigma = sqrt(25) = 5
95% prediction interval:  100 +/- 1.96*5 = (90.2, 109.8)
```

**Q14.** Which is bigger, E[X] for a Poisson(3) or for a Poisson(8)? Why do their
means and variances being equal matter?

> E[X] = lambda, so 8 is bigger. Mean equal to variance is the Poisson's
> signature, so it gives you a quick check: if your counts have a variance far
> above their mean (overdispersion), a plain Poisson model is the wrong choice.

#### C.4 Estimation and Testing

**Q15.** A sample of 64 values has mean 50 and SD 8. Find the 95% CI for the
population mean.

```text
SE      = 8/sqrt(64) = 8/8 = 1
95% CI  = 50 +/- 1.96*1 = (48.04, 51.96)
```

**Q16.** How large a sample is needed for a 95% CI with a margin of error 2,
assuming SD = 10?

```text
n = (1.96*10/2)^2 = 96.04  ->  round UP to 97
```
(always round **up**, never down)

**Q17.** A test gives p = 0.03. You reject H0 at alpha = 0.05 but not at 0.01.
What does that mean?

> The result is significant at the 5% level but not at the 1% level. p = 0.03 is
> the smallest alpha at which you would reject. Report p = 0.03 exactly and state
> the alpha you chose **in advance**.

**Q18.** What is the difference between Type I and Type II errors?

> Type I: rejecting a true H0 (alpha), a false positive. "Concluding there is an
> effect when there is none."
> Type II: failing to reject a false H0 (beta), a false negative. "Missing a real
> effect." Power = 1 - beta.

**Q19.** A t-test gives p = 0.20. Does that prove the two groups are identical?

> **No.** Failing to reject H0 is not accepting it. A non-significant result may
> simply mean the sample was too small to detect a real difference. To claim "no
> difference", you must run an **equivalence test** with a pre-specified
> practically-important margin, and have adequate power.

**Q20.** A/B test: variant B converts 5.2% vs A's 5.0% on 50,000 users each. Is B
better?

```text
difference = 0.2 pp
SE approx = sqrt(0.05*0.95/50000 + 0.052*0.948/50000) = 0.00139
z = 0.002/0.00139 = 1.44   ->  p ~ 0.15.   NOT significant.
```
This is a real lesson: even 50,000 users per arm is not enough to reliably
detect a 0.2 pp lift. The rule of thumb in A.5 gives 16 x 0.051 x 0.949 / 0.002^2,
about 194,000 per arm, for 80% power (statsmodels says about 190,000). Plan n
with a power analysis before the test, and always state the effect size and the CI.

#### C.5 Correlation and Regression

**Q21.** A correlation of r = -0.85 between screen time and exam marks. Can you
conclude that screen time reduces marks?

> **No.** Three reasons: correlation is not causation; there may be a confounder
> (a student who sleeps badly might both scroll more and score lower); and it
> could even be reverse causation. Also, r = -0.85 explains 72% of variance, not 85%.

**Q22.** In a simple regression, y = 3 + 2x. What is the y-value when x = 5? What
does the slope mean?

```text
y = 3 + 2(5) = 13
The slope: for each one-unit increase in x, y increases by 2 on average,
           holding nothing else constant (there is only one predictor here).
```

**Q23.** A model has R^2 = 0.95 but the residuals-vs-fitted plot shows a strong
fan shape. What is wrong?

> **Heteroscedasticity.** The standard errors and p-values are unreliable. Fix it
> by log-transforming y, using heteroscedasticity-robust standard errors
> (`cov_type="HC3"`), or using quantile regression. A high R^2 does not excuse a
> violated assumption.

**Q24.** You add a feature to your model and R^2 rises from 0.80 to 0.805. Should
you keep it?

> Not on that evidence alone. Use the **adjusted R^2**, or better, compare
> performance on a **validation set**. With thousands of features, tiny R^2
> increases are guaranteed by chance alone.

**Q25.** Your model's training error is 0.01 and its test error is 0.25. Diagnose.

> **Overfitting.** The model memorised the training data. Remedies: more data,
> regularisation, a simpler model, early stopping, and proper cross-validation.

#### C.6 Exam-style Short Answers (write these out in full)

1. Explain the Central Limit Theorem and state two of its uses.
2. Explain the difference between Type I and Type II errors with an example of each.
3. What is a p-value? State three things a p-value is **not**.
4. Why is the standard deviation preferred to the variance for interpretation?
5. Explain why `n-1` appears in the sample variance formula.
6. Describe the four assumptions of linear regression and how to check each.
7. What is multicollinearity, how do you detect it, and how do you fix it?
8. Explain the difference between statistical significance and practical
   significance, with an example.
9. Explain the difference between a standard deviation and a standard error, and when you would report each.
10. Explain the base rate fallacy with a numerical example.

Sample answer for Q3, listing what a p-value is NOT:
- NOT the probability that H0 is true
- NOT the probability that the result is a coincidence
- NOT the probability that your alternative hypothesis is correct
- NOT a measure of the size or importance of the effect

---
### 📖 APPENDIX D: Glossary

**Accuracy**: how close a measure is to the true value. (See *precision*.) In
classification, accuracy also means the share of predictions that are right.

**Alternative hypothesis (H1)**: the claim you suspect; carries the inequality.

**Analysis of variance (ANOVA)**: a family of tests comparing the means of 3+
groups, based on a ratio of between-group to within-group variation.

**AUC (area under the ROC curve)**: the chance a model ranks a random positive above a random negative. 0.5 is a coin flip, 1.0 is perfect.

**Autocorrelation**: correlation of a series with a lagged version of itself.

**Bayes' theorem**: the formula for updating a prior belief with evidence:
`P(A|B) = P(B|A)P(A)/P(B)`.

**Bell curve**: informal name for the normal distribution.

**Bernoulli**: a distribution for a single success/failure trial.

**Beta distribution**: models an unknown probability between 0 and 1.

**Bias (statistical)**: a systematic error that does not decrease with more
data.

**Binomial distribution**: the count of successes in n independent trials.

**Bootstrap**: resampling your own data with replacement, many times, to see how much a statistic wobbles. Gives an interval for almost any statistic.

**Breakdown point**: the fraction of corrupted data a statistic can tolerate
before becoming useless. Median: 50%. Mean: 0%.

**Central Limit Theorem (CLT)**: the sample mean of almost any population
approaches normality as n grows.

**Chi-square test**: a test of association between categorical variables.

**Coefficient of variation**: `SD / mean`, a relative measure of spread. Useful
when means differ in scale or units.

**Cohen's d**: the gap between two means in units of their pooled SD. 0.2 small, 0.5 medium, 0.8 large.

**Complementary event**: the event "not A". `P(not A) = 1 - P(A)`.

**Conditional probability**: `P(A|B)`, the probability of A given that B occurred.

**Confidence interval**: a range of plausible values for a parameter, derived
from the data at a chosen confidence level.

**Confounding variable (lurking variable)**: a third variable that causes both
the presumed cause and the effect.

**Contingency table (crosstab)**: a table of counts of two categorical
variables crossed.

**Continuous distribution**: a distribution over a continuum; probabilities are
areas, not points.

**Cook's distance**: how much the whole fitted regression moves when one point is deleted. Above 1 is a common flag.

**Correlation**: the strength and direction of a relationship between two
numeric variables. Always between -1 and 1. Pearson measures straight-line
relationships; Spearman measures any steadily rising or falling one.

**Covariance**: how two variables move together, in the units of the product
of the two variables.

**Cramér's V**: an effect size for a chi-square test.

**Cross-validation**: splitting the training data into k folds, training on k-1 and scoring on the one left out, k times over.

**Data leakage**: a feature that would not be known at prediction time, making a model look better than it can be in use.

**Degrees of freedom (df)**: the number of independent pieces of information
available. Variance uses n-1; a t-test uses n-1 (or n1+n2-2).

**Descriptive statistics**: methods that summarise and describe a dataset.

**Discrete distribution**: a distribution over countable values.

**Dispersion**: how spread out the data is, measured by the range, IQR,
variance, SD or MAD. (Also called *spread*.)

**Effect size**: the magnitude of a relationship or difference, as opposed to
its statistical significance. (Examples: Cohen's d, R^2, Cramér's V, NNT.)

**Empirical rule**: 68-95-99.7: the proportion of normal data within 1, 2, 3 SD.

**Estimate**: a sample statistic used as a guess for a population parameter.

**Expected value**: the long-run average of a random quantity: `SUM x * P(x)`.

**Fisher's exact test**: the exact test of independence for small samples or
small expected counts.

**Geometric distribution**: trials needed until the first success.

**Heteroscedasticity**: non-constant variance of residuals across the range of
a predictor. Violates a regression assumption.

**Histogram**: a bar chart of the frequency of values in each interval.

**Homoscedasticity**: constant variance of residuals. The assumption that
heteroscedasticity violates.

**Hypothesis**: a testable claim about a population.

**Hypothesis testing**: a formal procedure for deciding whether data provide
enough evidence against the null hypothesis.

**Independence**: knowing one event gives no information about another.
`P(A and B) = P(A)P(B)`.

**Independence assumption**: the regression assumption that observations do not
influence one another.

**Inferential statistics**: drawing conclusions about a population from a sample.

**Interquartile range (IQR)**: `Q3 - Q1`, the width of the middle 50% of data.

**Kruskal-Wallis test**: the non-parametric alternative to one-way ANOVA.

**Kurtosis**: how heavy-tailed a distribution is relative to a normal
distribution. pandas `.kurt()` reports *excess* kurtosis, where a normal is 0.

**Law of large numbers**: as you repeat something more times, the average of the results settles toward the expected value.

**Leverage**: how extreme a point's predictor value is. A high-leverage point
sits alone at the edge of the x range.

**Linear regression**: modelling y as a linear function of one or more
predictors.

**Logistic regression**: modelling the probability of a binary outcome using a
sigmoid of the linear predictor. Its coefficients are log-odds; exponentiate
them to get odds ratios.

**Log-normal distribution**: a right-skewed distribution whose log is normal. Common for incomes, prices and session times.

**Log-odds (logit)**: `ln(p / (1 - p))`. Logistic regression is a straight line on this scale.

**Mann-Whitney U test**: the non-parametric alternative to the independent
t-test; compares ranks.

**Margin of error**: `critical value x standard error`; the half-width of a
confidence interval.

**Masking**: when several outliers inflate the mean and SD so much that none of them looks extreme by a z-score rule.

**Maximum likelihood**: choosing the parameter values that make the observed data most probable.

**Mean (average)**: the sum of values divided by their count.

**Median**: the middle value of the sorted data. Robust.

**Median absolute deviation (MAD)**: the median of the absolute deviations from
the median; a robust measure of spread.

**Mode**: the most frequent value. The only central tendency valid for
categorical data.

**Multicollinearity**: strong correlation among predictors, destabilising
regression coefficients.

**Mutually exclusive**: two events that cannot both occur.

**Non-parametric test**: a test that does not assume a specific distribution,
usually by working on ranks.

**Normal distribution**: the bell-shaped distribution with density
`f(x) = (1/sigma sqrt(2pi)) exp(-(x-mu)^2 / 2 sigma^2)`.

**Null hypothesis (H0)**: the default claim, usually "no effect" or "no
difference". The burden of proof is on the alternative.

**Number needed to treat (NNT)**: `1 / absolute risk reduction`: how many people must be treated for one to benefit.

**Odds**: `p / (1 - p)`. A probability of 0.75 is odds of 3 (to 1).

**Odds ratio**: the ratio of two odds. Close to the relative risk only when the outcome is rare.

**One-tailed test**: a directional test (greater than or less than).

**Outlier**: an observation unusually far from the rest.

**Overfitting**: a model that has learned the noise in its training data. It scores well there and badly on new data.

**Parameter**: a numerical characteristic of a population (mu, sigma, p).

**Peeking (optional stopping)**: checking an A/B test repeatedly and stopping at the first p < 0.05. It inflates false positives well above 5%.

**Percentile**: the value below which a given percentage of the data falls. The
90th percentile has 90% of values below it.

**Permutation test**: shuffling the group labels many times to see how often chance alone produces a gap as big as yours.

**Poisson distribution**: the count of rare events in a fixed interval.

**Population**: the entire group under study.

**Power**: `1 - beta`, the probability of correctly rejecting a false null.

**Precision**: how close repeated measurements are to each other, whether or not
they are close to the truth. (See *accuracy*.)

**Prediction interval**: a range for one new observation. Wider than a confidence interval, which is for the mean.

**Predictor / independent variable**: the input x in a model.

**Probability**: a number between 0 and 1 expressing the likelihood of an event.
Read as a long-run frequency, or (in Bayesian work) as a degree of belief.

**Proportion**: a count divided by its total.

**p-value**: the probability of data at least as extreme as observed,
**assuming H0 is true**.

**p-value adjusted (FDR / Bonferroni)**: a p-value corrected for making many
comparisons.

**Q-Q plot**: sorted data plotted against the values a normal distribution would give. Points on the line mean roughly normal.

**Quantile**: a value below which a given proportion of the data falls. (See
*percentile*.)

**Quartile**: the 25th, 50th and 75th percentiles.

**Random variable**: a variable whose value is determined by chance.

**Range**: `max - min`.

**Regression to the mean**: the statistical phenomenon where extreme
measurements tend to be followed by less extreme ones, because part of any
extreme result is luck that does not repeat. It explains why the worst
performers often "improve" with no intervention at all.

**Relative risk**: the ratio of two risks. An A/B test's relative "lift" is RR - 1.

**Residual**: the difference between observed and predicted values.

**Response / dependent variable**: the outcome y in a model.

**Robust statistic**: a statistic not unduly influenced by outliers.

**Sample**: the subset of a population actually studied.

**Sample ratio mismatch (SRM)**: an A/B split that differs from the planned ratio by more than chance allows. Usually a bug.

**Sampling distribution**: the distribution of a statistic over repeated
samples. The basis of all inference.

**Simpson's paradox**: a trend that appears in every subgroup but reverses when the groups are pooled, because the groups are mixed unevenly.

**Skewness**: the asymmetry of a distribution; positive (right) or negative
(left).

**Spearman rank correlation**: Pearson's r computed on the ranks. Measures any steadily rising or falling relationship, and resists outliers.

**Spread**: how dispersed the data is. (See *dispersion*.)

**Standard deviation**: the square root of the variance; roughly the typical
distance from the mean, in the data's own units.

**Standard error**: the SD of a statistic, not of the data. For the mean it is
`SD / sqrt(n)`, so it shrinks with the square root of n.

**Standard normal (Z)**: a normal distribution with mean 0 and SD 1.

**Stationarity**: a time series whose mean, spread and autocorrelation stay the same over time.

**Statistic**: a numerical characteristic of a sample (x-bar, s, p-hat).

**Sum of squares (SST, SSR, SSE)**: total, regression, and error variation in
regression.

**t-distribution**: a bell-shaped distribution with heavier tails than the
normal, used when sigma is unknown or n is small.

**Time series**: data indexed by time, where order matters.

**Trimmed mean**: a mean computed after discarding the highest and lowest p%.

**Type I error**: rejecting a true null. False positive. Rate = alpha.

**Type II error**: failing to reject a false null. False negative. Rate = beta.

**Unbiased estimator**: a statistic whose expected value equals the population
parameter it estimates.

**Variance**: the average squared deviation from the mean.

**Wilcoxon signed-rank test**: the non-parametric alternative to the paired t-test.

**Wilson interval**: a confidence interval for a proportion that stays sensible with small n or p near 0 or 1, unlike the textbook (Wald) one.

**z-score**: the number of standard deviations a value is from the mean.

---

### 🚨 APPENDIX E: Top 20 Statistical Mistakes in Data Science

*Print this page and keep it near you.*

| # | Mistake | The fix |
|---|---|---|
| 1 | Reporting only a p-value | Report effect size **and** a confidence interval |
| 2 | Treating p < 0.05 as "important" | With huge n, tiny meaningless effects are "significant". Report magnitude. |
| 3 | Not checking data quality first | Missing values, duplicates and unit errors corrupt every later step |
| 4 | Random train/test split on time-ordered data | Split by time. Random splits leak the future. |
| 5 | Using the mean and SD on skewed data | Use the median and IQR, or log-transform first |
| 6 | Assuming normality without checking | Look at a Q-Q plot; use non-parametric tests when it fails |
| 7 | Reporting accuracy only on training data | Always evaluate on held-out data |
| 8 | Forgetting a naive baseline | If your model cannot beat "predict the majority class", drop it |
| 9 | Using mean/SD to find outliers, then removing them | Outliers have already corrupted the detector. Use MAD / IQR. |
| 10 | Fitting a model with no plan for missing data | Know whether it is MCAR, MAR or MNAR before imputing |
| 11 | Treating a convenience sample as representative | The most common fatal flaw in student and industry projects |
| 12 | Claiming causation from observational data | Say "associated with". Propose an A/B test. |
| 13 | Ignoring data leakage | A feature known only *after* the outcome cannot be used in production |
| 14 | Running 100 tests and reporting the best | Correct for multiple comparisons (Benjamini-Hochberg) |
| 15 | Not checking residual assumptions in regression | Look at residual-vs-fitted, Q-Q and Scale-Location plots |
| 16 | Reporting a relative risk without the baseline | A "50% reduction" from 2% to 1% is only 1pp absolute (NNT = 100) |
| 17 | Peeking at an A/B test and stopping at the first p < 0.05 | Fix the sample size in advance with a power analysis, then look once (5.9) |
| 18 | Treating 0-4 satisfaction ratings as interval data | Report the median and use rank-based methods |
| 19 | Iterating on the test set until results look good | The test set is consumed the first time you look |
| 20 | Believing a single metric tells the whole story | Always pair with a second view (a CI, a calibration curve, a confusion matrix) |

Three habits that prevent almost all of the above:

1. **PLOT FIRST.** Always. Histogram, box plot, scatter plot, before any number.
2. **ASK** "what could make this number wrong?" before you report it.
3. **STATE YOUR ASSUMPTIONS** and check each one explicitly. A stated, checked
   assumption is a strength. An unchecked one is a liability waiting for a stakeholder.

---

## 🙌 Closing Note

You have now seen the whole arc: **describe** your data (Part 1), **quantify
uncertainty** (Parts 2-3), **generalise** from samples (Part 4), **test** claims
(Part 5) and **model** relationships (Part 6), then **handle messiness** (Part 7).

Three ideas run through all of it:

1. There is **always** uncertainty. Your job is to quantify and report it, not
   to hide it behind a single confident number.
2. Your **assumptions matter more than your formulas**. Always check them.
3. A **statistic without context is meaningless**. Always report the effect size,
   the interval, the baseline, and the sample you measured.

Statistics is less about memorising formulas than about the habit of asking, of every number: *how confident can I be, and why?*

---

*End of document.*
