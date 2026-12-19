/* The Sea Otter — book engine (no dependencies) */
(() => {
  'use strict';

  const body = document.body;
  const spreads = Array.from(document.querySelectorAll('.spread'));
  const prevBtns = Array.from(document.querySelectorAll('[data-nav="prev"]'));
  const nextBtns = Array.from(document.querySelectorAll('[data-nav="next"]'));
  const modeBtn = document.getElementById('toggleMode');
  const printBtn = document.getElementById('printBtn');
  const tocBtn = document.getElementById('openToc');
  const tocDialog = document.getElementById('tocDialog');
  const tocClose = document.getElementById('closeToc');
  const progressFill = document.getElementById('progressFill');
  const progressLabel = document.getElementById('progressLabel');
  const progressTrack = document.getElementById('progressTrack');
  const turnSheet = document.getElementById('turnSheet');
  const mqMobile = window.matchMedia('(max-width: 960px)');
  const mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  const STORAGE_KEY = 'sea-otter-book-mode';
  const state = { spread: 0, page: 0, mode: 'book' };
  let animTimer = null;

  /* ---------- helpers ---------- */

  const isMobile = () => mqMobile.matches;
  const pagesOf = (spread) => Array.from(spread.querySelectorAll(':scope > .page'));

  function leaves() {
    if (!isMobile()) return spreads.map((_, i) => ({ spread: i, page: 0 }));
    const out = [];
    spreads.forEach((s, i) => pagesOf(s).forEach((_, j) => out.push({ spread: i, page: j })));
    return out;
  }

  function leafIndex() {
    const all = leaves();
    let i = all.findIndex((l) => l.spread === state.spread && l.page === state.page);
    if (i === -1) i = all.findIndex((l) => l.spread === state.spread);
    return i;
  }

  function safeStore(value) {
    try { localStorage.setItem(STORAGE_KEY, value); } catch (_) { /* private mode */ }
  }
  function safeRead() {
    try { return localStorage.getItem(STORAGE_KEY); } catch (_) { return null; }
  }

  /* ---------- preload neighbours ---------- */

  const preloaded = new Set();
  function preloadAround() {
    [state.spread + 1, state.spread - 1].forEach((i) => {
      const s = spreads[i];
      if (!s) return;
      s.querySelectorAll('img').forEach((img) => {
        const src = img.getAttribute('src');
        if (!src || preloaded.has(src)) return;
        preloaded.add(src);
        const p = new Image();
        p.src = src;
      });
    });
  }

  /* ---------- render ---------- */

  function updateHud() {
    const current = spreads[state.spread];
    if (!current) return;
    const all = leaves();
    const idx = Math.max(0, leafIndex());
    const pct = all.length > 1 ? (idx / (all.length - 1)) * 100 : 0;

    if (progressFill) progressFill.style.width = pct + '%';
    if (progressTrack) {
      progressTrack.setAttribute('aria-valuemax', String(all.length));
      progressTrack.setAttribute('aria-valuenow', String(idx + 1));
    }

    const pages = pagesOf(current);
    const printable = pages.map((p) => p.dataset.page).filter(Boolean);
    const title = current.dataset.title || 'The Sea Otter';
    let label = title;

    if (isMobile()) {
      const p = pages[state.page];
      const n = p && p.dataset.page;
      label = n ? `Page ${n}` : title;
      const idxNow = idx + 1;
      if (progressLabel) progressLabel.textContent = `${label}`;
      if (progressTrack) progressTrack.setAttribute('aria-valuetext', `${label} — leaf ${idxNow} of ${all.length}`);
    } else if (printable.length) {
      const range = printable.length > 1 ? `Pages ${printable[0]}–${printable[printable.length - 1]}` : `Page ${printable[0]}`;
      label = range;
      if (progressLabel) progressLabel.innerHTML = `${escapeHtml(title)}<span class="hud-sep">/</span>${escapeHtml(range)}`;
      if (progressTrack) progressTrack.setAttribute('aria-valuetext', `${title}, ${range}`);
    } else {
      if (progressLabel) progressLabel.textContent = title;
      if (progressTrack) progressTrack.setAttribute('aria-valuetext', title);
    }

    const atStart = idx <= 0;
    const atEnd = idx >= all.length - 1;
    prevBtns.forEach((b) => { b.disabled = atStart; });
    nextBtns.forEach((b) => { b.disabled = atEnd; });
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function updateHash() {
    const suffix = state.page ? `.${state.page + 1}` : '';
    const hash = `#p=${state.spread + 1}${suffix}`;
    try { history.replaceState(null, '', hash); } catch (_) { /* file:// quirks */ }
  }

  function playSheet(dir) {
    if (!turnSheet || mqReduce.matches || isMobile() || dir !== 'next') return;
    turnSheet.classList.remove('is-turning');
    void turnSheet.offsetWidth;
    turnSheet.classList.add('is-turning');
    window.setTimeout(() => turnSheet.classList.remove('is-turning'), 700);
  }

  function setLocation(spreadIndex, pageIndex, opts = {}) {
    const { animate = true, dir = 'next', update = true } = opts;
    const target = spreads[spreadIndex];
    if (!target) return;

    const pages = pagesOf(target);
    const newSpread = spreadIndex;
    const newPage = isMobile() ? Math.max(0, Math.min(pages.length - 1, pageIndex || 0)) : 0;
    const changed = newSpread !== state.spread || newPage !== state.page;
    const animateNow = animate && changed && state.mode === 'book' && !mqReduce.matches;

    spreads.forEach((s, i) => {
      const active = i === newSpread;
      s.classList.toggle('is-active', active);
      if (state.mode === 'book') {
        if (active) s.removeAttribute('aria-hidden');
        else s.setAttribute('aria-hidden', 'true');
      } else {
        s.removeAttribute('aria-hidden');
      }
      pagesOf(s).forEach((p, j) => {
        p.classList.toggle('is-current', active && state.mode === 'book' && j === newPage);
      });
    });

    const previousLeaf = leafIndex();
    state.spread = newSpread;
    state.page = newPage;

    // a turned page always opens at its top on small screens
    if (changed && state.mode === 'book') {
      try { window.scrollTo({ top: 0, left: 0, behavior: 'instant' }); }
      catch (_) { window.scrollTo(0, 0); }
    }

    if (animateNow) {
      target.classList.remove('anim-next', 'anim-prev', 'anim-next-mobile', 'anim-prev-mobile');
      void target.offsetWidth;
      target.classList.add(isMobile() ? (dir === 'next' ? 'anim-next-mobile' : 'anim-prev-mobile') : (dir === 'next' ? 'anim-next' : 'anim-prev'));
      window.clearTimeout(animTimer);
      animTimer = window.setTimeout(() => {
        target.classList.remove('anim-next', 'anim-prev', 'anim-next-mobile', 'anim-prev-mobile');
      }, 600);
      if (!isMobile()) playSheet(dir);
    }

    if (update) updateHash();
    updateHud();
    preloadAround();
    void previousLeaf;
  }

  function go(delta, opts = {}) {
    if (state.mode !== 'book') {
      if (opts.scrollFallback) {
        // in scroll mode the nav buttons are hidden; keep keyboard scrolling natural
      }
      return;
    }
    const all = leaves();
    const idx = leafIndex();
    const next = Math.max(0, Math.min(all.length - 1, idx + delta));
    if (next === idx) return;
    const t = all[next];
    setLocation(t.spread, t.page, { animate: true, dir: delta > 0 ? 'next' : 'prev' });
  }

  /* ---------- mode ---------- */

  function applyModeUI() {
    const scroll = state.mode === 'scroll';
    if (modeBtn) {
      modeBtn.setAttribute('aria-label', scroll ? 'Switch to book view' : 'Switch to scroll view');
      const textEl = modeBtn.querySelector('.tbtn-text');
      if (textEl) textEl.textContent = scroll ? 'Book view' : 'Scroll view';
      const iconScroll = modeBtn.querySelector('.icon-scroll');
      const iconBook = modeBtn.querySelector('.icon-book');
      if (iconScroll) iconScroll.style.display = scroll ? 'none' : '';
      if (iconBook) iconBook.style.display = scroll ? '' : 'none';
    }
  }

  function setMode(mode, opts = {}) {
    const { persist = true, keepHash = false } = opts;
    state.mode = mode === 'scroll' ? 'scroll' : 'book';
    body.dataset.mode = state.mode;
    if (persist) safeStore(state.mode);
    applyModeUI();

    spreads.forEach((s, i) => {
      const active = i === state.spread;
      s.classList.toggle('is-active', state.mode === 'book' && active);
      s.removeAttribute('aria-hidden');
      pagesOf(s).forEach((p, j) => {
        p.classList.toggle('is-current', state.mode === 'book' && active && j === state.page);
      });
    });

    if (state.mode === 'book') {
      setLocation(state.spread, state.page, { animate: false, update: keepHash });
      window.scrollTo(0, 0);
    } else {
      // show everything; remember the spread in view so returning to book mode lands sensibly
      updateHud();
    }
  }

  function toggleMode() {
    setMode(state.mode === 'book' ? 'scroll' : 'book', { persist: true });
  }

  /* ---------- hash ---------- */

  function readHash() {
    const m = /^#p=(\d+)(?:\.(\d+))?/.exec(window.location.hash || '');
    if (!m) return null;
    const spread = Math.min(spreads.length, Math.max(1, parseInt(m[1], 10))) - 1;
    const page = m[2] ? Math.max(0, parseInt(m[2], 10) - 1) : 0;
    return { spread, page };
  }

  /* ---------- breakpoint ---------- */

  function onBreakpointChange() {
    if (!isMobile()) state.page = 0;
    else state.page = Math.min(state.page, pagesOf(spreads[state.spread]).length - 1);
    if (state.mode === 'book') {
      setLocation(state.spread, state.page, { animate: false, update: true });
    }
    updateHud();
  }

  /* ---------- dialog ---------- */

  function openToc() {
    if (!tocDialog) return;
    if (typeof tocDialog.showModal === 'function') tocDialog.showModal();
    else tocDialog.setAttribute('open', '');
  }
  function closeToc() {
    if (!tocDialog) return;
    if (typeof tocDialog.close === 'function') tocDialog.close();
    else tocDialog.removeAttribute('open');
  }

  /* ---------- goto ---------- */

  function goTo(target) {
    const spread = Math.max(0, Math.min(spreads.length - 1, parseInt(target.dataset.goto, 10)));
    const page = target.dataset.gotoPage ? parseInt(target.dataset.gotoPage, 10) : 0;
    if (state.mode === 'book') {
      setLocation(spread, page, { animate: true, dir: spread >= state.spread ? 'next' : 'prev' });
    } else {
      const el = spreads[spread];
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY - (parseInt(getComputedStyle(document.documentElement).getPropertyValue('--topbar-h'), 10) || 56) - 14;
        window.scrollTo({ top, behavior: mqReduce.matches ? 'auto' : 'smooth' });
        if (isMobile() && pagesOf(el)[page]) {
          pagesOf(el).forEach((p, j) => p.classList.toggle('is-current', j === page));
          state.page = page;
        }
        state.spread = spread;
        updateHash();
      }
    }
  }

  /* ---------- events ---------- */

  prevBtns.forEach((b) => b.addEventListener('click', () => go(-1)));
  nextBtns.forEach((b) => b.addEventListener('click', () => go(1)));

  if (modeBtn) modeBtn.addEventListener('click', toggleMode);
  if (printBtn) printBtn.addEventListener('click', () => window.print());
  if (tocBtn) tocBtn.addEventListener('click', openToc);
  if (tocClose) tocClose.addEventListener('click', closeToc);
  if (tocDialog) {
    tocDialog.addEventListener('click', (e) => {
      if (e.target === tocDialog) closeToc();
      const link = e.target.closest('[data-goto]');
      if (link) {
        closeToc();
        // let the dialog close before moving
        window.setTimeout(() => goTo(link), 0);
      }
    });
    tocDialog.addEventListener('close', () => {
      if (tocBtn) tocBtn.focus({ preventScroll: true });
    });
  }

  // in-page contents links (the Contents spread, in both book and scroll modes)
  document.addEventListener('click', (e) => {
    const link = e.target.closest('.toc-link[data-goto]');
    if (!link) return;
    e.preventDefault();
    goTo(link);
  });

  // brand click
  const brand = document.querySelector('.brand');
  if (brand) {
    brand.addEventListener('click', (e) => {
      e.preventDefault();
      goTo(brand);
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
    const t = e.target;
    const typing = t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable);
    if (typing) return;

    if (e.key === 'Escape') {
      if (tocDialog && tocDialog.open) closeToc();
      return;
    }
    if (e.key === 'c' || e.key === 'C') {
      if (tocDialog && tocDialog.open) closeToc(); else openToc();
      return;
    }
    if (e.key === 's' || e.key === 'S') {
      toggleMode();
      return;
    }
    if (state.mode !== 'book') return; // let the browser scroll normally
    if (tocDialog && tocDialog.open) return;

    switch (e.key) {
      case 'ArrowRight':
      case 'PageDown':
        e.preventDefault(); go(1); break;
      case 'ArrowLeft':
      case 'PageUp':
        e.preventDefault(); go(-1); break;
      case ' ':
        e.preventDefault(); go(e.shiftKey ? -1 : 1); break;
      case 'Home':
        e.preventDefault(); setLocation(0, 0, { animate: true, dir: 'prev' }); break;
      case 'End': {
        e.preventDefault();
        const all = leaves();
        const last = all[all.length - 1];
        setLocation(last.spread, last.page, { animate: true, dir: 'next' });
        break;
      }
      default: break;
    }
  });

  // swipe
  let startX = 0, startY = 0, tracking = false, pointerId = null;
  const stage = document.getElementById('book');
  if (stage) {
    stage.addEventListener('pointerdown', (e) => {
      if (state.mode !== 'book' || isMobile() === undefined) return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      if (e.target.closest('button, a, dialog, input, select, textarea')) return;
      tracking = true; startX = e.clientX; startY = e.clientY; pointerId = e.pointerId;
    });
    stage.addEventListener('pointerup', (e) => {
      if (!tracking || e.pointerId !== pointerId) { tracking = false; return; }
      tracking = false;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (state.mode !== 'book') return;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.35) {
        go(dx < 0 ? 1 : -1);
      }
    });
    stage.addEventListener('pointercancel', () => { tracking = false; });
  }

  if (mqMobile.addEventListener) mqMobile.addEventListener('change', onBreakpointChange);
  else if (mqMobile.addListener) mqMobile.addListener(onBreakpointChange);

  window.addEventListener('hashchange', () => {
    const h = readHash();
    if (h && (h.spread !== state.spread || (isMobile() && h.page !== state.page))) {
      if (state.mode === 'book') setLocation(h.spread, h.page, { animate: false, update: false });
    }
  });

  /* ---------- init ---------- */

  const saved = safeRead();
  state.mode = saved === 'scroll' ? 'scroll' : 'book';
  const fromHash = readHash();
  if (fromHash) {
    state.spread = fromHash.spread;
    state.page = isMobile() ? fromHash.page : 0;
  }
  setMode(state.mode, { persist: false, keepHash: false });
  if (!fromHash) {
    setLocation(0, 0, { animate: false, update: true });
  }
  updateHud();
})();
