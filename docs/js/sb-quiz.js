/* Basic Statistics: quiz engine, practice hub and glossary flashcards. */
(() => {
  const SB = window.SB, h = SB.h;
  const KEYS = 'ABCD';
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  /* questions: [{ q, opts, a, why, from }] ; key: where the best score is stored */
  function quiz(title, questions, key) {
    const box = h('section', { class: 'sb-quiz sb-reveal', 'aria-label': title });
    let i = 0, right = 0, marks = [];
    const draw = () => {
      box.innerHTML = '';
      const head = h('div', { class: 'sb-quiz__head' }, `<p class="sb-quiz__title">${SB.icon('question', 'sb-chev')} ${title}</p>`);
      const best = key && SB.state().quiz[key];
      head.append(h('span', { class: 'sb-quiz__count' }, i < questions.length ? `Question ${i + 1} of ${questions.length}` : best ? `Best: ${best.best} of ${best.total}` : ''));
      const steps = h('div', { class: 'sb-quiz__steps', 'aria-hidden': 'true' }, questions.map((_, k) => `<i class="${marks[k] === true ? 'is-right' : marks[k] === false ? 'is-wrong' : k === i ? 'is-now' : ''}"></i>`).join(''));
      box.append(head, steps);
      if (i >= questions.length) return result();
      const Qn = questions[i];
      box.append(h('p', { class: 'sb-quiz__q', id: `q-${key}-${i}` }, SB.esc(Qn.q) + (Qn.from ? ` <span class="sb-chip">${SB.esc(Qn.from)}</span>` : '')));
      const opts = h('div', { class: 'sb-quiz__opts', role: 'group', 'aria-labelledby': `q-${key}-${i}` });
      const fb = h('div', { 'aria-live': 'polite' });
      const nav = h('div', { class: 'sb-quiz__nav' });
      Qn.opts.forEach((o, k) => {
        const b = h('button', { type: 'button', class: 'sb-opt' }, `<span class="sb-opt__key">${KEYS[k]}</span><span>${SB.esc(o)}</span>`);
        b.addEventListener('click', () => {
          const ok = k === Qn.a; marks[i] = ok; if (ok) right++;
          [...opts.children].forEach((x, m) => { x.disabled = true; x.classList.add(m === Qn.a ? 'is-right' : m === k ? 'is-wrong' : 'is-dim'); });
          steps.children[i].className = ok ? 'is-right' : 'is-wrong';
          fb.innerHTML = `<div class="sb-quiz__fb ${ok ? 'is-right' : 'is-wrong'}"><b>${ok ? 'Correct.' : 'Not quite. The answer is ' + KEYS[Qn.a] + '.'}</b>${SB.esc(Qn.why)}</div>`;
          const next = h('button', { type: 'button', class: 'sb-btn sb-btn--primary' }, (i + 1 < questions.length ? 'Next question' : 'See my score') + SB.icon('arrow'));
          next.addEventListener('click', () => { i++; draw(); box.querySelector('.sb-opt, .sb-btn')?.focus({ preventScroll: true }); });
          nav.append(next); next.focus({ preventScroll: true });
        });
        opts.append(b);
      });
      box.append(opts, fb, nav);
    };
    const result = () => {
      if (key) { const st = SB.state().quiz; const prev = st[key]; if (!prev || right >= prev.best) st[key] = { best: right, total: questions.length, at: Date.now() }; SB.save(); }
      const pct = right / questions.length;
      const msg = pct === 1 ? 'Full marks. You have this part down.' : pct >= 0.6 ? 'Solid. Re-read the sections behind the ones you missed.' : 'Worth another pass through the chapter, then try again.';
      const r = h('div', { class: 'sb-quiz__result' }, `<span class="sb-quiz__big">${right} / ${questions.length}</span><p>${msg}</p>`);
      const again = h('button', { type: 'button', class: 'sb-btn' }, SB.icon('rotate') + 'Try again');
      again.addEventListener('click', () => { i = 0; right = 0; marks = []; draw(); });
      const nav = h('div', { class: 'sb-hero__meta', style: 'justify-content:center' }); nav.append(again); r.append(nav);
      box.append(r);
    };
    draw();
    return box;
  }
  const fromData = (slug) => (SB.quizzes[slug] || []).map(([q, opts, a, why]) => ({ q, opts, a, why, from: (SB.page(slug) || {}).kicker }));
  SB.quiz = quiz;
  SB.renderQuiz = (slug) => quiz('Check your understanding', fromData(slug).map((x) => ({ ...x, from: null })), slug);

  /* ---------- practice hub ---------- */
  SB.practiceHub = (root) => {
    const mount = root.querySelector('#sb-practice-hub');
    if (!mount) return;
    const parts = SB.PAGES.filter((p) => SB.quizzes[p.slug]);
    const area = h('div');
    const g = h('div', { class: 'sb-seg', role: 'group', 'aria-label': 'Which part to practise' });
    const pickPart = (slug) => {
      const pool = slug ? fromData(slug) : shuffle(parts.flatMap((p) => fromData(p.slug))).slice(0, 10);
      area.innerHTML = '';
      area.append(quiz(slug ? `${SB.page(slug).kicker}: ${SB.page(slug).title}` : 'Mixed revision: 10 questions', slug ? pool : pool, slug || 'mixed'));
    };
    [['Mixed', null], ...parts.map((p) => [p.kicker, p.slug])].forEach(([label, slug], k) => {
      const b = h('button', { type: 'button', 'aria-pressed': k === 0 }, label);
      b.addEventListener('click', () => { g.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', x === b)); pickPart(slug); });
      g.append(b);
    });
    mount.append(g, area); pickPart(null);
    const cards = root.querySelector('#sb-flashcards');
    if (cards) flashcards(cards);
  };

  /* ---------- glossary flashcards (read from the Appendices page) ---------- */
  async function flashcards(mount) {
    mount.innerHTML = '<p class="sb-note">Loading the glossary…</p>';
    let terms = [];
    try {
      const html = await (await fetch(SB.url('appendices'))).text();
      const doc = new DOMParser().parseFromString(html, 'text/html');
      const head = [...doc.querySelectorAll('h3')].find((e) => /Glossary/.test(e.textContent));
      for (let n = head && head.nextElementSibling; n && !/^H[23]$/.test(n.tagName); n = n.nextElementSibling) {
        const strong = n.tagName === 'P' && n.firstElementChild && n.firstElementChild.tagName === 'STRONG' && n.firstChild === n.firstElementChild ? n.firstElementChild : null;
        if (!strong) continue;
        const term = strong.textContent.trim(); strong.remove();
        terms.push({ term, def: n.innerHTML.replace(/^\s*:\s*/, '').trim() });
      }
    } catch (e) { /* offline or file:// */ }
    if (!terms.length) { mount.innerHTML = `<p class="sb-note">The flashcards read the glossary in <a href="${SB.url('appendices')}">Appendix D</a>, which could not be loaded here.</p>`; return; }
    const known = SB.state().practice;
    let order = terms.map((_, i) => i), at = 0, flipped = false;
    mount.innerHTML = '';
    const card = h('button', { type: 'button', class: 'sb-flash', 'aria-live': 'polite' });
    const count = h('span', { class: 'sb-quiz__count' });
    const prev = h('button', { type: 'button', class: 'sb-btn' }, 'Previous');
    const next = h('button', { type: 'button', class: 'sb-btn sb-btn--primary' }, 'Next' + SB.icon('arrow'));
    const mix = h('button', { type: 'button', class: 'sb-btn sb-btn--ghost' }, SB.icon('rotate') + 'Shuffle');
    const know = h('button', { type: 'button', class: 'sb-btn sb-btn--ghost' });
    const bar = h('div', { class: 'sb-flash__bar' }); bar.append(prev, next, know, mix, count);
    const paint = () => {
      const t = terms[order[at]], k = 'gloss:' + t.term;
      card.classList.toggle('is-flipped', flipped);
      card.innerHTML = `<span class="sb-flash__face sb-flash__front"><small>Term</small><b>${SB.esc(t.term)}</b><small>Click or press Space to reveal</small></span><span class="sb-flash__face sb-flash__back"><small>${SB.esc(t.term)}</small><span>${t.def}</span></span>`;
      card.setAttribute('aria-label', flipped ? `${t.term}: ${card.querySelector('.sb-flash__back span').textContent}` : `Term: ${t.term}. Activate to reveal the definition.`);
      know.innerHTML = SB.icon('check') + (known[k] === 'got' ? 'Known' : 'Mark as known');
      know.classList.toggle('sb-btn--done', known[k] === 'got');
      const n = terms.filter((x) => known['gloss:' + x.term] === 'got').length;
      count.textContent = `Card ${at + 1} of ${terms.length}, ${n} known`;
    };
    card.addEventListener('click', () => { flipped = !flipped; paint(); });
    prev.addEventListener('click', () => { at = (at - 1 + terms.length) % terms.length; flipped = false; paint(); });
    next.addEventListener('click', () => { at = (at + 1) % terms.length; flipped = false; paint(); });
    mix.addEventListener('click', () => { order = shuffle(order); at = 0; flipped = false; paint(); });
    know.addEventListener('click', () => { const k = 'gloss:' + terms[order[at]].term; known[k] = known[k] === 'got' ? undefined : 'got'; SB.save(); paint(); });
    mount.append(card, bar); paint();
  }
})();
