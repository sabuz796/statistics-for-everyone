/* Basic Statistics: one short quiz per part. Each answer follows the book's own text.
   [question, [options], index of the right option, why] */
(() => {
  const Q = window.SB.quizzes;
  Q['part-00-orientation'] = [
    ['A survey of 500 voters is used to predict an election. The 500 voters are the…', ['population', 'sample', 'parameter', 'census'], 1, 'The sample is the group you actually measure. The population is every voter you want to know about.'],
    ['Customer satisfaction rated from “very poor” to “very good” is on which scale?', ['Nominal', 'Ordinal', 'Interval', 'Ratio'], 1, 'The categories have an order, but the gaps between them are not guaranteed to be equal.'],
    ['Why is temperature in °C interval rather than ratio?', ['It is measured with decimals', 'It has no true zero, so 20 °C is not twice as hot as 10 °C', 'It only takes a few values', 'It is categorical'], 1, 'Ratio scales need a true zero. 0 °C does not mean “no temperature”.'],
    ['Which describes inferential statistics?', ['Summarising the data you have with tables and charts', 'Using a sample to draw conclusions about a larger population', 'Cleaning missing values', 'Plotting a histogram'], 1, 'Descriptive statistics summarise what you have; inferential statistics generalise beyond it, with uncertainty attached.'],
    ['The number of children in a family is…', ['continuous numerical', 'discrete numerical', 'nominal categorical', 'ordinal categorical'], 1, 'It is a count: 0, 1, 2… with nothing in between.'],
  ];
  Q['part-01-descriptive'] = [
    ['Delivery times: 22, 25, 24, 23, 95 minutes. Which centre should you report?', ['The mean, 37.8', 'The median, 24', 'The mode', 'The range'], 1, 'One late order drags the mean to 37.8, which nobody waited. The median stays with the group.'],
    ['A column has mean 40 and median 25. Which way is the skew?', ['Left skew', 'Right skew', 'No skew', 'You cannot tell'], 1, 'A tail of large values pulls the mean above the median.'],
    ['Q1 = 5 and Q3 = 7. Where is the upper outlier fence?', ['8', '9.5', '10', '12'], 2, 'IQR = 7 − 5 = 2, so the fence is 7 + 1.5 × 2 = 10.'],
    ['A class has mean 70 and SD 5. Riya scores 85. What is her z-score?', ['1', '2', '3', '15'], 2, 'z = (85 − 70) / 5 = 3: three standard deviations above the mean.'],
    ['App minutes and spend have r = 0.6. What share of the swing in spend lines up with app time?', ['60%', 'About 36%', '6%', 'All of it, because it causes it'], 1, 'r² = 0.36. And it is only a link, not proof that app time causes spending.'],
  ];
  Q['part-02-probability'] = [
    ['A disease affects 1% of people. A test is 99% sensitive and 99% specific. You test positive. Chance you are sick?', ['99%', 'About 50%', '1%', '90%'], 1, 'Of 100,000 people, 990 sick and 990 healthy people test positive: 990 / 1,980 = 50%. The base rate beats the accuracy.'],
    ['P(A) = 0.3. What is P(not A)?', ['0.3', '0.7', '1.3', '0.09'], 1, 'The complement rule: P(not A) = 1 − P(A).'],
    ['P(A) = 0.5, P(B) = 0.4 and P(A and B) = 0.2. What is P(A or B)?', ['0.9', '0.7', '0.2', '0.6'], 1, 'Add, then subtract the overlap that was counted twice: 0.5 + 0.4 − 0.2 = 0.7.'],
    ['Two fair coin flips. Chance both are heads?', ['0.5', '0.25', '0.75', '1'], 1, 'Independent events multiply: 0.5 × 0.5 = 0.25.'],
    ['What is the expected value of one roll of a fair six-sided die?', ['3', '3.5', '4', '6'], 1, '(1 + 2 + 3 + 4 + 5 + 6) / 6 = 3.5: the long-run average, even though no single roll shows it.'],
  ];
  Q['part-03-distributions'] = [
    ['The number of support emails arriving per hour is best modelled by…', ['Binomial', 'Poisson', 'Normal', 'Uniform'], 1, 'Counts of events in a fixed interval, happening independently at a steady rate, are Poisson.'],
    ['For a normal distribution, about what share lies within 2 SD of the mean?', ['68%', '95%', '99.7%', '50%'], 1, 'The empirical rule: 68%, 95% and 99.7% within 1, 2 and 3 SD.'],
    ['A binomial has n = 10 and p = 0.5. What is its mean?', ['0.5', '5', '10', '2.5'], 1, 'The mean of a binomial is n × p = 10 × 0.5 = 5.'],
    ['The waiting time between Poisson arrivals follows which distribution?', ['Poisson', 'Exponential', 'Binomial', 'Geometric'], 1, 'Poisson counts the events; Exponential measures the time between them.'],
    ['You draw 5 cards without replacement and count the aces. Which distribution?', ['Binomial', 'Hypergeometric', 'Poisson', 'Bernoulli'], 1, 'Without replacement the chance changes after every draw, so it is hypergeometric, not binomial.'],
  ];
  Q['part-04-sampling'] = [
    ['A population has SD 10. What is the standard error of the mean for n = 25?', ['10', '2', '0.4', '5'], 1, 'SE = σ / √n = 10 / 5 = 2.'],
    ['What does the central limit theorem say?', ['Every population is normal', 'The mean of a large sample is roughly normally distributed, whatever the population shape', 'Larger samples remove bias', 'The sample SD shrinks with n'], 1, 'Averaging smooths almost anything into a bell, and the spread shrinks like 1/√n.'],
    ['To halve the standard error, you need…', ['twice the data', 'four times the data', 'half the data', 'ten times the data'], 1, 'SE falls with √n, so halving it takes 4× the sample.'],
    ['Which reading of a 95% confidence interval is right?', ['There is a 95% chance the true mean is in this interval', 'If we repeated the study many times, about 95% of the intervals would contain the true mean', '95% of the data lies in the interval', 'The sample mean is right 95% of the time'], 1, 'The 95% belongs to the method. Any single interval either contains the truth or it does not.'],
    ['A website poll that readers choose to answer suffers mainly from…', ['measurement error', 'voluntary response bias', 'too small a sample', 'random error'], 1, 'People who choose to respond differ from those who do not. More responses do not fix it.'],
  ];
  Q['part-05-testing'] = [
    ['What is a p-value?', ['The probability that H0 is true', 'The chance of data this extreme or more, assuming H0 is true', 'The probability the result will replicate', 'The size of the effect'], 1, 'It is computed assuming H0. It is not the probability that H0 is true.'],
    ['A Type I error is…', ['failing to reject a false H0', 'rejecting a true H0', 'using the wrong test', 'a small sample'], 1, 'A false positive: you declare an effect that is not there. α sets how often that happens.'],
    ['Which test compares the means of three or more groups?', ['Paired t-test', 'ANOVA', 'Chi-square test of independence', 'Pearson correlation'], 1, 'ANOVA compares between-group to within-group variation in one test, instead of many t-tests.'],
    ['Two groups have clearly different SDs. Which t-test?', ["Student's (pooled)", "Welch's", 'Paired', 'One-sample'], 1, "Welch's does not assume equal variances. The book recommends it as the safe default."],
    ['You run 20 tests at α = 0.05 and none of the effects is real. How many false positives do you expect?', ['0', '1', '5', '20'], 1, '20 × 0.05 = 1. That is why multiple testing needs a correction.'],
  ];
  Q['part-06-regression'] = [
    ['R² = 0.81 means…', ['the slope is 0.81', '81% of the variation in y is explained by the model', 'the model is right 81% of the time', 'r = 0.81'], 1, 'R² is the share of variance explained. (For one predictor, r = ±0.9 here.)'],
    ['Least squares chooses the line that minimises…', ['the number of points off the line', 'the sum of squared residuals', 'the largest residual', 'the sum of residuals'], 1, 'Squaring stops positive and negative residuals cancelling and punishes big misses.'],
    ['A residual plot fans out like a funnel. What is wrong?', ['Nothing', 'Heteroscedasticity: the spread of errors is not constant', 'Multicollinearity', 'Too few points'], 1, 'Unequal error spread breaks the constant-variance assumption, so standard errors are off.'],
    ['Ice cream sales and drownings rise together. The best explanation?', ['Ice cream causes drowning', 'A confounder: hot weather drives both', 'Pure chance', 'Measurement error'], 1, 'Correlation is not causation. A third variable often drives both.'],
    ['The outcome is churn: yes or no. Which model?', ['Linear regression', 'Logistic regression', 'ANOVA', 'Poisson regression'], 1, 'Logistic regression models the probability of a yes and keeps predictions between 0 and 1.'],
  ];
  Q['part-07-practical'] = [
    ['What is the breakdown point of the median?', ['0%', '10%', '50%', '100%'], 2, 'Up to half the data can be corrupted before the median can be dragged anywhere. The mean breaks with one value.'],
    ['The rank-based alternative to the two-sample t-test is…', ['Wilcoxon signed-rank', 'Mann-Whitney U', 'Kruskal-Wallis', 'Chi-square'], 1, 'Mann-Whitney compares two independent groups using ranks, so outliers and skew matter less.'],
    ['A bootstrap resample is drawn…', ['without replacement, half the size', 'with replacement, the same size as the sample', 'from a normal distribution', 'from the population'], 1, 'Resampling your own data with replacement mimics drawing new samples from the population.'],
    ['How should you split time-ordered data into train and test?', ['Randomly', 'By time: train on the past, test on the future', 'By alternating rows', 'It does not matter'], 1, 'Rows of a time series are not independent. A random split leaks the future into training.'],
    ['Churn is 10% with a discount and 20% without. What is the relative risk?', ['0.1', '0.5', '2', '10'], 1, 'Relative risk = 10% / 20% = 0.5: the discount halves the risk.'],
  ];
})();
