import { renderFooter, renderHeader, renderSettings } from './components/header.js';
import { renderPage } from './pages/pages.js';
import { loadCatalog } from './services/catalog-service.js';
import { navigate, startRouter } from './services/router.js';
import { store } from './state/store.js';
import { readStorage, writeStorage } from './lib/storage.js';

const app = document.querySelector('#app');
const model = { catalog: [], path: '/', id: null, search: '', genre: 'Tümü', source: 'Demo içerik', status: '', apiKey: readStorage('filmizle:tmdb-key', '') };
let controller;
let renderQueued = false;

function render() {
  app.innerHTML = `${renderHeader(model.path, store.getState())}<main id="main-content">${renderPage(model.path, model.id, model.catalog, store.getState(), model.search, model.genre, model.source, model.status)}</main>${renderFooter()}${renderSettings(model.apiKey)}<div class="toast" role="status" aria-live="polite"></div>`;
}
function scheduleRender() {
  if (renderQueued) return;
  renderQueued = true;
  requestAnimationFrame(() => { renderQueued = false; render(); });
}
function updateRoute(route) {
  model.path = route.path;
  model.id = route.id;
  model.search = '';
  model.genre = 'Tümü';
  scheduleRender();
  window.scrollTo({ top: 0, behavior: 'instant' });
}
async function refreshCatalog() {
  controller?.abort();
  controller = new AbortController();
  const current = controller;
  model.status = model.apiKey ? 'Güncel katalog yükleniyor…' : '';
  scheduleRender();
  try {
    const result = await loadCatalog(model.apiKey, current.signal);
    if (current !== controller) return;
    model.catalog = result.items;
    model.source = result.source;
    model.status = '';
  } catch (error) {
    if (error.name === 'AbortError' || current !== controller) return;
    model.catalog = (await loadCatalog('', current.signal)).items;
    model.source = 'Demo içerik';
    model.status = `${error.message} Demo içerik gösteriliyor.`;
  }
  scheduleRender();
}
function toast(message) {
  const element = document.querySelector('.toast');
  if (!element) return;
  element.textContent = message;
  element.classList.add('visible');
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => element.classList.remove('visible'), 2200);
}

app.addEventListener('click', event => {
  const action = event.target.closest('[data-action]');
  const route = event.target.closest('[data-route]');
  if (route) { navigate(route.dataset.route); return; }
  if (!action) return;
  const { action: name, list, id } = action.dataset;
  if (name === 'settings') {
    const dialog = document.querySelector('#settings-dialog');
    document.querySelector('#api-key').value = model.apiKey;
    dialog.showModal();
  }
  if (name === 'menu') document.querySelector('.main-nav')?.classList.toggle('menu-open');
  if (name === 'genre') { model.genre = action.dataset.genre; scheduleRender(); }
  if (name === 'scroll-catalog') document.querySelector('#catalog')?.scrollIntoView({ behavior: 'smooth' });
  if (name === 'toggle') {
    store.toggle(list, id);
    toast(({ watchlist: 'İzleme listesi güncellendi', favorites: 'Favoriler güncellendi', watched: 'İzlediklerin güncellendi' })[list] || 'Liste güncellendi');
  }
  if (name === 'rate') { store.setRating(id, action.dataset.rating); toast('Puanın kaydedildi'); }
  if (name === 'clear-key') {
    model.apiKey = '';
    writeStorage('filmizle:tmdb-key', '');
    document.querySelector('#settings-dialog').close();
    refreshCatalog();
  }
  if (name === 'save-key') {
    const key = document.querySelector('#api-key').value.trim();
    if (!key) { document.querySelector('#settings-feedback').textContent = 'Lütfen geçerli bir token gir.'; return; }
    model.apiKey = key;
    writeStorage('filmizle:tmdb-key', document.querySelector('#remember-key').checked ? key : '');
    document.querySelector('#settings-dialog').close();
    refreshCatalog();
  }
});
app.addEventListener('input', event => {
  if (event.target.id !== 'search-input') return;
  model.search = event.target.value;
  const cursor = event.target.selectionStart;
  scheduleRender();
  requestAnimationFrame(() => {
    const input = document.querySelector('#search-input');
    input?.focus();
    input?.setSelectionRange(cursor, cursor);
  });
});
app.addEventListener('keydown', event => {
  if (event.key === 'Escape') document.querySelector('.main-nav')?.classList.remove('menu-open');
});
store.subscribe(scheduleRender);
startRouter(updateRoute);
refreshCatalog();
