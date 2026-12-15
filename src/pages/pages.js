import { renderMediaCard } from '../components/media-card.js';
import { escapeHTML, formatMediaType } from '../lib/format.js';

const collections = {
  '/': { title: 'Sıradaki favorin burada.', subtitle: 'Bu akşam başka bir dünyaya kaç.', eyebrow: 'İYİ HİKÂYELER BURADA BAŞLAR', description: 'Merak ettiğin hikâyeleri keşfet. Listeni oluştur, ne izlediğini takip et.', action: 'Kataloğu keşfet', id: 'catalog' },
  '/filmler': { title: 'Perde açılsın.', subtitle: 'Bu haftanın konuşulan filmleri.', eyebrow: 'UZUN METRAJ', description: 'Film gecene eşlik edecek hikâyeyi bul.', action: 'Filmlere göz at', id: 'catalog' },
  '/diziler': { title: 'Bir bölüm daha.', subtitle: 'Yeni dünyalar, bölüm bölüm.', eyebrow: 'DİZİ ARŞİVİ', description: 'Yeni bir diziye başla veya kaldığın diziyi takip listene ekle.', action: 'Dizileri keşfet', id: 'catalog' }
};

function searchControls(search, genre) {
  const genres = ['Tümü', 'Aksiyon', 'Dram', 'Komedi', 'Animasyon', 'Bilim kurgu', 'Gerilim'];
  return `<div class="catalog-toolbar"><div class="filters" role="group" aria-label="Tür filtresi">${genres.map(name => `<button type="button" class="filter-chip ${genre === name ? 'selected' : ''}" data-action="genre" data-genre="${escapeHTML(name)}">${name}</button>`).join('')}</div><label class="search-box"><span aria-hidden="true">⌕</span><input id="search-input" type="search" placeholder="Bir başlık ara…" value="${escapeHTML(search)}" autocomplete="off" aria-label="Film veya dizi ara"></label></div>`;
}

function heroPage(collection, items, state, search, genre, source, status) {
  const featured = items.find(item => item.id === 'dune2') || items[0];
  return `<section class="hero" style="--hero-image:url('${escapeHTML(featured?.backdrop || featured?.poster || '')}')"><div class="hero-grain"></div><div class="hero-content"><div class="eyebrow"><span class="live-dot"></span>${collection.eyebrow}</div><h1>${collection.title}</h1><p>${collection.description}</p><button class="primary-button" data-action="scroll-catalog">${collection.action}<span aria-hidden="true">↘</span></button><div class="hero-note">●&nbsp; Haftanın öne çıkanları</div></div><div class="hero-caption"><span>ÖNE ÇIKAN</span><strong>${escapeHTML(featured?.title || 'Filmizle seçkisi')}</strong><span>${featured?.year || ''}&nbsp; · &nbsp;★ ${Number(featured?.rating || 0).toFixed(1)}</span></div><div class="hero-index">01 <span>—</span> 04</div></section><section class="section-wrap catalog" id="catalog"><div class="section-heading"><div><div class="eyebrow muted-eyebrow">${source.toLocaleUpperCase('tr')}</div><h2>${collection.subtitle}</h2></div><span class="catalog-count">${items.length} İÇERİK</span></div>${searchControls(search, genre)}${status ? `<div class="status-message" role="status">${escapeHTML(status)}</div>` : ''}${items.length ? `<div class="movie-grid">${items.map(item => renderMediaCard(item, state)).join('')}</div>` : `<div class="empty-state"><span>⌕</span><h3>Aramana uygun bir içerik yok</h3><p>Başka bir kelime veya tür seçmeyi dene.</p></div>`}</section>`;
}

function collectionPage(path, catalog, state, search, genre) {
  const title = path === '/listem' ? 'Listem' : 'İzlediklerim';
  const key = path === '/listem' ? 'watchlist' : 'watched';
  const items = catalog.filter(item => state[key].has(String(item.id)) || (path === '/listem' && state.favorites.has(String(item.id))));
  const filtered = applyFilters(items, search, genre);
  return `<section class="inner-page section-wrap"><div class="eyebrow muted-eyebrow">SANA ÖZEL</div><h1>${title}<span class="title-period">.</span></h1><p class="page-intro">${path === '/listem' ? 'Sakladığın favoriler ve izleme sıran tek yerde.' : 'Tamamladığın hikâyelerden oluşan kişisel arşivin.'}</p>${searchControls(search, genre)}${filtered.length ? `<div class="movie-grid">${filtered.map(item => renderMediaCard(item, state)).join('')}</div>` : `<div class="empty-state collection-empty"><span>${path === '/listem' ? '＋' : '◷'}</span><h3>${path === '/listem' ? 'Listene henüz bir şey eklemedin' : 'İzlediklerin burada görünecek'}</h3><p>Bir içeriğin üzerindeki + düğmesine dokunarak başlayabilirsin.</p><a class="primary-button" href="#/">Keşfetmeye dön ↗</a></div>`}</section>`;
}

function detailPage(id, catalog, state) {
  const item = catalog.find(entry => String(entry.id) === String(id));
  if (!item) return `<section class="inner-page section-wrap"><a class="back-link" href="#/">← Kataloğa dön</a><div class="empty-state"><h2>Bu içerik bulunamadı</h2><p>İçerik, geçerli katalogda olmayabilir.</p></div></section>`;
  const safeId = escapeHTML(item.id);
  const queued = state.watchlist.has(String(item.id));
  const favorite = state.favorites.has(String(item.id));
  const watched = state.watched.has(String(item.id));
  const rating = state.ratings[String(item.id)] || 0;
  return `<article class="detail-page"><div class="detail-backdrop" style="--detail-image:url('${escapeHTML(item.backdrop || item.poster || '')}')"></div><div class="detail-body section-wrap"><a class="back-link" href="#/">← Keşfe dön</a><div class="detail-layout"><div class="detail-poster"><img src="${escapeHTML(item.poster || '')}" alt="${escapeHTML(item.title)} afişi"></div><div class="detail-copy"><div class="eyebrow muted-eyebrow">${formatMediaType(item.type)}${item.year ? ` &nbsp;·&nbsp; ${escapeHTML(item.year)}` : ''}</div><h1>${escapeHTML(item.title)}<span class="title-period">.</span></h1><div class="detail-meta"><span class="detail-rating">★ ${Number(item.rating).toFixed(1)}</span>${(item.genres || []).map(genre => `<span class="detail-genre">${escapeHTML(genre)}</span>`).join('')}</div><p class="detail-overview">${escapeHTML(item.overview || 'Bu içerik için açıklama bulunmuyor.')}</p><div class="detail-actions"><button class="primary-button" data-action="toggle" data-list="watchlist" data-id="${safeId}">${queued ? '✓ Listende' : '＋ İzleme listeme ekle'}</button><button class="secondary-button" data-action="toggle" data-list="favorites" data-id="${safeId}">${favorite ? '♥ Favorilerinde' : '♡ Favorilere ekle'}</button><button class="secondary-button" data-action="toggle" data-list="watched" data-id="${safeId}">${watched ? '✓ İzledim' : '◷ İzledim olarak işaretle'}</button></div><div class="personal-rating"><span>Kişisel puanın</span><div class="rating-picker" aria-label="Kişisel puan ver">${[1,2,3,4,5].map(value => `<button class="star-button ${rating >= value ? 'selected' : ''}" data-action="rate" data-rating="${value}" data-id="${safeId}" aria-label="${value} puan">★</button>`).join('')}</div><span class="rating-caption">${rating ? `${rating} / 5` : 'Henüz puanlamadın'}</span></div></div></div></div></article>`;
}

function applyFilters(items, search, genre) {
  const query = search.trim().toLocaleLowerCase('tr');
  return items.filter(item => (!query || `${item.title} ${item.overview} ${(item.genres || []).join(' ')} ${item.year}`.toLocaleLowerCase('tr').includes(query)) && (genre === 'Tümü' || (item.genres || []).includes(genre)));
}

export function renderPage(path, id, catalog, state, search, genre, source, status) {
  const all = path === '/filmler' ? catalog.filter(item => item.type === 'movie') : path === '/diziler' ? catalog.filter(item => item.type === 'tv') : catalog;
  if (path === '/icerik') return detailPage(id, catalog, state);
  if (path === '/listem' || path === '/izlediklerim') return collectionPage(path, catalog, state, search, genre);
  return heroPage(collections[path] || collections['/'], applyFilters(all, search, genre), state, search, genre, source, status);
}
