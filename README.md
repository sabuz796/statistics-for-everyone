# 📊 Statistics for Everyone

> **Statistics isn't scary. You just haven't learned it the right way.**

A free, open-source course that teaches statistics with plain words, one running story, and charts you can drag. There's no account to make, nothing to pay for, and nobody watching what you do.

You follow **QuickBite**, an invented food delivery app, from "what is a variable?" all the way to regression and A/B tests. Every idea comes with a real example first, and the formula comes last.

[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
![Free forever](https://img.shields.io/badge/price-free%20forever-blue)
![No tracking](https://img.shields.io/badge/tracking-none-brightgreen)

### 🌐 [Start learning now: stats-for-everyone.github.io](https://stats-for-everyone.github.io/)

Nothing to install, no sign-up. Open it and go.

---

## 📚 Contents

- [✨ What's inside](#-whats-inside)
- [🗺️ What you will learn](#️-what-you-will-learn)
- [🔒 Privacy](#-privacy)
- [🚀 Run it on your own computer](#-run-it-on-your-own-computer)
- [🧰 Useful commands](#-useful-commands)
- [🗂️ How the project is organised](#️-how-the-project-is-organised)
- [✏️ How the lessons are made](#️-how-the-lessons-are-made)
- [🌍 Put it online](#-put-it-online)
- [🩹 Troubleshooting](#-troubleshooting)
- [🤝 Contributing](#-contributing)
- [🛠️ Built with](#️-built-with)
- [📄 License](#-license)

---

## ✨ What's inside

| | |
|---|---|
| 📖 **75 lessons** | Short, calm and beginner-first. Each one runs: the idea, a QuickBite example, the formula with every symbol explained, then a quick check. |
| 🎛️ **12 playgrounds** | Drag dots, move sliders and run simulations: mean vs median, spread, box plots, z-scores, the normal curve, correlation, regression, Bayes, the binomial, the central limit theorem, confidence intervals and p-values. |
| ✅ **A quiz in every lesson** | Every answer explains itself, right or wrong, so a mistake teaches you something. |
| 🔥 **Gentle streaks** | Days in a row are counted but never punished. Miss a day and nothing is lost, and your best run is kept. |
| ⭐ **XP, levels and badges** | First Steps, Number Detective, Data Explorer, Sharp Eye, Steady Habit and Statistics Warrior. |
| 🎯 **Daily goal and weekly summary** | Pick 20, 40 or 60 XP a day and see your week at a glance. |
| 🔎 **Topic library** | Search and filter by part, level and what you have finished. |
| 🌙 **Dark mode** | Follows your system setting, or switch it yourself. |
| ♿ **Accessible** | Works with the keyboard, respects "reduce motion", and fits phones down to 375px wide. |

---

## 🗺️ What you will learn

| Part | Topic | In one line |
|---|---|---|
| 🚪 | Before we start | What you already know, and the delivery app that runs through everything |
| 0️⃣ | What statistics is | Deciding things when you can't be sure |
| 1️⃣ | Describing data | Centres, spreads, box plots, z-scores and correlation |
| 2️⃣ | Probability | The maths of maybe, including Bayes' theorem |
| 3️⃣ | Distributions | The shapes data likes to make |
| 4️⃣ | Sampling and estimation | Guessing big from small, honestly |
| 5️⃣ | Hypothesis testing | Is it real, or is it luck? |
| 6️⃣ | Regression | Drawing the line, and knowing when it lies |
| 7️⃣ | When real data misbehaves | Skew, outliers, time order and the bootstrap |
| 8️⃣ | One whole project | Everything at once on one real question |
| 📎 | Reference | Formula sheet, cheat tables, practice questions and a glossary |

You don't need any maths beyond school arithmetic. The Python snippets are optional.

---

## 🔒 Privacy

**This project collects no data about you. None.**

- 🚫 **No accounts.** There is nothing to sign up for.
- 🚫 **No analytics or tracking.** No Google Analytics, no pixels, no heatmaps, no "anonymous usage statistics".
- 🚫 **No cookies.**
- 🚫 **No ads.**
- 🚫 **No server that stores anything.** The site is plain static files. There is no database and no backend.
- 💸 **Free forever**, with no paid tier, trial or upsell.

### Where your progress lives

Your finished lessons, quiz scores, XP, badges and streak are saved **only in your own browser**, using a browser feature called `localStorage`. The site uses two keys:

| Key | What it holds |
|---|---|
| `sfe:progress:v1` | Lessons, quiz scores, XP, badges, days you learned and your daily goal |
| `sfe:mode` | Whether you picked light or dark mode |

That data never leaves your device. You control it from the **Progress** page:

- 💾 **Save to a file**: download your progress as a JSON file you can keep or move to another computer.
- 📂 **Load from a file**: restore it.
- 🗑️ **Reset progress**: delete it all.

Clearing your browser's site data deletes it too.

### Fonts

The two fonts, Geist and Geist Mono, are bundled with the site and served from the same place as every other file. Your browser makes **no requests to Google Fonts, font services or any other outside server**: not for fonts, not for scripts, not for anything.

### If someone else hosts it

When you visit a copy that someone has put online, their hosting company may keep normal server logs, as every website host does. That's up to the host, not this code. The code adds no tracking of its own.

> 🛡️ **A promise for contributors:** pull requests that add analytics, tracking, cookies, ads or third-party scripts will not be merged. See [CONTRIBUTING.md](CONTRIBUTING.md).

---

## 🚀 Run it on your own computer

> 💡 **Just want to learn? This is the easiest way:** open **[stats-for-everyone.github.io](https://stats-for-everyone.github.io/)** in any browser and start. Nothing to install. The steps below are only for people who want to change the code.

Never used a terminal before? That's fine. Follow these steps in order and copy each command exactly.

### Step 1: Install the two tools you need

| Tool | Why | Get it |
|---|---|---|
| 🟩 **Node.js 22.23 or newer** (any current LTS) | Runs the website on your computer | [nodejs.org](https://nodejs.org/), choose the **LTS** version |
| 🐙 **Git** (optional) | Downloads the project and keeps it up to date | [git-scm.com](https://git-scm.com/downloads) |

Node.js comes with **npm**, the tool that installs the project's building blocks.

### Step 2: Open a terminal

- 🍎 **Mac**: press `Cmd + Space`, type **Terminal**, press Enter.
- 🪟 **Windows**: press the Windows key, type **PowerShell**, press Enter.
- 🐧 **Linux**: press `Ctrl + Alt + T`.

Check that Node.js installed correctly:

```bash
node -v
```

You should see `v22.23.0` or higher (for example `v24.x.x`). If you see "command not found", reinstall Node.js and open a new terminal window.

### Step 3: Get the project

**Option A, with Git (recommended):**

```bash
git clone https://github.com/stats-for-everyone/stats-for-everyone.github.io.git
```

```bash
cd stats-for-everyone.github.io
```

**Option B, without Git:** on the GitHub page click the green **Code** button, then **Download ZIP**. Unzip it, then in your terminal type `cd ` (with a space) and drag the unzipped folder into the terminal window, then press Enter.

### Step 4: Install the building blocks

```bash
npm install
```

This takes a minute or two the first time. Warnings in yellow are normal. Red **errors** are not, so see [Troubleshooting](#-troubleshooting) if you get one.

### Step 5: Start the site

```bash
npm run dev
```

When you see a line like `Local: http://localhost:4321/`, open **<http://localhost:4321>** in your browser. 🎉

The site updates by itself while you edit files. To stop it, click the terminal and press `Ctrl + C`.

---

## 🧰 Useful commands

Run these from inside the project folder.

| Command | What it does |
|---|---|
| `npm install` | Installs everything the project needs (only once, or after updating) |
| `npm run dev` | Starts the site at <http://localhost:4321> and reloads on every change |
| `npm run build` | Builds the finished site into the `dist/` folder |
| `python3 scripts/check-examples.py` | Runs every Python example in the guide (needs `pip install -r requirements.txt`) |
| `npm run preview` | Shows the built `dist/` site, to check it before putting it online |
| `npm run check` | Checks the code for type errors |
| `npm test` | Runs the tests for the maths and the progress rules |
| `node scripts/build-lessons.mjs` | Rebuilds every lesson from `statistics-for-everyone.md` |

---

## 🗂️ How the project is organised

```text
📁 statistics-for-everyone/
├── 📄 statistics-for-everyone.md   ← the whole course in one file (the source of truth)
├── 📁 figures/                     ← the course's diagrams (SVG)
├── 📁 scripts/
│   ├── build-lessons.mjs           ← splits the guide into lesson pages
│   ├── lesson-map.mjs              ← which guide sections become which lesson
│   ├── diagrams.mjs                ← the flowcharts and decision trees
│   └── 📁 quizzes/                 ← the quiz questions, written in Python
├── 📁 public/                      ← files served as-is (favicon, textures)
└── 📁 src/
    ├── 📁 content/
    │   ├── 📁 lessons/             ← generated lesson pages (.mdx), don't edit by hand
    │   └── 📁 quizzes/             ← generated quiz files (.json)
    ├── 📁 components/
    │   ├── 📁 playgrounds/         ← the 12 interactive charts
    │   ├── 📁 lesson/              ← quiz and "lesson done" card
    │   ├── 📁 dashboard/           ← the Learn and Progress pages
    │   ├── 📁 library/             ← topic search and filters
    │   └── 📁 ui/                  ← navigation and footer
    ├── 📁 lib/
    │   ├── stats.ts                ← the maths (mean, median, normal curve…)
    │   └── progress.ts             ← XP, streaks and badges, saved in your browser
    ├── 📁 pages/                   ← one file per web address
    └── 📁 styles/                  ← colours, fonts and layout
```

### The pages

| Address | Page |
|---|---|
| `/` | 🏠 Home, with a playground you can try straight away |
| `/learn` | 📋 Your dashboard: next lesson, daily goal, streak, badges |
| `/topics` | 🔎 Every topic, with search and filters |
| `/topics/<lesson>` | 📖 One lesson, with its playground and quiz |
| `/progress` | 📈 XP, weekly chart, quiz history, save and reset |
| `/about` | ℹ️ Why the course exists and how it works |

---

## ✏️ How the lessons are made

The whole course lives in **one Markdown file**, `statistics-for-everyone.md`. You can read it on its own, on GitHub or in any text editor.

```text
statistics-for-everyone.md  ──►  node scripts/build-lessons.mjs  ──►  src/content/lessons/*.mdx  ──►  website
scripts/quizzes/*.py        ──►  python3 scripts/quizzes/partX.py  ──►  src/content/quizzes/*.json ──►  website
```

1. ✍️ Edit `statistics-for-everyone.md`.
2. 🔁 Run `node scripts/build-lessons.mjs` to rebuild the lessons.
3. 👀 Check the result at <http://localhost:4321>.

Quizzes are written in small Python files so they're easy to read and review. They use only Python's standard library, so there's nothing extra to install. The `requirements.txt` file is only for readers who want to run the guide's own Python examples.

---

## 🌍 Put it online

`npm run build` creates a `dist/` folder of plain HTML, CSS and JavaScript. No server, database or secret keys are needed.

### GitHub Pages (already set up)

The live site is published by `.github/workflows/deploy.yml` on every push to `main`. Because the repository is named `stats-for-everyone.github.io`, GitHub serves it at the root of **https://stats-for-everyone.github.io/**.

To publish your own fork:

1. On GitHub, open your repository's **Settings → Pages**.
2. Under **Source**, choose **GitHub Actions**.
3. Push to `main`. After a minute or two the site is live at `https://<your-username>.github.io/<repository-name>/`.

A fork with any other name lives under `/<repository-name>/`, so the workflow builds with `BASE_PATH=/<repository-name>` and every link gets that prefix automatically. To try that kind of build yourself:

```bash
BASE_PATH=/my-fork npm run build
```

### Other free hosts

**Netlify**, **Cloudflare Pages** and **Vercel** serve the site from the root of a domain, so no `BASE_PATH` is needed. Set the build command to `npm run build` and the publish folder to `dist`.

---

## 🩹 Troubleshooting

<details>
<summary>❌ <code>npm: command not found</code> or <code>node: command not found</code></summary>

Node.js isn't installed, or the terminal was opened before you installed it. Install the LTS version from [nodejs.org](https://nodejs.org/), then close and reopen the terminal.
</details>

<details>
<summary>❌ "Node.js v18 is not supported" or a similar version error</summary>

The project needs Node.js 22.23 or newer. Check with `node -v` and install the current LTS version.
</details>

<details>
<summary>❌ Port 4321 is already in use</summary>

Another copy is probably still running in a different terminal. Stop it with `Ctrl + C`, or start this one on another port:

```bash
npm run dev -- --port 4322
```
</details>

<details>
<summary>🖼️ Figures are missing on Windows</summary>

`public/figures` is a symbolic link to the `figures/` folder, and Git on Windows may save it as a plain text file. Turn on **Developer Mode** in Windows settings, then clone again with symlinks enabled:

```bash
git clone -c core.symlinks=true https://github.com/stats-for-everyone/stats-for-everyone.github.io.git
```

Or simply copy the `figures` folder into `public/`.
</details>

<details>
<summary>😕 My progress disappeared</summary>

Progress is stored only in the browser you used. A different browser, a private window or clearing site data will each show a fresh start. Use **Progress → Save to a file** to keep a backup.
</details>

<details>
<summary>🔧 Something else is broken</summary>

Delete `node_modules` and reinstall:

```bash
rm -rf node_modules && npm install
```

On Windows PowerShell, use `Remove-Item -Recurse -Force node_modules` and then `npm install`. Still stuck? [Open an issue](https://github.com/stats-for-everyone/stats-for-everyone.github.io/issues) with the full error message.
</details>

---

## 🤝 Contributing

Typo fixes, clearer explanations, new quiz questions, new playgrounds and bug reports are all welcome, and you don't need to be a statistician to help. If a sentence confused you, that's worth reporting too.

👉 Read **[CONTRIBUTING.md](CONTRIBUTING.md)** to get started.

---

## 🛠️ Built with

[Astro](https://astro.build/) · [React](https://react.dev/) · [TypeScript](https://www.typescriptlang.org/) · [Tailwind CSS](https://tailwindcss.com/) · [Motion](https://motion.dev/) · [Recharts](https://recharts.org/) · [D3](https://d3js.org/) · [KaTeX](https://katex.org/) · [MDX](https://mdxjs.com/) · [Lucide](https://lucide.dev/)

Type: [Geist and Geist Mono](https://vercel.com/font) by Vercel, under the SIL Open Font License, bundled through [Fontsource](https://fontsource.org/) so no font service is ever contacted.

---

## 📄 License

Released under the [MIT License](LICENSE). You're free to use, copy, change and share it, in class, at work or anywhere else.

<p align="center">💙 Made so that everyone can get over their fear of statistics.</p>
