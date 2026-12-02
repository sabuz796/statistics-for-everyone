/* Basic Statistics: page enhancement.
   Turns the book's Markdown conventions into learning components without
   changing the text: chapter header, callouts, formula cards, practice
   cards, widgets, quizzes, progress tracking. Runs on every page load,
   including Material's instant navigation. */
(() => {
  const SB = window.SB, h = SB.h;
  let cleanup = [];

  /* widgets are placed just before the heading that starts with this text */
  const MOUNTS = {
    'part-01-descriptive': [['1.4 ', 'describe']],
    'part-02-probability': [['2.6 ', 'bayes']],
    'part-03-distributions': [['Poisson:', 'binomial'], ['Log-normal', 'normal']],
    'part-04-sampling': [['SD vs SE', 'clt'], ['Confidence intervals for other', 'ci']],
    'part-05-testing': [['5.6 ', 'ttest']],
    'part-06-regression': [['6.3 ', 'regression']],
    'part-07-practical': [['7.4 ', 'robust'], ['7.7 ', 'bootstrap']],
  };

  const article = () => document.querySelector('.md-content__inner');
  const heads = (root, sel = 'h2, h3, h4') => [...root.querySelectorAll(sel)];
  const headText = (el) => el.textContent.replace(/¶$/, '').trim();
  const stripEmoji = (s) => s.replace(/[\p{Extended_Pictographic}️‍]/gu, '').trim();

  /* ---------- chapter head: the clean title, nothing above it ---------- */
  /* same-page links scroll themselves: Material's hash handling skips the first jump after a full load */
  const jump = (a) => { a.addEventListener('click', (e) => {
    const t = document.getElementById(decodeURIComponent(a.hash.slice(1)));
    if (!t) return;
    e.preventDefault(); e.stopPropagation();
    const d = a.closest('dialog'); if (d) d.close();
    history.pushState(null, '', a.hash);
    t.scrollIntoView();
  }); return a; };

  function hero(root, slug) {
    const meta = SB.page(slug);
    if (!meta) return;
    const h1 = root.querySelector('h1');
    const h2 = root.querySelector('h2');
    if (!h1 || !h2 || h2.classList.contains('sb-sr')) return;
    const clean = stripEmoji(headText(h2)).replace(/^PART \d+:\s*/i, '');
    h1.textContent = clean.replace(/^Non-Parametric Methods and /, '');
    h2.classList.add('sb-sr');
    /* how long this sitting is, and a way straight to the questions */
    const words = (root.textContent.match(/\S+/g) || []).length;
    const mins = Math.max(5, Math.round(words / 200 / 5) * 5);
    const n = (SB.quizzes[slug] || []).length;
    const meta2 = h('p', { class: 'sb-chap-meta' }, `About ${mins} minutes of reading.`);
    if (n) meta2.append(' ', jump(h('a', { href: '#sb-questions' }, `Jump to the ${n} questions`)));
    h1.after(meta2);
  }

  /* ---------- headings: drop the emoji, keep the words ---------- */
  function secnums(root) {
    heads(root, 'h3, h4').forEach((el) => { const t = el.firstChild; if (t && t.nodeType === 3 && /\p{Extended_Pictographic}/u.test(t.textContent)) t.textContent = stripEmoji(t.textContent) + ' '; });
  }

  /* ---------- callouts; a short "In words" under a figure becomes a handwritten margin note ---------- */
  const isFigure = (el) => el && el.tagName === 'P' && el.querySelector('img[src*="statistics-figures"]') && el.textContent.trim() === '';
  function callouts(root) {
    root.querySelectorAll('blockquote').forEach((bq) => {
      if (bq.closest('.sb-answerbox, .sb-q')) return;
      const text = bq.textContent.trim();
      if (/^⚠️?\s*Generated file/.test(text)) { bq.classList.add('sb-generated'); return; }
      const lead = (bq.querySelector('p > strong:first-child') || {}).textContent || '';
      const fig = bq.previousElementSibling;
      if (/^In words/i.test(lead) && isFigure(fig) && text.split(/\s+/).length <= 40) {
        const wrap = h('div', { class: 'sb-fig' });
        const note = h('aside', { class: 'sb-mnote', role: 'note' });
        note.append(...bq.childNodes);
        fig.before(wrap); wrap.append(fig, note); bq.remove();
        return;
      }
      let kind = 'note';
      if (/^In words/i.test(lead)) kind = 'key';
      else if (/tip/i.test(lead)) kind = 'tip';
      else if (/trap|mistake|never|wrong|careful|watch|warning|danger|^no\./i.test(lead + ' ' + text.slice(0, 60))) kind = 'warn';
      else if (/^(Median|About|Yes|No)\b/.test(lead)) kind = 'answer';
      bq.classList.add('sb-callout', 'sb-callout--' + kind);
    });
  }

  /* ---------- formula cards ---------- */
  function formulas(root, slug) {
    let inSheet = false;
    [...root.children].forEach((el) => {
      if (/^H[23]$/.test(el.tagName)) inSheet = slug === 'appendices' && /APPENDIX [AB]\b/.test(el.textContent);
      if (!el.matches('div.language-text.highlight')) return;
      const prev = el.previousElementSibling;
      const isFormula = inSheet || (prev && prev.tagName === 'P' && /symbol|formula/i.test(prev.textContent));
      const card = h('div', { class: 'sb-formula' + (isFormula ? '' : ' sb-formula--worked') });
      if (isFormula) card.append(h('div', { class: 'sb-formula__label' }, SB.icon('sigma') + 'Formula'));
      el.before(card); card.append(el);
    });
  }

  /* ---------- practice cards ---------- */
  const isQ = (el) => el && el.tagName === 'P' && /^Q\d+\.$/.test((el.firstElementChild || {}).textContent || '') && el.firstChild === el.firstElementChild;
  function practiceCard(slug, idx, qEls, answerEls) {
    const st = SB.state().practice, key = `${slug}:${idx}`;
    const card = h('div', { class: 'sb-q' });
    const text = h('div', { class: 'sb-q__text' }); text.append(...qEls);
    const box = h('div', { class: 'sb-answerbox' }); box.append(...answerEls);
    const panel = SB.collapse(box); panel.classList.add('sb-q__answer');
    const show = h('button', { type: 'button', class: 'sb-btn', 'aria-expanded': 'false' }, `<span>Show answer</span>${SB.icon('chev', 'sb-chev')}`);
    const got = h('button', { type: 'button', class: 'sb-btn sb-btn--ghost', 'aria-pressed': 'false' }, SB.icon('check') + 'Got it');
    const again = h('button', { type: 'button', class: 'sb-btn sb-btn--ghost', 'aria-pressed': 'false' }, SB.icon('rotate') + 'Review again');
    const self = h('span', { class: 'sb-q__self' }); self.append(got, again);
    const bar = h('div', { class: 'sb-q__bar' }); bar.append(show, self);
    card.append(text, bar, panel);
    const paint = () => {
      card.classList.toggle('is-got', st[key] === 'got'); card.classList.toggle('is-review', st[key] === 'review');
      got.setAttribute('aria-pressed', st[key] === 'got'); again.setAttribute('aria-pressed', st[key] === 'review');
      got.classList.toggle('sb-btn--done', st[key] === 'got');
    };
    show.addEventListener('click', () => { const on = SB.toggle(show, panel); card.classList.toggle('is-open', on); show.firstElementChild.textContent = on ? 'Hide answer' : 'Show answer'; });
    const mark = (v) => { st[key] = st[key] === v ? undefined : v; SB.save(); paint(); card.dispatchEvent(new CustomEvent('sb-practice', { bubbles: true })); };
    got.addEventListener('click', () => mark('got')); again.addEventListener('click', () => mark('review'));
    panel.firstElementChild.inert = true;
    paint();
    return card;
  }
  function practiceGroup(slug, cards, before) {
    const wrap = h('div', { class: 'sb-practice' });
    const head = h('div', { class: 'sb-practice__head' });
    const score = h('span', { class: 'sb-practice__score', 'aria-live': 'polite' });
    head.append(score); wrap.append(head, ...cards.map((c) => c.card));
    const paint = () => { const st = SB.state().practice; const n = cards.filter((c) => st[`${slug}:${c.idx}`] === 'got').length; score.textContent = `${n} of ${cards.length} marked “got it”`; };
    wrap.addEventListener('sb-practice', paint); paint();
    before.before(wrap);
  }
  function tryIt(root, slug) {
    const head = heads(root, 'h3').find((e) => /Try it\s*$/.test(headText(e)));
    if (!head) return;
    const els = []; let n = head.nextElementSibling;
    while (n && !/^H[23]$/.test(n.tagName)) { els.push(n); n = n.nextElementSibling; }
    const ansIdx = els.findIndex((e) => e.tagName === 'P' && e.textContent.trim() === 'Answers');
    const list = els[ansIdx + 1];
    if (ansIdx < 0 || !list || list.tagName !== 'OL') return;
    const qs = []; let cur = null;
    els.slice(0, ansIdx).forEach((e) => { if (isQ(e)) { cur = [e]; qs.push(cur); } else if (cur && e.tagName !== 'HR') cur.push(e); });
    const lis = [...list.children];
    if (!qs.length || qs.length !== lis.length) return;
    const cards = qs.map((q, i) => {
      const ans = h('div'); ans.innerHTML = lis[i].innerHTML;
      return { idx: 'try' + i, card: practiceCard(slug, 'try' + i, q, [...ans.childNodes]) };
    });
    practiceGroup(slug, cards, els[ansIdx]);
    els[ansIdx].remove(); list.remove();
  }
  function appendixC(root, slug) {
    if (slug !== 'appendices') return;
    heads(root, 'h4').filter((e) => /^C\.[1-5]\b/.test(stripEmoji(headText(e)))).forEach((head, g) => {
      const els = []; let n = head.nextElementSibling;
      while (n && !/^H[234]$/.test(n.tagName)) { els.push(n); n = n.nextElementSibling; }
      const groups = []; let cur = null;
      els.forEach((e) => { if (isQ(e)) { cur = { q: [e], a: [] }; groups.push(cur); } else if (cur && e.tagName !== 'HR') cur.a.push(e); });
      if (!groups.length || groups.some((x) => !x.a.length)) return;
      const anchor = groups[0].q[0];
      const holder = h('div'); anchor.before(holder);
      const cards = groups.map((x, i) => ({ idx: `c${g}-${i}`, card: practiceCard(slug, `c${g}-${i}`, x.q, x.a) }));
      practiceGroup(slug, cards, holder); holder.remove();
    });
  }

  /* ---------- widgets and quiz ---------- */
  function widgets(root, slug) {
    (MOUNTS[slug] || []).forEach(([prefix, name]) => {
      const target = heads(root, 'h3, h4').find((e) => stripEmoji(headText(e)).replace(/^\s*/, '').startsWith(prefix.trim()) || (e.querySelector('.sb-secnum') && (e.querySelector('.sb-secnum').textContent + ' ').startsWith(prefix)));
      const fn = SB.widgets[name];
      if (!target || !fn) return;
      try { target.before(fn()); } catch (e) { console.error('widget', name, e); }
    });
  }
  function finish(root, slug) {
    if (!SB.page(slug)) return;
    if (SB.quizzes[slug] && SB.renderQuiz) { const qz = SB.renderQuiz(slug); qz.id = 'sb-questions'; root.append(qz); }
    const ps = SB.pageState(slug);
    const meta = SB.page(slug);
    const name = /^Part/.test(meta.kicker) ? meta.kicker : 'this chapter';
    const card = h('div', { class: 'sb-finish' });
    const btn = h('button', { type: 'button', class: 'sb-btn' });
    const note = h('p');
    const paint = () => {
      btn.innerHTML = ps.done ? SB.icon('tick') + `${name[0].toUpperCase() + name.slice(1)} is read` : `Mark ${name} as read`;
      btn.setAttribute('aria-pressed', String(!!ps.done));
      note.innerHTML = ps.done ? '<b>Ticked off.</b>The contents shows it as read.' : `<b>Finished ${name}?</b>Mark it read and it is ticked off in the contents.`;
      paintTicks(root, slug); navChecks();
    };
    btn.addEventListener('click', () => { ps.done = !ps.done; SB.save(); paint(); });
    card.append(note, btn); root.append(card); paint();
  }

  /* ---------- tracking: a section is read once you have scrolled past its head ---------- */
  function paintTicks(root, slug) {
    const ps = SB.pageState(slug);
    heads(root, 'h3').forEach((e) => e.classList.toggle('is-read', !!(e.id && (ps.done || ps.seen.includes(e.id)))));
  }
  function track(root, slug) {
    if (!SB.page(slug)) return;
    const ps = SB.pageState(slug), hs = heads(root, 'h3').filter((e) => e.id);
    ps.total = hs.length; SB.save();
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting || e.boundingClientRect.top > 0) return;
      const id = e.target.id;
      if (!ps.seen.includes(id)) { ps.seen.push(id); paintTicks(root, slug); }
      SB.state().last = { slug, id, at: Date.now() };
      SB.save();
    }), { rootMargin: '0px 0px -55% 0px' });
    hs.forEach((e) => io.observe(e));
    cleanup.push(() => io.disconnect());
    SB.state().last = SB.state().last && SB.state().last.slug === slug ? SB.state().last : { slug, id: null, at: Date.now() };
    SB.save();
    paintTicks(root, slug);
  }

  /* ---------- the contents: every part, with this page's sections under it ---------- */
  function contents(root, slug) {
    const dlg = document.getElementById('sb-contents');
    if (!dlg) return;
    const st = SB.state().pages;
    const extra = [{ slug: 'index', kicker: 'Home', title: 'Home' }, ...SB.PAGES.slice(0, -1), { slug: 'practice', kicker: 'Revise', title: 'Practice and revision' }, SB.PAGES[SB.PAGES.length - 1]];
    const no = (p) => (/^Part (\d)/.exec(p.kicker || '') || [])[1] != null ? 'P' + /^Part (\d)/.exec(p.kicker)[1] : p.slug === 'getting-started' ? '00' : p.slug === 'appendices' ? 'A-E' : p.slug === 'index' ? '' : p.slug === 'closing' ? 'End' : '';
    const ol = h('ol');
    extra.forEach((p) => {
      const pct = SB.pagePct(p.slug), here = p.slug === slug;
      const state = pct >= 1 ? `<span class="sb-toc__state" aria-label="read">${SB.icon('tick')}</span>` : pct > 0 ? `<span class="sb-toc__state">${Math.round(pct * 100)}% read</span>` : '<span></span>';
      const li = h('li');
      li.append(h('a', { href: SB.url(p.slug), ...(here ? { 'aria-current': 'page' } : {}) }, `<small>${no(p)}</small><b>${p.title}</b>${state}`));
      if (here) {
        const secs = heads(root, 'h3').filter((e) => e.id);
        if (secs.length) {
          const ul = h('ul');
          secs.forEach((e) => { const ps = st[slug] || { seen: [] }; const item = h('li', {}, `<a href="#${e.id}" class="${ps.done || (ps.seen || []).includes(e.id) ? 'is-read' : ''}"><small></small><span>${SB.esc(headText(e))}</span></a>`); jump(item.firstChild); ul.append(item); });
          li.append(ul);
        }
      }
      ol.append(li);
    });
    dlg.querySelector('.sb-toc__body').replaceChildren(ol);
  }
  function chrome() {
    if (document.getElementById('sb-contents')) return;
    const dlg = h('dialog', { class: 'sb-toc', id: 'sb-contents', 'aria-labelledby': 'sb-contents-title' },
      `<div class="sb-toc__head"><h2 id="sb-contents-title">Contents</h2><button class="sb-tool" type="button" aria-label="Close the contents">${SB.icon('close')}</button></div><div class="sb-toc__body"></div>`);
    document.body.append(dlg);
    dlg.querySelector('button').addEventListener('click', () => dlg.close());
    dlg.addEventListener('click', (e) => { if (e.target === dlg || e.target.closest('a')) dlg.close(); });
    const btn = h('button', { type: 'button', class: 'sb-tool', 'aria-haspopup': 'dialog', 'aria-controls': 'sb-contents' }, `${SB.icon('list')}<span>Contents</span>`);
    btn.addEventListener('click', () => { contents(article() || document.body, SB.slug()); dlg.showModal(); });
    const inner = document.querySelector('.md-header__inner');
    const anchor = inner && inner.querySelector('.md-header__option');
    if (anchor) anchor.before(btn); else if (inner) inner.append(btn);
  }
  function navChecks() {
    const st = SB.state().pages;
    document.querySelectorAll('.md-nav--primary .md-nav__link[href]').forEach((a) => {
      const done = (st[SB.slugOf(a.href)] || {}).done;
      const has = a.querySelector('.sb-navcheck');
      if (done && !has) a.append(h('span', { class: 'sb-navcheck', title: 'Completed' }, SB.icon('check')));
      if (!done && has) has.remove();
    });
  }
  function lightbox(root) {
    root.addEventListener('click', (e) => {
      const img = e.target.closest('img[src*="statistics-figures"]');
      if (!img) return;
      const lb = h('div', { class: 'sb-lightbox', role: 'dialog', 'aria-label': img.alt || 'Figure' });
      const big = h('img', { src: img.src, alt: img.alt }); lb.append(big);
      const close = () => { lb.classList.remove('is-open'); setTimeout(() => lb.remove(), 250); removeEventListener('keydown', key); };
      const key = (k) => { if (k.key === 'Escape') close(); };
      lb.addEventListener('click', close); addEventListener('keydown', key);
      document.body.append(lb); requestAnimationFrame(() => lb.classList.add('is-open'));
    });
  }

  /* Material's header buttons are <label>s for hidden toggles: make them keyboard controls */
  function headerKeys() {
    document.querySelectorAll('.md-header label.md-header__button[for]:not([tabindex])').forEach((l) => {
      const target = document.getElementById(l.htmlFor);
      if (!target || getComputedStyle(target).display !== 'none') return; // palette radios are focusable already
      l.tabIndex = 0;
      l.setAttribute('role', 'button');
      if (!l.getAttribute('aria-label')) l.setAttribute('aria-label', l.title || (l.htmlFor === '__drawer' ? 'Open the menu' : 'Open search'));
      l.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); l.click(); } });
    });
  }

  /* ---------- run ---------- */
  SB.enhance = () => {
    const root = article();
    if (!root || root.dataset.sb) return; // document$ can emit twice for one page
    cleanup.forEach((f) => f()); cleanup = [];
    root.dataset.sb = '1';
    const slug = SB.slug();
    hero(root, slug);
    secnums(root);
    tryIt(root, slug);
    appendixC(root, slug);
    callouts(root);
    formulas(root, slug);
    widgets(root, slug);
    if (slug === 'index' && SB.dashboard) SB.dashboard(root);
    if (slug === 'practice' && SB.practiceHub) SB.practiceHub(root);
    finish(root, slug);
    track(root, slug);
    navChecks(); lightbox(root);
    chrome(); headerKeys();
  };
  SB.start = () => {
    if (window.document$ && window.document$.subscribe) window.document$.subscribe(() => SB.enhance());
    else if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', SB.enhance);
    else SB.enhance();
  };
})();
