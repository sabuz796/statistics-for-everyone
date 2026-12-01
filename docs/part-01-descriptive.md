> ⚠️ **Generated file — do not edit here.** Edit `basic-statistics.md` at the
> repo root instead, then run `python3 split.py`.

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
