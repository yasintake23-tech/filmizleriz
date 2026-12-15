import test from 'node:test';
import assert from 'node:assert/strict';

class MemoryStorage {
  values = new Map();
  getItem(key) { return this.values.get(key) ?? null; }
  setItem(key, value) { this.values.set(key, String(value)); }
  removeItem(key) { this.values.delete(key); }
}

globalThis.localStorage = new MemoryStorage();
const [{ demoTitles }, { escapeHTML, formatMediaType }, { loadCatalog }, { store }] = await Promise.all([
  import('../src/data/catalog.js'), import('../src/lib/format.js'),
  import('../src/services/catalog-service.js'), import('../src/state/store.js')
]);

test('demo catalog has varied movies and series with required fields', () => {
  assert.ok(demoTitles.length >= 10);
  assert.ok(demoTitles.some(item => item.type === 'movie'));
  assert.ok(demoTitles.some(item => item.type === 'tv'));
  for (const item of demoTitles) {
    assert.ok(item.id && item.title && item.year && item.genres.length);
    assert.ok(item.rating >= 0 && item.rating <= 10);
  }
});

test('catalog service uses demo content when no TMDB key is configured', async () => {
  const result = await loadCatalog('');
  assert.equal(result.source, 'Demo içerik');
  assert.equal(result.items, demoTitles);
});

test('HTML text escapes special characters', () => {
  assert.equal(escapeHTML(`<script a="b">it's</script>`), '&lt;script a=&quot;b&quot;&gt;it&#39;s&lt;/script&gt;');
});

test('media type labels are localized', () => {
  assert.equal(formatMediaType('movie'), 'Film');
  assert.equal(formatMediaType('tv'), 'Dizi');
});

test('watch lists persist toggles and notify subscribers', () => {
  const seen = [];
  const unsubscribe = store.subscribe(state => seen.push(state.watchlist.size));
  store.toggle('watchlist', 'dune2');
  assert.equal(store.has('watchlist', 'dune2'), true);
  assert.deepEqual(JSON.parse(localStorage.getItem('filmizle:watchlist')), ['dune2']);
  store.toggle('watchlist', 'dune2');
  assert.equal(store.has('watchlist', 'dune2'), false);
  assert.deepEqual(seen, [1, 0]);
  unsubscribe();
});

test('personal ratings persist by content id', () => {
  store.setRating('arcane', 4);
  assert.equal(store.getState().ratings.arcane, 4);
  assert.equal(JSON.parse(localStorage.getItem('filmizle:ratings')).arcane, 4);
});
