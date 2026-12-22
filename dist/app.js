'use strict';

const $ = id => document.getElementById(id);
const root = document.documentElement;
const assetRoot = root.dataset.assetRoot || 'assets';
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const preferenceKey = 'little-states-preferences';
const downloadIcon = '<svg class="icon" aria-hidden="true"><use href="#download"/></svg>';

let saved = {};
try {
  saved = JSON.parse(localStorage.getItem(preferenceKey)) || {};
} catch {
  // The gallery also works when storage is unavailable, including offline.
}

const state = {
  // Older versions saved the default language even without a user choice.
  lang: saved.language === 'zh' ? 'zh' : 'en',
  theme: saved.theme === 'dark' ? 'dark' : 'light',
  motion: ['static', 'animated'].includes(saved.motion)
    ? saved.motion
    : reducedMotion.matches ? 'static' : 'animated',
  product: 'all',
  query: '',
  selected: null,
};
let items = [];
let loadStatus = 'loading';

const copy = {
  zh: {
    title: '缺省插图库',
    examples: '应用示例',
    toIndex: '返回目录',
    creditGuide: '署名说明',
    copyCredit: '复制署名',
    copyLink: '复制链接',
    copySvg: '复制 SVG',
    copied: '已复制到剪贴板',
    creditCopied: '已复制署名。若有修改，请注明改动。',
    manual: '请选择下方内容并手动复制',
    svgError: '无法读取 SVG，请下载原文件。',
    scenes: [
      ['我的文档', '新建一份文档，记下第一个想法。', '新建文档'],
      ['搜索', '换个关键词，或清除当前搜索。', '清除搜索'],
      ['今日待办', '今天的任务都完成了，休息一下吧。', '查看已完成'],
    ],
    heroLead: '为界面状态',
    heroSerif: '配一张插图',
    intro: '手绘插图库，覆盖空内容、加载、异常和操作反馈。提供明暗主题、静态与动画版本。',
    coverCaption: '当前没有文档 · 没有搜索结果 · 计时已暂停',
    catalog: '插图目录',
    browse: '浏览插图',
    navigation: '站点导航',
    license: '使用许可',
    downloadAll: '下载全部',
    downloadIndex: '下载清单',
    light: '浅色',
    dark: '暗色',
    static: '静态',
    animated: '动态',
    themeLabel: '主题',
    motionLabel: '播放方式',
    download: '下载',
    reset: '清除筛选',
    noResults: '没有找到相关插图',
    search: '搜索插图…',
    searchLabel: '搜索插图',
    productFilter: '筛选产品',
    all: '全部产品',
    shared: '通用',
    document: '文档',
    capture: '截图',
    tasks: '待办',
    clock: '时钟',
    format: '下载格式',
    close: '关闭预览',
    view: '查看插图',
    count: n => `${n} 种插图场景`,
    loading: '正在加载插图…',
    loadError: '无法载入插图。',
    retry: '重新加载',
    catalogJson: '状态映射 JSON',
    instructions: '使用说明',
  },
  en: {
    title: 'Illustrations for UI states',
    examples: 'In context',
    toIndex: 'Back to index',
    creditGuide: 'Attribution',
    copyCredit: 'Copy credit',
    copyLink: 'Copy link',
    copySvg: 'Copy SVG',
    copied: 'Copied to clipboard',
    creditCopied: 'Credit copied. Note any changes you make.',
    manual: 'Select the text below and copy it manually.',
    svgError: 'Could not read the SVG. Download the file instead.',
    scenes: [
      ['My documents', 'Create a document to capture your first idea.', 'New document'],
      ['Search', 'Try another keyword or clear your search.', 'Clear search'],
      ['Today', 'Everything is done for today. Take a break.', 'View completed'],
    ],
    heroLead: 'Illustrations',
    heroSerif: 'for UI states',
    intro: '120 hand-drawn illustrations for empty states, loading screens, errors, permissions, and feedback. Still or animated, in light and dark themes.',
    coverCaption: 'No documents · No search results · Timer paused',
    catalog: 'Illustration index',
    browse: 'Browse illustrations',
    navigation: 'Site navigation',
    license: 'License',
    downloadAll: 'Download all',
    downloadIndex: 'Download index',
    light: 'Light',
    dark: 'Dark',
    static: 'Still',
    animated: 'Motion',
    themeLabel: 'Theme',
    motionLabel: 'Playback',
    download: 'Download',
    reset: 'Clear filters',
    noResults: 'No illustrations found',
    search: 'Search illustrations…',
    searchLabel: 'Search illustrations',
    productFilter: 'Filter by product',
    all: 'All products',
    shared: 'Shared',
    document: 'Documents',
    capture: 'Capture',
    tasks: 'To-do',
    clock: 'Clocks',
    format: 'Download format',
    close: 'Close preview',
    view: 'View illustration',
    count: n => `${n} ${n === 1 ? 'illustration' : 'illustrations'}`,
    loading: 'Loading illustrations…',
    loadError: 'Could not load the illustrations.',
    retry: 'Try again',
    catalogJson: 'Catalog JSON',
    instructions: 'Usage notes',
  },
};

const products = [
  ['all', 'all'], ['通用', 'shared'], ['文档', 'document'],
  ['截图', 'capture'], ['待办', 'tasks'], ['时钟', 'clock'],
];

const categories = {
  空内容: 'Empty content',
  查找: 'Search and filters',
  网络: 'Connection',
  异常: 'Errors',
  权限: 'Permissions',
  内容失效: 'Unavailable content',
  文件操作: 'File operations',
  存储: 'Storage',
  同步: 'Sync',
  协作: 'Collaboration',
  功能限制: 'Feature limits',
  截图工具: 'Capture',
  待办工具: 'To-do',
  时钟工具: 'Clocks',
  操作结果: 'Feedback',
  进行中: 'In progress',
};

const fileFormats = {
  svg: ['svg', 'svg'],
  png: ['png', 'png'],
  motion: ['animated-svg', 'svg'],
  webp: ['animated-webp', 'webp'],
  gif: ['animated-gif', 'gif'],
};

const t = key => copy[state.lang][key];
const title = item => state.lang === 'zh' ? item.name : item.en;
const category = item => state.lang === 'zh' ? item.category : categories[item.category] || item.category;

function asset(item, format) {
  const [dir, ext] = fileFormats[format];
  return `${assetRoot}/${state.theme}/${dir}/${item.id}.${ext}`;
}

function display(item) {
  return asset(item, state.motion === 'animated' ? 'webp' : 'svg');
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[char]);
}

function render() {
  root.lang = state.lang === 'zh' ? 'zh-CN' : 'en';
  root.dataset.theme = state.theme;
  document.querySelector('meta[name="theme-color"]').content = state.theme === 'dark' ? '#141413' : '#faf9f5';
  document.title = t('title') + ' · Little States';

  document.querySelectorAll('[data-t]').forEach(el => el.textContent = t(el.dataset.t));
  document.querySelectorAll('[data-aria]').forEach(el => el.setAttribute('aria-label', t(el.dataset.aria)));
  $('language').lang = state.lang === 'zh' ? 'en' : 'zh-CN';
  $('language').textContent = state.lang === 'zh' ? 'EN' : '中文';
  $('language').setAttribute('aria-label', state.lang === 'zh' ? 'Switch to English' : '切换为中文');
  $('search').placeholder = t('search');

  $('product').replaceChildren(...products.map(([id, key]) => new Option(t(key), id)));
  $('product').value = state.product;
  document.querySelectorAll('button[data-theme]').forEach(button => {
    button.setAttribute('aria-pressed', button.dataset.theme === state.theme);
  });
  document.querySelectorAll('button[data-motion]').forEach(button => {
    button.setAttribute('aria-pressed', button.dataset.motion === state.motion);
  });

  renderGallery();
  renderExamples();
  if (state.selected) renderDetail();

  try {
    const {lang, theme, motion} = state;
    localStorage.setItem(preferenceKey, JSON.stringify({language: lang, theme, motion}));
  } catch {
    // Preferences are still kept for the current view.
  }
}

function renderExamples() {
  const ids = ['no-documents', 'no-search-results', 'today-complete'];
  $('examples').hidden = loadStatus !== 'ready';
  if (loadStatus !== 'ready') return;
  $('example-grid').innerHTML = ids.map((id, i) => {
    const item = items.find(entry => entry.id === id);
    if (!item) return '';
    const [label, description, action] = t('scenes')[i];
    return `<article class="example">
      <div class="mock">
        <div class="mock-bar">${label}</div>
        <img loading="lazy" width="192" height="108" src="${display(item)}" alt="">
        <h3>${escapeHtml(title(item))}</h3>
        <p>${description}</p>
        <span>${action}</span>
      </div>
      <button class="text-link" type="button" data-id="${id}">${t('view')} · ${item.number}</button>
    </article>`;
  }).join('');
}

function renderCard(item) {
  const text = escapeHtml(title(item));
  const animated = state.motion === 'animated';
  return `<article class="card">
    <button type="button" class="card-art" data-id="${item.id}" aria-label="${t('view')}: ${text}">
      <img src="${display(item)}" alt="" loading="lazy" width="384" height="216">
    </button>
    <div class="card-label">
      <div>
        <p class="category">${escapeHtml(category(item))}</p>
        <h3>${text}</h3>
      </div>
      <a class="icon-button card-download" href="${asset(item, animated ? 'motion' : 'svg')}"
        download="${item.id}-${state.theme}${animated ? '-motion' : ''}.svg" aria-label="${t('download')}: ${text}">${downloadIcon}</a>
    </div>
  </article>`;
}

function renderGallery() {
  const query = state.query.trim().toLowerCase();
  const list = items.filter(item => {
    const inProduct = state.product === 'all' || item.product === state.product ||
      (state.product !== '通用' && item.product === '通用');
    return inProduct && [item.name, item.en, item.id, item.scenario, item.descriptionEn, item.category, categories[item.category]]
      .join(' ').toLowerCase().includes(query);
  });

  $('count').textContent = loadStatus === 'ready' ? t('count')(list.length) : t(loadStatus);
  $('empty').hidden = loadStatus !== 'ready' || list.length > 0;
  $('load-error').hidden = loadStatus !== 'loadError';
  $('reset').hidden = loadStatus !== 'ready' || (!state.query && state.product === 'all');
  $('gallery').setAttribute('aria-busy', loadStatus === 'loading');
  $('gallery').innerHTML = list.map(renderCard).join('');
}

function renderDetail() {
  const item = state.selected;
  const selectedFormat = $('download-format').value;
  $('detail-index').textContent = `${item.number} / ${items.length}`;
  $('detail-category').textContent = category(item);
  $('detail-title').textContent = title(item);
  $('detail-description').textContent = state.lang === 'zh' ? item.scenario : item.descriptionEn;

  $('detail-image').alt = title(item);

  const still = [['svg', 'SVG'], ['png', 'PNG · 4×']];
  const animated = [['motion', 'SVG · ' + t('animated')], ['webp', 'WebP · 2×'], ['gif', 'GIF · 2×']];
  const options = state.motion === 'animated' ? [...animated, ...still] : [...still, ...animated];
  $('download-format').replaceChildren(...options.map(([id, label]) => new Option(label, id)));
  $('download-format').value = options.some(([id]) => id === selectedFormat) ? selectedFormat : options[0][0];
  renderDownload();
}

function renderDownload() {
  const format = $('download-format').value;
  const url = asset(state.selected, format);
  $('detail-image').src = url;
  const motion = ['motion', 'webp', 'gif'].includes(format) ? '-motion' : '';
  $('download-one').href = url;
  $('download-one').download = `${state.selected.id}-${state.theme}${motion}.${fileFormats[format][1]}`;
  $('detail-filename').textContent = $('download-one').download;
  resetCopy();
  const svgUrl = asset(state.selected, motion ? 'motion' : 'svg');
  const embedded = $('svg-data');
  const button = $('copy-svg');
  button.disabled = true;
  const request = ++svgRequest;
  svgText = '';
  if (embedded) {
    offlineSvgs ??= JSON.parse(embedded.textContent);
    svgText = offlineSvgs[svgUrl];
    button.disabled = false;
  } else {
    fetch(svgUrl).then(response => {
      if (!response.ok) throw new Error();
      return response.text();
    }).then(text => {
      if (request === svgRequest && text.trimStart().startsWith('<svg')) svgText = text;
    }).catch(() => {
      // Keep the download action available even if clipboard preparation fails.
    }).finally(() => {
      if (request === svgRequest) button.disabled = false;
    });
  }
}

function reset() {
  state.query = '';
  state.product = 'all';
  $('search').value = '';
  $('product').value = 'all';
  renderGallery();
  $('search').focus();
}

async function loadCatalog() {
  loadStatus = 'loading';
  renderGallery();
  try {
    const embedded = $('catalog-data');
    let catalog;
    if (embedded) {
      catalog = JSON.parse(embedded.textContent);
    } else {
      const response = await fetch('./catalog.json');
      if (!response.ok) throw new Error('Catalog request failed');
      catalog = await response.json();
    }
    if (!Array.isArray(catalog?.states)) throw new Error('Invalid catalog');
    items = catalog.states;
    loadStatus = 'ready';
  } catch {
    items = [];
    loadStatus = 'loadError';
  }
  renderGallery();
  renderExamples();
  fromLocation();
  if (location.hash === '#examples' || location.hash === '#license') {
    $(location.hash.slice(1)).scrollIntoView();
  }
}

$('language').onclick = () => {
  state.lang = state.lang === 'zh' ? 'en' : 'zh';
  render();
};

$('theme-controls').onclick = event => {
  const button = event.target.closest('button[data-theme]');
  if (!button || state.theme === button.dataset.theme) return;
  state.theme = button.dataset.theme;
  render();
};

$('motion-controls').onclick = event => {
  const button = event.target.closest('button[data-motion]');
  if (!button || state.motion === button.dataset.motion) return;
  state.motion = button.dataset.motion;
  render();
};

$('search').oninput = event => {
  state.query = event.target.value;
  renderGallery();
};

$('product').onchange = event => {
  state.product = event.target.value;
  renderGallery();
};

$('reset').onclick = reset;
$('empty-reset').onclick = reset;
$('retry').onclick = loadCatalog;

const detail = $('detail');
let svgText = '';
let svgRequest = 0;
let offlineSvgs;
const offline = Boolean($('catalog-data'));
const canonical = document.querySelector('link[rel="canonical"]')?.href;
$('copy-link').hidden = offline || !/^https?:$/.test(location.protocol);

function resetCopy() {
  $('manual-copy').hidden = true;
  $('copy-status').textContent = '';
}

async function copyText(text, message = 'copied') {
  resetCopy();
  const request = svgRequest;
  try {
    await navigator.clipboard.writeText(text);
    if (request === svgRequest) $('copy-status').textContent = t(message);
  } catch {
    if (request !== svgRequest || !detail.open) return;
    const field = $('manual-copy');
    field.value = text;
    field.hidden = false;
    field.focus();
    field.select();
    $('copy-status').textContent = t('manual');
  }
}

$('copy-svg').onclick = () => {
  if (svgText) copyText(svgText);
  else $('copy-status').textContent = t('svgError');
};
$('copy-link').onclick = () => {
  const url = new URL(canonical || location.href);
  url.search = '';
  url.hash = 'scene/' + state.selected.id;
  copyText(url.href);
};
$('copy-credit').onclick = () => {
  const source = canonical ? ` (${canonical}#scene/${state.selected.id})` : '';
  const note = state.lang === 'zh' ? '未修改' : 'Unmodified';
  copyText(`Little States — ${title(state.selected)}${source} © 2026 Eddie Wu · CC BY 4.0 https://creativecommons.org/licenses/by/4.0/ · ${note}`, 'creditCopied');
};

function showItem(item) {
  state.selected = item;
  $('download-format').replaceChildren();
  renderDetail();
  if (!detail.open) detail.showModal();
  detail.scrollTop = 0;
}

function fromLocation() {
  if (loadStatus !== 'ready') return;
  const item = items.find(entry => location.hash === '#scene/' + entry.id);
  if (item && item !== state.selected) showItem(item);
  if (!item && detail.open) detail.close();
}
window.addEventListener('hashchange', fromLocation);

function openCard(event) {
  const button = event.target.closest('button[data-id]');
  if (!button) return;
  const item = items.find(entry => entry.id === button.dataset.id);
  if (!item) return;
  if (!offline) {
    history.pushState({previous: location.hash}, '', '#scene/' + item.id);
  }
  showItem(item);
}
$('gallery').onclick = openCard;
$('example-grid').onclick = openCard;
$('close-detail').onclick = () => detail.close();
detail.addEventListener('close', () => {
  if (detail.open) return;
  state.selected = null;
  if (!offline && location.hash.startsWith('#scene/')) {
    if (history.state?.previous !== undefined) history.back();
    else history.replaceState(null, '', location.pathname + location.search);
  }
});
detail.onclick = event => {
  if (event.target !== detail) return;
  const rect = detail.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom) detail.close();
};
$('download-format').onchange = renderDownload;

document.addEventListener('keydown', event => {
  const editing = event.target.matches('input, select, textarea, [contenteditable]');
  if (event.key === '/' && !detail.open && !editing) {
    event.preventDefault();
    $('search').focus();
  }
});

reducedMotion.addEventListener('change', event => {
  if (event.matches) {
    state.motion = 'static';
    render();
  }
});

render();
loadCatalog();
