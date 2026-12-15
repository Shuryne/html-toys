Home.strings({
  docTitle: { zh: '网页小品 · HTML Toys', en: 'Web Miniatures · HTML Toys' },
  title: { zh: '网页小品', en: 'Web Miniatures' },
  lede: {
    zh: '看灯塔一笔笔成形，去池边喂几尾锦鲤。这里收藏着 Claude、GPT 和 Gemini 创作的互动网页。',
    en: 'Watch a lighthouse take shape, brushstroke by brushstroke, or stop to feed the koi. A collection of interactive web pieces by Claude, GPT and Gemini.',
  },
  hint: { zh: '悬停看动态', en: 'Hover to preview' },
  langBtn: { zh: 'EN', en: '中文' },
  langLabel: { zh: 'Switch to English', en: '切换到中文' },
  githubLink: { zh: '在新标签页打开 GitHub 仓库', en: 'Open GitHub repository in a new tab' },
  allWorks: { zh: '全部', en: 'All works' },
  modelFilter: { zh: '按模型筛选作品', en: 'Filter works by model' },
  filterModel: { zh: '筛选', en: 'Filter by' },
  compareModels: { zh: '选择要对比的模型', en: 'Choose models to compare' },
  toggleModel: { zh: '切换对比模型', en: 'Toggle model in comparison' },
  showAllModels: { zh: '全部显示', en: 'Show all' },
  scrollPrev: { zh: '向左查看更多模型', en: 'Scroll left for earlier models' },
  scrollNext: { zh: '向右查看更多模型', en: 'Scroll right for more models' },
  compare: { zh: '并排看', en: 'View side by side' },
  notYet: { zh: '暂无作品', en: 'No work yet' },
  prev: { zh: '上一组', en: 'Previous' },
  next: { zh: '下一组', en: 'Next' },
  close: { zh: '返回', en: 'Back' },
  open: { zh: '打开', en: 'Open' },
  openNewTab: { zh: '在新标签页打开', en: 'Open in new tab' },
  play: { zh: '同步播放', en: 'Play together' },
  stop: { zh: '回到预览', en: 'Back to previews' },
  promptHead: { zh: '提示词', en: 'Prompt' },
  promptLang: { zh: '提示词语言', en: 'Prompt language' },
  copy: { zh: '复制', en: 'Copy' },
  copied: { zh: '已复制', en: 'Copied' },
  loadFail: { zh: '提示词没能加载。请通过本地服务器或线上地址打开本页。', en: 'The prompt didn’t load. Open this page through a web server.' },
});
const L = o => o[Home.lang];
const zh = () => Home.lang === 'zh';
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const qt = s => zh() ? `《${s}》` : `“${s}”`;
const workName = (r, m) => zh() ? `${qt(L(r.title))}，${m.name}` : `${qt(L(r.title))} by ${m.name}`;
const coverObserver = new IntersectionObserver(entries => {
  for (const { target, isIntersecting } of entries) if (isIntersecting) {
    target.srcset = target.dataset.srcset;
    target.src = target.dataset.src;
    coverObserver.unobserve(target);
  }
}, { rootMargin: '160px 360px' });

function coverImage(id, model, sizes, { deferred = false, priority = 'auto' } = {}) {
  const src = Home.cover(id, model), sources = Home.covers(id, model);
  const prefix = deferred ? 'data-' : '';
  return `<img ${prefix}src="${src}" ${prefix}srcset="${sources}" sizes="${sizes}" fetchpriority="${priority}" alt="" decoding="async" width="1200" height="750">`;
}

const { isRail, columns, compactColumns, sizes, comparisonSizes } = window.GALLERY_GRID;
document.documentElement.style.setProperty('--columns', columns);
document.documentElement.style.setProperty('--compact-columns', compactColumns);

let selectedModel = '';
const gallery = document.getElementById('gallery');
const modelFilter = document.getElementById('model-filter');
const groups = document.getElementById('gallery-groups');
const railResize = new ResizeObserver(entries => {
  for (const { target } of entries) updateRailState(target);
});

function updateRailState(rail) {
  const wrap = rail.closest('.work-rail-wrap');
  const section = rail.closest('section');
  const controls = section?.querySelector('.rail-controls');
  const maxScroll = Math.max(0, rail.scrollWidth - rail.clientWidth);
  const overflows = maxScroll > 2;
  const hasPrev = overflows && rail.scrollLeft > 2;
  const hasNext = overflows && rail.scrollLeft < maxScroll - 2;
  if (wrap) {
    wrap.classList.toggle('has-prev', hasPrev);
    wrap.classList.toggle('has-next', hasNext);
  }
  if (controls) {
    controls.hidden = !overflows;
    const prevBtn = controls.querySelector('[data-rail-dir="-1"]');
    const nextBtn = controls.querySelector('[data-rail-dir="1"]');
    if (prevBtn) prevBtn.disabled = !hasPrev;
    if (nextBtn) nextBtn.disabled = !hasNext;
  }
}

function stepRail(rail, dir) {
  const card = rail.querySelector('.work-card');
  const gap = parseFloat(getComputedStyle(rail).columnGap || getComputedStyle(rail).gap) || 20;
  const amount = card ? card.getBoundingClientRect().width + gap : rail.clientWidth * 0.75;
  rail.scrollBy({ left: dir * amount, behavior: Home.reducedMotion ? 'auto' : 'smooth' });
}

function updateModelFilter() {
  for (const button of modelFilter.querySelectorAll('[data-model-filter]')) {
    button.setAttribute('aria-pressed', button.dataset.modelFilter === selectedModel);
  }
}

const modelNameHtml = m => m.accentText
  ? `<span class="credit-model" style="--model-color:${m.color}">${esc(m.name)}</span>`
  : esc(m.name);

function renderModelFilter() {
  modelFilter.innerHTML = `<button class="model-choice" type="button" data-model-filter="">${Home.t('allWorks')}</button>` + Home.models().map(m =>
    `<button class="model-choice${m.accentText ? ' is-accent' : ''}" type="button" data-model-filter="${esc(m.id)}" style="--model-color:${m.color}" title="${esc(Home.t('filterModel') + ' ' + m.name)}">
      <span class="model-dot" aria-hidden="true"></span>${esc(m.short || m.name)}</button>`
  ).join('');
  updateModelFilter();
}

function renderGallery() {
  const filtered = Boolean(selectedModel);
  const useRail = isRail && !filtered;
  const workGroups = Home.prompts().map(p => {
    const runs = Home.runs(p.id).filter(({ model, run }) => !filtered || (model.id === selectedModel && run));
    return { p, runs };
  }).filter(({ runs }) => runs.length);
  hoverCell = focusCell = null;
  stopPreview({ clearCache: true });
  coverObserver.disconnect();
  railResize.disconnect();
  groups.classList.toggle('is-filtered', filtered);

  const firstRow = filtered ? columns : 1;
  groups.innerHTML = workGroups.map(({ p, runs }, ri) => {
    const hint = ri === 0 && !navigator.connection?.saveData
      ? `<span class="preview-hint">${Home.t('hint')}</span>` : '';
    const railControls = useRail ? `<span class="rail-controls" hidden>
      <button class="rail-btn" type="button" data-rail-dir="-1" aria-label="${esc(Home.t('scrollPrev'))}">‹</button>
      <button class="rail-btn" type="button" data-rail-dir="1" aria-label="${esc(Home.t('scrollNext'))}">›</button>
    </span>` : '';
    const actions = filtered ? '' : `<div class="group-actions">${hint}${railControls}<button class="text-button" type="button" data-open="${p.id}" aria-describedby="h-${p.id}">${Home.t('compare')}</button></div>`;
    const cards = runs.map(({ model: m, run: r }, ci) => {
      const credit = `<p class="credit">${modelNameHtml(m)}</p>`;
      if (!r) return `<article class="work-card" data-model="${esc(m.id)}">
        <div class="work-media empty">${Home.t('notYet')}</div><div class="work-caption">${credit}</div></article>`;
      const image = coverImage(p.id, m.id, sizes, { deferred: ri >= firstRow, priority: ri === 0 && ci === 0 ? 'high' : 'auto' });
      return `<article class="work-card" data-model="${esc(m.id)}">
        <a class="work-link" href="${Home.href(p.id, m.id)}">
          <div class="work-media">${image}</div>
          <div class="work-caption"><h3 class="work-title">${esc(L(r.title))}</h3>${credit}</div>
        </a></article>`;
    }).join('');
    const gridHtml = useRail
      ? `<div class="work-rail-wrap"><div class="work-grid is-rail">${cards}</div></div>`
      : `<div class="work-grid">${cards}</div>`;
    return `<section id="${p.id}" aria-labelledby="h-${p.id}">
      <div class="group-heading"><h2 id="h-${p.id}">${esc(L(p.brief))}</h2>${actions}</div>
      ${gridHtml}
    </section>`;
  }).join('') || `<p class="empty">${Home.t('notYet')}</p>`;
  groups.querySelectorAll('img[data-src]').forEach(img => coverObserver.observe(img));
  if (useRail) {
    groups.querySelectorAll('.work-grid.is-rail').forEach(rail => {
      rail.addEventListener('scroll', () => updateRailState(rail), { passive: true });
      railResize.observe(rail);
      updateRailState(rail);
    });
  }
}
gallery.addEventListener('click', e => {
  const filter = e.target.closest('[data-model-filter]');
  if (filter) {
    const model = filter.dataset.modelFilter;
    selectedModel = selectedModel === model ? '' : model;
    updateModelFilter();
    renderGallery();
    return;
  }
  const railBtn = e.target.closest('[data-rail-dir]');
  if (railBtn) {
    const rail = railBtn.closest('section')?.querySelector('.work-grid.is-rail');
    if (rail) stepRail(rail, Number(railBtn.dataset.railDir));
    return;
  }
  const o = e.target.closest('[data-open]');
  if (o) openLoupe(o.dataset.open, true);
});

/* A sustained hover or keyboard focus can mount one passive work. */
const canHover = matchMedia('(hover: hover) and (pointer: fine)');
const MAX_PREVIEW_CACHE = 3;
const prefetched = new Set();
const previewCache = new Map();
const supportsPrefetch = document.createElement('link').relList?.supports?.('prefetch');
let timer = 0, hoverCell = null, focusCell = null, wanted = null, liveCell = null, livePreview = null;
const allowAutoplay = () => !Home.reducedMotion && !navigator.connection?.saveData;
const playable = target => target?.closest?.('.work-link') ?? null;
const previewResize = new ResizeObserver(([entry]) => {
  if (entry.target === livePreview?.frame.parentElement) Home.sizeLive(livePreview, entry.contentRect.width);
});
const previewViewport = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (entry.target !== wanted || entry.isIntersecting) continue;
    if (hoverCell === wanted) hoverCell = null;
    if (focusCell === wanted) focusCell = null;
    stopPreview();
  }
});
function prefetchWork(href) {
  if (!href || prefetched.has(href) || location.protocol === 'file:') return;
  prefetched.add(href);
  if (supportsPrefetch) {
    const link = document.createElement('link');
    link.rel = 'prefetch';
    link.as = 'document';
    link.href = href;
    document.head.append(link);
  } else {
    fetch(href, { priority: 'low', credentials: 'same-origin' }).catch(() => prefetched.delete(href));
  }
}
function stopPreview({ clearCache = false } = {}) {
  clearTimeout(timer);
  wanted = null;
  previewViewport.disconnect();
  if (livePreview) {
    previewResize.disconnect();
    if (!clearCache && livePreview.ready && liveCell?.isConnected) {
      Home.activateLive(livePreview, false);
      livePreview.frame.classList.add('is-resting');
      previewCache.delete(liveCell);
      previewCache.set(liveCell, livePreview);
      while (previewCache.size > MAX_PREVIEW_CACHE) {
        const [oldCell, oldLive] = previewCache.entries().next().value;
        previewCache.delete(oldCell);
        Home.removeLive(oldLive);
      }
    } else {
      previewCache.delete(liveCell);
      Home.removeLive(livePreview);
    }
    livePreview = null;
    liveCell = null;
  }
  if (clearCache) {
    for (const live of previewCache.values()) Home.removeLive(live);
    previewCache.clear();
  }
}
function updatePreview() {
  const allowed = !openId && !document.hidden && allowAutoplay();
  const next = allowed ? hoverCell || focusCell : null;
  if (wanted === next) return;
  stopPreview({ clearCache: !allowAutoplay() });
  if (!next) return;
  wanted = next;
  previewViewport.observe(next);
  if (previewCache.has(next)) {
    timer = setTimeout(() => {
      const cached = previewCache.get(next);
      if (!cached) return;
      previewCache.delete(next);
      previewCache.set(next, cached);
      const host = next.querySelector('.work-media');
      liveCell = next;
      livePreview = cached;
      Home.sizeLive(cached, host.clientWidth);
      cached.frame.classList.remove('is-resting');
      Home.activateLive(cached, true);
      previewResize.observe(host);
    }, 60);
    return;
  }
  prefetchWork(next.href);
  timer = setTimeout(() => {
    const host = next.querySelector('.work-media');
    liveCell = next;
    livePreview = Home.mountLive(host, next.href, next.innerText);
    previewResize.observe(host);
  }, 150);
}
gallery.addEventListener('pointerover', e => {
  if (!canHover.matches || e.pointerType === 'touch') return;
  hoverCell = playable(e.target);
  updatePreview();
});
gallery.addEventListener('pointerout', e => {
  if (!hoverCell || playable(e.relatedTarget) === hoverCell) return;
  hoverCell = null;
  updatePreview();
});
gallery.addEventListener('focusin', e => {
  focusCell = e.target.matches('.work-link:focus-visible') ? playable(e.target) : null;
  updatePreview();
});
gallery.addEventListener('focusout', e => {
  if (focusCell !== playable(e.target)) return;
  focusCell = null;
  updatePreview();
});

/* ---- the loupe ---- */
const page = document.getElementById('page'), loupe = document.getElementById('loupe'), spread = document.getElementById('spread'), promptEl = document.getElementById('prompt');
const loupeModelsEl = document.getElementById('loupe-models');
const playButton = document.getElementById('lplay');
let openId = null, pushed = false, promptLang = Home.lang, lastFocus = null;
let comparison = null, spreadVisible = false;
const loupeSelected = new Set(Home.models().map(m => m.id));

function renderLoupeModels() {
  const allModels = Home.models();
  const isSubset = loupeSelected.size < allModels.length;
  const resetBtn = isSubset
    ? `<button class="model-choice" type="button" data-loupe-reset>${Home.t('showAllModels')}</button>`
    : '';
  loupeModelsEl.innerHTML = allModels.map(m => {
    const on = loupeSelected.has(m.id);
    return `<button class="model-choice${m.accentText ? ' is-accent' : ''}" type="button" data-loupe-model="${esc(m.id)}" aria-pressed="${on}" style="--model-color:${m.color}" title="${esc(Home.t('toggleModel') + ' ' + m.name)}">
      <span class="model-dot" aria-hidden="true"></span>${esc(m.short || m.name)}</button>`;
  }).join('') + resetBtn;
}

loupeModelsEl.addEventListener('click', e => {
  if (e.target.closest('[data-loupe-reset]')) {
    for (const m of Home.models()) loupeSelected.add(m.id);
    fillLoupe(Boolean(comparison));
    return;
  }
  const btn = e.target.closest('[data-loupe-model]');
  if (!btn) return;
  const id = btn.dataset.loupeModel;
  if (loupeSelected.has(id)) {
    if (loupeSelected.size <= 1) return;
    loupeSelected.delete(id);
  } else {
    loupeSelected.add(id);
  }
  fillLoupe(Boolean(comparison));
});

function updateComparisonActivity() {
  if (!comparison?.ready) return;
  const active = spreadVisible && !document.hidden;
  for (const live of comparison.lives.values()) Home.activateLive(live, active);
}
const spreadViewport = new IntersectionObserver(([entry]) => {
  spreadVisible = entry.isIntersecting;
  updateComparisonActivity();
}, { root: loupe });
spreadViewport.observe(spread);
const comparisonResize = new ResizeObserver(entries => {
  for (const { target, contentRect } of entries) {
    const live = comparison?.lives.get(target);
    if (live) Home.sizeLive(live, contentRect.width);
  }
});

function stopComparison() {
  if (!comparison) return;
  clearTimeout(comparison.timeout);
  comparisonResize.disconnect();
  for (const live of comparison.lives.values()) Home.removeLive(live);
  comparison = null;
  playButton.textContent = Home.t('play');
}

function startComparison() {
  const links = [...spread.querySelectorAll('.work-open')];
  if (!links.length) return;
  const state = { lives: new Map(), ready: false };
  comparison = state;
  playButton.textContent = Home.t('stop');
  const pending = links.map(link => new Promise(resolve => {
    const host = link.closest('article').querySelector('.work-media');
    const live = Home.mountLive(host, link.href, link.getAttribute('aria-label'), { active: false, onPrepare: resolve });
    state.lives.set(host, live);
    comparisonResize.observe(host);
  }));
  const start = () => {
    if (comparison !== state || state.ready) return;
    clearTimeout(state.timeout);
    state.ready = true;
    updateComparisonActivity();
  };
  // Release all animation loops together. Let the available works start if one is slow to load.
  state.timeout = setTimeout(start, 4000);
  Promise.all(pending).then(start);
}

playButton.onclick = () => {
  if (comparison) stopComparison();
  else startComparison();
};
document.addEventListener('visibilitychange', () => {
  updatePreview();
  updateComparisonActivity();
});
Home.motion.addEventListener('change', updatePreview);

function fillLoupe(play = Boolean(comparison)) {
  const p = Home.find(openId), allRuns = Home.runs(openId), all = Home.prompts(), i = all.indexOf(p);
  const runs = allRuns.filter(({ model }) => loupeSelected.has(model.id));
  const visible = runs.length ? runs : allRuns;
  const loupeCols = visible.length === 4 ? 2 : Math.min(visible.length, 3);
  const loupeCompactCols = Math.min(visible.length, 2);
  stopComparison();
  renderLoupeModels();
  document.getElementById('lt').textContent = L(p.brief);
  document.getElementById('lprev').disabled = i === 0;
  document.getElementById('lnext').disabled = i === all.length - 1;
  spread.style.setProperty('--loupe-columns', loupeCols);
  spread.style.setProperty('--loupe-compact-columns', loupeCompactCols);
  spread.classList.toggle('is-single', visible.length === 1);
  spread.innerHTML = visible.map(({ model: m, run: r }) => {
    const creditModel = modelNameHtml(m);
    if (!r) return `<article><div class="work-media empty">${Home.t('notYet')}</div>
      <div class="note"><h3 class="work-title">${creditModel}</h3></div></article>`;
    const name = workName(r, m), href = Home.href(p.id, m.id);
    return `<article>
      <div class="work-media">${coverImage(p.id, m.id, comparisonSizes)}</div>
      <div class="note">
        <div class="note-heading">
          <div><h3 class="work-title">${esc(L(r.title))}</h3>
            <p class="credit">${creditModel} / ${esc(L(r.medium))}</p></div>
          <a class="work-open" href="${href}" target="_blank" rel="noopener" aria-label="${esc(Home.t('openNewTab') + ' · ' + name)}">${Home.t('open')}</a>
        </div>
        <p class="description">${esc(L(r.blurb))}</p>
      </div>
    </article>`;
  }).join('');
  playButton.hidden = !visible.some(({ run }) => run);
  playButton.textContent = Home.t('play');
  if (play) startComparison();
}
async function showPrompt() {
  const id = openId, l = promptLang;
  loupe.querySelectorAll('[data-pl]').forEach(b => b.setAttribute('aria-pressed', b.dataset.pl === l));
  promptEl.lang = l === 'zh' ? 'zh-CN' : 'en';
  try { const { html } = await Home.prompt(id, l); if (id === openId && l === promptLang) promptEl.innerHTML = html; }
  catch { if (id === openId) promptEl.innerHTML = `<p class="err">${Home.t('loadFail')}</p>`; }
}
function show(id) {
  const opening = !openId;
  if (opening) {
    lastFocus = document.activeElement;
    hoverCell = focusCell = null;
    stopPreview({ clearCache: true });
    loupe.hidden = false;
    page.inert = true; document.body.style.overflow = 'hidden';
  }
  openId = id; promptLang = Home.lang; loupe.scrollTop = 0;
  fillLoupe(opening ? allowAutoplay() : Boolean(comparison)); showPrompt();
  if (opening) document.getElementById('lclose').focus({ preventScroll: true });
}
function hide() {
  if (!openId) return;
  stopComparison(); openId = null; pushed = false;
  loupe.hidden = true; page.inert = false; document.body.style.overflow = '';
  lastFocus && lastFocus.focus();
}
const url = id => location.pathname + location.search + (id ? '#' + id : '');
function openLoupe(id, push) {
  if (selectedModel || !Home.find(id)) return;
  if (push && !openId) { history.pushState({ loupe: true }, '', url(id)); pushed = true; }
  else history.replaceState(history.state, '', url(id));
  show(id);
}
function closeLoupe() {
  if (pushed) history.back(); // popstate does the rest
  else { history.replaceState(null, '', url()); hide(); }
}
function step(d) {
  const all = Home.prompts(), i = all.findIndex(p => p.id === openId), n = all[i + d];
  if (n) openLoupe(n.id, false);
}
addEventListener('popstate', () => {
  const id = decodeURIComponent(location.hash.slice(1));
  const prompt = Home.find(id);
  if (prompt && !selectedModel) show(id);
  else {
    if (prompt) history.replaceState(null, '', url());
    hide();
  }
});
document.getElementById('lclose').onclick = closeLoupe;
document.getElementById('lprev').onclick = () => step(-1);
document.getElementById('lnext').onclick = () => step(1);
addEventListener('keydown', e => {
  if (!openId || e.altKey || e.ctrlKey || e.metaKey) return;
  if (e.key === 'Escape') closeLoupe();
  else if (e.key === 'ArrowLeft') step(-1);
  else if (e.key === 'ArrowRight') step(1);
});
loupe.querySelectorAll('[data-pl]').forEach(b => b.onclick = () => { promptLang = b.dataset.pl; showPrompt(); });
document.getElementById('copy').onclick = async e => {
  const btn = e.currentTarget, note = document.getElementById('copied');
  try {
    if (await Home.copy((await Home.prompt(openId, promptLang)).text)) {
      btn.textContent = note.textContent = Home.t('copied');
      setTimeout(() => { btn.textContent = Home.t('copy'); note.textContent = ''; }, 1600);
    }
  } catch { promptEl.innerHTML = `<p class="err">${Home.t('loadFail')}</p>`; }
};

document.getElementById('lang').onclick = () => Home.toggle();
document.addEventListener('langchange', () => {
  renderModelFilter();
  renderGallery();
  if (openId) { fillLoupe(); promptLang = Home.lang; showPrompt(); }
});
renderModelFilter();
renderGallery();
const first = decodeURIComponent(location.hash.slice(1));
if (Home.find(first)) openLoupe(first, false);
