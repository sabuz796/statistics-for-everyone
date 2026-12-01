> ⚠️ **Generated file — do not edit here.** Edit `basic-statistics.md` at the
> repo root instead, then run `python3 split.py`.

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

If the offer only worked 4% of the time, the same sum gives 0.04 * 100 - 5 = -1. You would lose money on every customer, on average. Expected value turns a vague "it might work" into a number you can decide on. The churn case in 7.6 ends with this exact sum.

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
