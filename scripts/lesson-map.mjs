// Which headings of statistics-for-everyone.md become which lesson.
// `from` lists the guide's `###` headings (matched by prefix) that make up one lesson.
// `playground` names the React island inserted after the lesson's real-life example.

export const parts = [
  { id: 'start', number: null, title: 'Before we start', short: 'Start here', blurb: 'What you already know, and the delivery app that runs through every lesson.' },
  { id: 'part-0', number: 0, title: 'What statistics is', short: 'Foundations', heading: 'Part 0', blurb: 'Deciding things when you are not sure, and the words you need first.' },
  { id: 'part-1', number: 1, title: 'Describing data', short: 'Describing data', heading: 'Part 1', blurb: 'Centres, spreads, box plots, z-scores and correlation.' },
  { id: 'part-2', number: 2, title: 'Probability', short: 'Probability', heading: 'Part 2', blurb: 'The maths of maybe: rules, conditional probability and Bayes.' },
  { id: 'part-3', number: 3, title: 'Distributions', short: 'Distributions', heading: 'Part 3', blurb: 'The shapes data likes to make, and how to pick one.' },
  { id: 'part-4', number: 4, title: 'Sampling and estimation', short: 'Sampling', heading: 'Part 4', blurb: 'Guessing big from small, with honest error bars.' },
  { id: 'part-5', number: 5, title: 'Hypothesis testing', short: 'Testing', heading: 'Part 5', blurb: 'Is it real, or is it luck? p-values, t-tests and their traps.' },
  { id: 'part-6', number: 6, title: 'Regression', short: 'Regression', heading: 'Part 6', blurb: 'Drawing the line, and knowing when it lies.' },
  { id: 'part-7', number: 7, title: 'When real data misbehaves', short: 'Messy data', heading: 'Part 7', blurb: 'Skew, outliers, time order and the bootstrap.' },
  { id: 'part-8', number: 8, title: 'One whole project', short: 'Project', heading: 'Part 8', blurb: 'Everything at once: should QuickBite pay to keep customers?' },
  { id: 'reference', number: null, title: 'Reference', short: 'Reference', heading: 'Appendices', blurb: 'Formula sheet, cheat tables, practice, glossary and the top mistakes.' },
];

// difficulty: beginner | intermediate | advanced
export const lessons = [
  { slug: 'meet-quickbite', part: 'start', title: 'Meet QuickBite', from: ['You already do statistics', 'How each idea is taught', 'Meet QuickBite', 'What you need'], difficulty: 'beginner' },

  { slug: 'what-is-statistics', part: 'part-0', n: '0.1', title: 'Deciding when you are not sure', from: ['0.1'], difficulty: 'beginner' },
  { slug: 'why-data-science-needs-it', part: 'part-0', n: '0.2', title: 'Why data science needs statistics', from: ['0.2'], difficulty: 'beginner' },
  { slug: 'two-branches', part: 'part-0', n: '0.3', title: 'Descriptive and inferential', from: ['0.3'], difficulty: 'beginner' },
  { slug: 'seven-words', part: 'part-0', n: '0.4', title: 'Seven words to learn first', from: ['0.4'], difficulty: 'beginner' },
  { slug: 'variable-types', part: 'part-0', n: '0.5', title: 'Types of variables', from: ['0.5'], difficulty: 'beginner' },
  { slug: 'measurement-scales', part: 'part-0', n: '0.6', title: 'The four measurement scales', from: ['0.6'], difficulty: 'beginner' },
  { slug: 'part-0-review', part: 'part-0', title: 'Part 0 review', from: ['✅ Part 0 takeaway', '🧠 Test yourself'], difficulty: 'beginner', review: true },

  { slug: 'mean-median-mode', part: 'part-1', n: '1.1', title: 'Mean, median and mode', from: ['1.1'], difficulty: 'beginner', playground: 'MeanMedian' },
  { slug: 'spread', part: 'part-1', n: '1.2', title: 'Spread, variance and SD', from: ['1.2'], difficulty: 'beginner', playground: 'Spread' },
  { slug: 'percentiles-iqr', part: 'part-1', n: '1.3', title: 'Percentiles, quartiles and IQR', from: ['1.3'], difficulty: 'beginner' },
  { slug: 'skew', part: 'part-1', n: '1.4', title: 'Skew', from: ['1.4'], difficulty: 'beginner' },
  { slug: 'box-plot', part: 'part-1', n: '1.5', title: 'The box plot', from: ['1.5'], difficulty: 'beginner', playground: 'BoxPlot' },
  { slug: 'z-scores', part: 'part-1', n: '1.6', title: 'Z-scores', from: ['1.6'], difficulty: 'beginner', playground: 'ZScore' },
  { slug: 'correlation', part: 'part-1', n: '1.7', title: 'Correlation', from: ['1.7'], difficulty: 'intermediate', playground: 'Correlation' },
  { slug: 'part-1-review', part: 'part-1', title: 'Part 1 review', from: ['1.8', '🧠 Test yourself (Part 1)'], difficulty: 'beginner', review: true },

  { slug: 'what-is-probability', part: 'part-2', n: '2.1', title: 'What probability means', from: ['2.1'], difficulty: 'beginner' },
  { slug: 'probability-rules', part: 'part-2', n: '2.2', title: 'The rules of probability', from: ['2.2'], difficulty: 'beginner' },
  { slug: 'counting', part: 'part-2', n: '2.3', title: 'Permutations and combinations', from: ['2.3'], difficulty: 'intermediate' },
  { slug: 'conditional-probability', part: 'part-2', n: '2.4', title: 'Conditional probability', from: ['2.4'], difficulty: 'intermediate' },
  { slug: 'bayes-theorem', part: 'part-2', n: '2.5', title: "Bayes' theorem", from: ['2.5'], difficulty: 'intermediate', playground: 'Bayes' },
  { slug: 'independence', part: 'part-2', n: '2.6', title: 'Independence', from: ['2.6'], difficulty: 'intermediate' },
  { slug: 'expected-value', part: 'part-2', n: '2.7', title: 'Expected value', from: ['2.7'], difficulty: 'beginner' },
  { slug: 'probability-traps', part: 'part-2', n: '2.8', title: 'Common probability traps', from: ['2.8'], difficulty: 'beginner' },
  { slug: 'part-2-review', part: 'part-2', title: 'Part 2 review', from: ['🧠 Test yourself (Part 2)'], difficulty: 'intermediate', review: true },

  { slug: 'what-is-a-distribution', part: 'part-3', n: '3.1', title: 'What a distribution is', from: ['3.1'], difficulty: 'beginner' },
  { slug: 'discrete-distributions', part: 'part-3', n: '3.2', title: 'Discrete distributions', from: ['3.2'], difficulty: 'intermediate', playground: 'Binomial' },
  { slug: 'continuous-distributions', part: 'part-3', n: '3.3', title: 'Continuous distributions', from: ['3.3'], difficulty: 'intermediate', playground: 'Normal' },
  { slug: 'choosing-a-distribution', part: 'part-3', n: '3.4', title: 'Choosing a distribution', from: ['3.4'], difficulty: 'intermediate' },
  { slug: 'scipy-functions', part: 'part-3', n: '3.5', title: 'The five scipy functions', from: ['3.5'], difficulty: 'intermediate' },
  { slug: 'part-3-review', part: 'part-3', title: 'Part 3 review', from: ['✅ Part 3 takeaway', '🧠 Test yourself (Part 3)'], difficulty: 'intermediate', review: true },

  { slug: 'population-vs-sample', part: 'part-4', n: '4.1', title: 'Population and sample', from: ['4.1'], difficulty: 'beginner' },
  { slug: 'sampling-methods', part: 'part-4', n: '4.2', title: 'Sampling methods', from: ['4.2'], difficulty: 'beginner' },
  { slug: 'bias', part: 'part-4', n: '4.3', title: 'Bias and missing data', from: ['4.3'], difficulty: 'intermediate' },
  { slug: 'central-limit-theorem', part: 'part-4', n: '4.4', title: 'The central limit theorem', from: ['4.4'], difficulty: 'intermediate', playground: 'CLT' },
  { slug: 'sd-vs-se', part: 'part-4', n: '4.5', title: 'SD and SE', from: ['4.5'], difficulty: 'intermediate' },
  { slug: 'point-vs-interval', part: 'part-4', n: '4.6', title: 'Point and interval estimates', from: ['4.6'], difficulty: 'intermediate' },
  { slug: 'confidence-intervals', part: 'part-4', n: '4.7', title: 'Confidence intervals', from: ['4.7'], difficulty: 'intermediate', playground: 'ConfidenceInterval' },
  { slug: 'part-4-review', part: 'part-4', title: 'Part 4 review', from: ['🧠 Test yourself (Part 4)'], difficulty: 'intermediate', review: true },

  { slug: 'courtroom-logic', part: 'part-5', n: '5.1', title: 'The courtroom logic', from: ['5.1'], difficulty: 'beginner' },
  { slug: 'two-hypotheses', part: 'part-5', n: '5.2', title: 'The two hypotheses', from: ['5.2'], difficulty: 'beginner' },
  { slug: 'type-1-type-2', part: 'part-5', n: '5.3', title: 'Two kinds of mistakes', from: ['5.3'], difficulty: 'intermediate' },
  { slug: 'power', part: 'part-5', n: '5.4', title: 'Power and sample size', from: ['5.4'], difficulty: 'advanced' },
  { slug: 'p-value', part: 'part-5', n: '5.5', title: 'The p-value', from: ['5.5'], difficulty: 'intermediate', playground: 'PValue' },
  { slug: 'five-step-recipe', part: 'part-5', n: '5.6', title: 'The five-step recipe', from: ['5.6'], difficulty: 'intermediate' },
  { slug: 't-tests', part: 'part-5', n: '5.7', title: 't-tests', from: ['5.7'], difficulty: 'intermediate' },
  { slug: 'chi-square', part: 'part-5', n: '5.8', title: 'The chi-square test', from: ['5.8'], difficulty: 'intermediate' },
  { slug: 'anova', part: 'part-5', n: '5.9', title: 'ANOVA', from: ['5.9'], difficulty: 'advanced' },
  { slug: 'testing-correlation', part: 'part-5', n: '5.10', title: 'Testing a correlation', from: ['5.10'], difficulty: 'intermediate' },
  { slug: 'multiple-testing', part: 'part-5', n: '5.11', title: 'Multiple testing and p-hacking', from: ['5.11'], difficulty: 'advanced' },
  { slug: 'part-5-review', part: 'part-5', title: 'Part 5 review', from: ['5.12', '🧠 Test yourself (Part 5)'], difficulty: 'intermediate', review: true },

  { slug: 'regression-idea', part: 'part-6', n: '6.1', title: 'The idea of regression', from: ['6.1'], difficulty: 'beginner' },
  { slug: 'least-squares', part: 'part-6', n: '6.2', title: 'Least squares', from: ['6.2'], difficulty: 'intermediate', playground: 'Regression' },
  { slug: 'r-squared', part: 'part-6', n: '6.3', title: 'R squared', from: ['6.3'], difficulty: 'intermediate' },
  { slug: 'residual-plots', part: 'part-6', n: '6.4', title: 'Residual plots', from: ['6.4'], difficulty: 'intermediate' },
  { slug: 'leverage-influence', part: 'part-6', n: '6.5', title: 'Leverage and influence', from: ['6.5'], difficulty: 'advanced' },
  { slug: 'regression-assumptions', part: 'part-6', n: '6.6', title: 'The four assumptions', from: ['6.6'], difficulty: 'intermediate' },
  { slug: 'correlation-not-causation', part: 'part-6', n: '6.7', title: 'Correlation is not causation', from: ['6.7'], difficulty: 'intermediate' },
  { slug: 'multiple-regression', part: 'part-6', n: '6.8', title: 'Multiple regression', from: ['6.8'], difficulty: 'advanced' },
  { slug: 'overfitting', part: 'part-6', n: '6.9', title: 'Overfitting and underfitting', from: ['6.9'], difficulty: 'intermediate' },
  { slug: 'logistic-regression', part: 'part-6', n: '6.10', title: 'Logistic regression', from: ['6.10'], difficulty: 'advanced' },
  { slug: 'part-6-review', part: 'part-6', title: 'Part 6 review', from: ['🧠 Test yourself (Part 6)'], difficulty: 'intermediate', review: true },

  { slug: 'log-transform', part: 'part-7', n: '7.1', title: 'The log transform', from: ['7.1'], difficulty: 'intermediate' },
  { slug: 'rank-tests', part: 'part-7', n: '7.2', title: 'Rank-based tests', from: ['7.2'], difficulty: 'advanced' },
  { slug: 'robust-statistics', part: 'part-7', n: '7.3', title: 'Robust statistics', from: ['7.3'], difficulty: 'advanced' },
  { slug: 'risk-and-odds', part: 'part-7', n: '7.4', title: 'Risk, odds and honest reporting', from: ['7.4'], difficulty: 'advanced' },
  { slug: 'time-series', part: 'part-7', n: '7.5', title: 'Time series', from: ['7.5'], difficulty: 'advanced' },
  { slug: 'bootstrap', part: 'part-7', n: '7.6', title: 'The bootstrap', from: ['7.6'], difficulty: 'advanced' },
  { slug: 'part-7-review', part: 'part-7', title: 'Part 7 review', from: ['🧠 Test yourself (Part 7)'], difficulty: 'advanced', review: true },

  { slug: 'churn-project', part: 'part-8', title: 'Should QuickBite pay to keep customers?', from: ['The plan', 'The code', 'What we found', '🎤 How to defend', '§You Made It'], difficulty: 'advanced' },

  { slug: 'formula-sheet', part: 'reference', title: 'Formula sheet', from: ['A. Formula Sheet'], difficulty: 'intermediate', reference: true },
  { slug: 'cheat-tables', part: 'reference', title: 'Which tool do I use?', from: ['B. Which Tool'], difficulty: 'intermediate', reference: true },
  { slug: 'practice-questions', part: 'reference', title: 'Mixed practice questions', from: ['C. Mixed Practice'], difficulty: 'intermediate', reference: true },
  { slug: 'glossary', part: 'reference', title: 'Glossary in plain English', from: ['D. Glossary'], difficulty: 'beginner', reference: true },
  { slug: 'top-20-mistakes', part: 'reference', title: 'The top 20 mistakes', from: ['E. The Top 20'], difficulty: 'intermediate', reference: true },
];

// Topics the guide does not teach yet. Listed honestly as coming soon, never linked.
export const upcoming = [
  { slug: 'bayesian-ab-testing', part: 'part-5', title: 'Bayesian A/B testing', difficulty: 'advanced', summary: 'Posterior probabilities instead of p-values for experiments.' },
  { slug: 'experimental-design', part: 'part-4', title: 'Designing experiments', difficulty: 'intermediate', summary: 'Randomisation, blocking and stratification before any data arrives.' },
  { slug: 'survival-analysis', part: 'part-7', title: 'Survival analysis', difficulty: 'advanced', summary: 'Time until an event, when some customers have not churned yet.' },
  { slug: 'causal-diagrams', part: 'part-6', title: 'Causal diagrams', difficulty: 'advanced', summary: 'Drawing what causes what, so you know what to control for.' },
  { slug: 'mixed-models', part: 'part-6', title: 'Mixed-effects models', difficulty: 'advanced', summary: 'Regression when rows come in groups, like orders per city.' },
];
