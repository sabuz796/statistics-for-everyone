# 🤝 Contributing to Statistics for Everyone

Thank you for wanting to help! 💙 This course exists to help people get over their fear of statistics, and every fix makes it a little easier for the next person.

**You don't need to be an expert.** Some of the most useful contributions come from beginners: "I didn't understand this sentence" is a real bug report.

---

## 📚 Contents

- [💡 Ways to help](#-ways-to-help)
- [🛡️ The privacy rule](#️-the-privacy-rule)
- [💬 Be kind](#-be-kind)
- [🧭 Your first contribution, step by step](#-your-first-contribution-step-by-step)
- [✍️ Writing lessons](#️-writing-lessons)
- [✅ Writing quiz questions](#-writing-quiz-questions)
- [🎛️ Building playgrounds](#️-building-playgrounds)
- [🎨 Design rules](#-design-rules)
- [📋 Pull request checklist](#-pull-request-checklist)
- [🐛 Reporting a bug](#-reporting-a-bug)
- [📄 License of your contribution](#-license-of-your-contribution)

---

## 💡 Ways to help

| | Contribution | Skill needed |
|---|---|---|
| 🔤 | Fix a typo or a broken link | None |
| 🤔 | Tell us which explanation confused you | None, just [open an issue](https://github.com/stats-for-everyone/stats-for-everyone.github.io/issues) |
| ✍️ | Rewrite a paragraph to be clearer | Writing |
| 🧮 | Check a number or formula | Some statistics |
| ✅ | Add or improve quiz questions | Writing, basic Python |
| 🎛️ | Build a new playground | React and TypeScript |
| 🐛 | Fix a bug or improve accessibility | Web development |
| 📝 | Write a "coming soon" topic | Statistics and writing |

Not sure where to start? Pick any lesson you found hard and make one paragraph of it clearer.

---

## 🛡️ The privacy rule

This rule is not negotiable. The course is free, needs no account and collects **nothing** about its learners. Pull requests that do any of the following will be closed:

- 🚫 Add analytics, telemetry, tracking pixels, heatmaps or session recording, even "anonymous" ones
- 🚫 Set cookies
- 🚫 Add ads, sponsored content or affiliate links
- 🚫 Send any learner data to a server, including progress, quiz answers or what someone clicked
- 🚫 Add a third-party script, widget or embed (chat bubbles, social buttons, comment systems, video embeds that track)
- 🚫 Require an account, email address or sign-in for any part of the course

Progress stays in the learner's own browser (`localStorage`), and that's where it must stay. If your feature seems to need a server, open an issue to discuss it first. There's usually a way to do it locally.

Fonts, icons and libraries are bundled into the site, never loaded from a CDN. If you add a font, it must have an open licence (such as the SIL Open Font License) that allows it to live in a public repository.

---

## 💬 Be kind

- Be patient and welcoming, especially with beginners.
- Critique the work, never the person.
- Assume good intent.
- No harassment, insults or discrimination of any kind.

Maintainers may remove comments, or block people, who don't follow this.

---

## 🧭 Your first contribution, step by step

New to GitHub? This is the whole process.

### 1. 🍴 Fork the project

On the GitHub page, click **Fork** (top right). This makes your own copy.

### 2. 📥 Download your copy

Replace `YOUR-USERNAME` with your GitHub username:

```bash
git clone https://github.com/YOUR-USERNAME/stats-for-everyone.github.io.git
```

```bash
cd stats-for-everyone.github.io
```

```bash
npm install
```

You need Node.js 22.23 or newer. The [README](README.md#-run-it-on-your-own-computer) explains how to install it.

### 3. 🌿 Make a branch

A branch keeps your change separate. Give it a short name that says what it does:

```bash
git checkout -b fix-median-typo
```

### 4. ✏️ Make your change

Start the site so you can see the change as you work:

```bash
npm run dev
```

Then open <http://localhost:4321>.

> 🟢 **Only fixing a typo?** You can skip all of this: open the file on GitHub, click the ✏️ pencil icon, make the fix and click **Propose changes**.

### 5. 🔍 Check your work

```bash
npm run check
```

```bash
npm test
```

```bash
npm run build
```

All three should finish with **0 errors** (and the tests with **0 failed**).

### 6. 💾 Save and send

```bash
git add .
```

```bash
git commit -m "Fix typo in the median lesson"
```

```bash
git push origin fix-median-typo
```

On GitHub, a **Compare & pull request** button appears. Click it, describe what you changed and why, and submit. 🎉

---

## ✍️ Writing lessons

### The golden rule: edit the guide, not the lesson files

All lesson text comes from **`statistics-for-everyone.md`**. The files in `src/content/lessons/` are **generated**, so any edit you make there is wiped out the next time someone rebuilds.

1. Edit `statistics-for-everyone.md`.
2. Rebuild the lessons:

   ```bash
   node scripts/build-lessons.mjs
   ```

3. Check the page in your browser.
4. Commit **both** the guide and the regenerated files.

To add, rename or move a lesson, change `scripts/lesson-map.mjs`, which says which headings of the guide become which lesson.

### Style guide

| Do ✅ | Don't ❌ |
|---|---|
| Write the way you'd explain it to a friend | Use jargon before you've explained it |
| Give the example first and the formula last | Open with a wall of symbols |
| Use QuickBite (deliveries, riders, orders, cities) | Switch to a new example for every lesson |
| Read each symbol aloud ("x̄, read *x-bar*, is the mean") | Assume people know Greek letters |
| Keep sentences short | Write paragraphs longer than five lines |
| Be calm and encouraging | Say "obviously", "simply" or "it's easy" |
| Use curly quotes and apostrophes (“ ” ’) | Use straight quotes in body text |
| Use British or American spelling consistently within a lesson | Mix them in one paragraph |

Headings carry no emoji. The build strips them anyway.

### Accuracy

- 🧮 **Every number must be correct.** If you change a dataset, recompute everything that depends on it.
- 🐍 **Run every Python snippet** you add or change, and paste its real output. Install the libraries with `pip install -r requirements.txt`, then run `python3 scripts/check-examples.py`; CI runs it on every pull request too.
- 📏 Sample variance and standard deviation divide by **n − 1**.
- 🚫 Never invent statistics, studies or quotes. If you cite a real fact, link the source.

---

## ✅ Writing quiz questions

Quizzes live in `scripts/quizzes/` as small Python files, grouped by part. Each one writes a JSON file into `src/content/quizzes/`.

```python
lesson('mean-median-mode',
  'One-sentence summary of the lesson.',
  ['Key point one.', 'Key point two.', 'Key point three.'],   # 1 to 4 points
  q('A rider gets lost and one delivery takes 95 minutes. Which average barely moves?',
    ('The mean', 'Not quite. The mean adds up every value, so one huge delivery drags it up.'),
    ('*The median', 'Right. The median only cares about the middle value, so one extreme delivery hardly moves it.'),
    ('The total', 'The total is not an average, and it jumps by the whole extra time.'),
  ),
)
```

Then regenerate the JSON (only Python's standard library is needed):

```bash
python3 scripts/quizzes/part0_1.py
```

**Rules for good questions**

- ⭐ Mark **exactly one** correct option with a leading `*`. The script refuses anything else.
- 💬 **Every option needs a "why"**, including the wrong ones. The explanation is where the learning happens.
- 🎯 Wrong options should be **mistakes real people make**, not silly jokes.
- 🧭 A wrong answer's "why" should point to what to reread.
- 📏 Two or three questions per lesson is plenty.
- 🙅 No trick questions, and no "all of the above".

---

## 🎛️ Building playgrounds

Playgrounds live in `src/components/playgrounds/`. Copy a small one, such as `MeanMedian.tsx`, as your starting point.

**Every playground must:**

- 🧱 Use the shared `Frame`, `Readout`, `Slider` and `Seg` components from `Frame.tsx`.
- ⌨️ **Work with the keyboard alone.** Every draggable thing needs a role, a label and arrow-key support (see `DotLine.tsx`).
- 🔢 Do its maths in `src/lib/stats.ts`, and add a check for any new formula to `src/lib/lib.test.ts`.
- 🎲 Use the seeded random number generator (`rng`) so simulations can be repeated.
- 🧘 Respect `prefers-reduced-motion`.
- 📱 Fit a 375px-wide phone without scrolling sideways.
- 🌙 Look right in both light and dark mode.
- 🔌 **Make no network requests** (see [the privacy rule](#️-the-privacy-rule)).

To place a new playground in a lesson, set the lesson's `playground` field in `scripts/lesson-map.mjs` to the component's file name (for example `playground: 'MeanMedian'`) and rebuild. The build script imports it and puts it after the lesson's real-life example.

---

## 🎨 Design rules

The site has a calm, consistent look. Please keep it that way:

- 🎨 **Colours and fonts come from tokens** in `src/styles/tokens.css`. Never hard-code a colour like `#ff6600`.
- 🟠 The coral accent is kept for links, focus rings, the "Done" state and the one data series a chart is about.
- 🔘 One filled primary button per page.
- 🎯 Every button and link needs a visible `:focus-visible` style.
- 🏃 Animate only `transform` and `opacity`. Never use `transition: all`.
- 🔠 No ALL-CAPS labels and no emoji as icons in the interface. Use [Lucide](https://lucide.dev/) icons.
- 🙅 No made-up numbers, testimonials or logos anywhere on the site.

---

## 📋 Pull request checklist

Copy this into your pull request description:

```markdown
- [ ] I edited `statistics-for-everyone.md` (not the generated lesson files) and ran `node scripts/build-lessons.mjs`
- [ ] Every number and formula I touched is correct, and I ran any Python I changed
- [ ] `npm run check`, `npm test` and `npm run build` all pass
- [ ] I checked the page in light mode, dark mode and on a narrow phone screen
- [ ] Everything I added works with the keyboard
- [ ] I added no tracking, cookies, third-party scripts or network requests
```

**Commit messages** should say what the change does, in a short sentence starting with a verb: `Fix the IQR example`, `Add a quiz question on outliers`, `Make the Bayes chart readable on phones`.

Keep each pull request to **one topic**. Two small pull requests get reviewed much faster than one big one.

---

## 🐛 Reporting a bug

[Open an issue](https://github.com/stats-for-everyone/stats-for-everyone.github.io/issues) and include:

1. 📍 **Where**: the page address, such as `/topics/z-scores`.
2. 🔁 **Steps**: what you clicked or typed.
3. 🤷 **What happened**, and what you expected instead.
4. 💻 **Your setup**: browser, device, light or dark mode.
5. 📸 A screenshot, if it helps.

Found a maths mistake? Quote the sentence and say what you think the right answer is. That's one of the most valuable reports you can send.

---

## 📄 License of your contribution

By contributing, you agree that your work is released under the project's [MIT License](LICENSE), the same as everything else here, so that the course stays free for everyone, forever.

<p align="center">Thank you for helping people get over their fear of statistics. 💙</p>
