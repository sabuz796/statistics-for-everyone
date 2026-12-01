> ⚠️ **Generated file — do not edit here.** Edit `basic-statistics.md` at the
> repo root instead, then run `python3 split.py`.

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
