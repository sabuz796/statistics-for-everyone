// The guide's eight mermaid diagrams, in the order they appear, as site components.
const j = (v) => JSON.stringify(v);

export const diagrams = [
  {
    // 0.2 the data science loop
    mdx: `<Flow caption="The data science loop, and the part of this course that powers each step." steps={${j([
      { title: 'Collect', note: 'Sampling and bias (Part 4)' },
      { title: 'Describe', note: 'Averages, spread, charts (Part 1)' },
      { title: 'Model', note: 'Probability, distributions, regression (Parts 2, 3, 6)' },
      { title: 'Decide', note: 'Tests, confidence intervals, A/B tests (Parts 4, 5)' },
    ])}} />`,
  },
  {
    // 0.5 variable types
    mdx: `<Tree caption="Every column is one of four kinds." root={${j({
      label: 'Data',
      children: [
        { label: 'Categorical', note: 'labels', children: [
          { label: 'Nominal', note: 'no order: city, blood group, payment method' },
          { label: 'Ordinal', note: 'has an order: 1 to 5 stars, small, medium, large' },
        ] },
        { label: 'Numerical', note: 'quantities', children: [
          { label: 'Discrete', note: 'you count it: items in an order = 3' },
          { label: 'Continuous', note: 'you measure it: delivery time = 27.4 min' },
        ] },
      ],
    })}} />`,
  },
  {
    // 2.4 drawing two balls without putting back
    mdx: `<Tree caption="Two draws from a bag of 3 red and 2 blue, without putting back. The four endings add up to 20/20." root={${j({
      label: 'Bag: 3 red, 2 blue',
      children: [
        { label: 'Left: 2 red, 2 blue', edge: 'red 3/5', children: [
          { label: 'Both red', edge: 'red 2/4', note: '3/5 × 2/4 = 6/20' },
          { label: 'Red, then blue', edge: 'blue 2/4', note: '6/20' },
        ] },
        { label: 'Left: 3 red, 1 blue', edge: 'blue 2/5', children: [
          { label: 'Blue, then red', edge: 'red 3/4', note: '6/20' },
          { label: 'Both blue', edge: 'blue 1/4', note: '2/20' },
        ] },
      ],
    })}} />`,
  },
  {
    // 3.4 choosing a distribution
    mdx: `<DecisionTree client:visible title="Which distribution fits?" start="count" nodes={${j({
      count: { q: 'Is the outcome a count?', options: [{ label: 'Yes', to: 'fixed' }, { label: 'No', to: 'wait' }] },
      fixed: { q: 'Successes out of a fixed number of tries?', options: [{ label: 'Yes', to: 'replace' }, { label: 'No', to: 'window' }] },
      replace: { q: 'Drawing without putting back, from a small group?', options: [{ label: 'Yes', to: 'hyper' }, { label: 'No', to: 'binom' }] },
      window: { q: 'Events in a time window, with no upper limit?', options: [{ label: 'Yes', to: 'poisson' }, { label: 'No, tries until the first success', to: 'geom' }] },
      wait: { q: 'A waiting time until an event?', options: [{ label: 'Yes', to: 'expo' }, { label: 'No', to: 'rate' }] },
      rate: { q: 'A rate or share between 0 and 1?', options: [{ label: 'Yes', to: 'beta' }, { label: 'No', to: 'bell' }] },
      bell: { q: 'Roughly symmetric, bell shaped?', options: [{ label: 'Yes', to: 'normal' }, { label: 'No, positive with a long right tail', to: 'lognormal' }] },
      hyper: { result: 'Hypergeometric', note: 'Defective items in a small batch you inspect without putting back.' },
      binom: { result: 'Binomial', note: 'How many of 20 customers reorder.' },
      poisson: { result: 'Poisson', note: 'Orders arriving between 8 and 9 pm.' },
      geom: { result: 'Geometric', note: 'How many calls until the first customer says yes.' },
      expo: { result: 'Exponential', note: 'Minutes until the next order arrives.' },
      beta: { result: 'Beta', note: 'Uncertainty about a conversion rate.' },
      normal: { result: 'Normal', note: 'Heights, measurement errors, averages of many things.' },
      lognormal: { result: 'Log-normal', note: 'Order values, incomes, delivery times with a long tail.' },
    })}} />`,
  },
  {
    // 4.1 population and sample
    mdx: `<Flow loop caption="Pick fairly, estimate, and always attach an error bar on the way back." steps={${j([
      { title: 'Population', note: 'All 2 million customers. The true mean μ is unknown.' },
      { title: 'Sample', note: '400 surveyed. Their mean x̄ is what you can compute.' },
    ])}} />`,
  },
  {
    // 6.9 cross-validation
    mdx: `<Flow caption="Five-fold cross-validation: every block is the test set exactly once." steps={${j([
      { title: 'Split', note: 'Cut the training data into 5 blocks.' },
      { title: 'Rotate', note: 'Round 1 tests on block 1 and trains on blocks 2 to 5. Rounds 2 to 5 do the same with the next block.' },
      { title: 'Average', note: 'The mean of the 5 test scores is an honest estimate for new data.' },
    ])}} />`,
  },
  {
    // 8 the project plan
    mdx: `<Flow caption="The project, part by part." steps={${j([
      { title: 'Describe', note: 'Part 1' },
      { title: 'Test what is real', note: 'Parts 4 and 5' },
      { title: 'Model the risk', note: 'Part 6' },
      { title: 'Decide with expected value', note: 'Part 2' },
      { title: 'Confirm with an A/B test', note: 'Part 5' },
    ])}} />`,
  },
  {
    // Appendix B which test
    mdx: `<DecisionTree client:visible title="Which test do I use?" start="what" nodes={${j({
      what: { q: 'What are you comparing?', options: [
        { label: 'One average against a target', to: 'one' },
        { label: 'Two averages', to: 'two' },
        { label: 'Three or more averages', to: 'anova' },
        { label: 'Counts in categories', to: 'counts' },
        { label: 'A relationship between two columns', to: 'rel' },
        { label: 'Not sure, or the data is nasty', to: 'boot' },
      ] },
      two: { q: 'Are the same subjects measured twice?', options: [{ label: 'No, two separate groups', to: 'welch' }, { label: 'Yes, before and after', to: 'paired' }] },
      counts: { q: 'Is every expected count at least 5?', options: [{ label: 'Yes', to: 'chi' }, { label: 'No', to: 'fisher' }] },
      rel: { q: 'A straight-line pattern with no wild outliers?', options: [{ label: 'Yes', to: 'pearson' }, { label: 'No', to: 'spearman' }] },
      one: { result: 'One-sample t-test', note: 'Is our mean delivery time different from the promised 30 minutes?' },
      welch: { result: "Welch's t-test", note: 'Does the new button change average order value?' },
      paired: { result: 'Paired t-test', note: 'Did the same riders get faster after training?' },
      anova: { result: 'ANOVA, then Tukey', note: 'Do three cities have different average delivery times?' },
      chi: { result: 'Chi-square test', note: 'Is payment method related to city?' },
      fisher: { result: "Fisher's exact test", note: 'The same question with small counts.' },
      pearson: { result: 'Pearson r', note: 'Distance and delivery time.' },
      spearman: { result: 'Spearman ρ', note: 'Ranks: curved patterns or outliers.' },
      boot: { result: 'Bootstrap or permutation test', note: 'Let the data simulate chance for you.' },
    })}} />`,
  },
];
