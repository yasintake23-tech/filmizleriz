import { escapeHTML, formatMediaType } from '../lib/format.js';

export function renderMediaCard(item, state) {
  const id = escapeHTML(item.id);
  const genres = (item.genres || []).slice(0, 2).map(escapeHTML).join(' · ');
  const favorite = state.favorites.has(String(item.id));
  const queued = state.watchlist.has(String(item.id));
  const poster = escapeHTML(item.poster || '');
  return `<article class="media-card"><a class="poster-wrap" href="#/icerik/${encodeURIComponent(item.id)}" aria-label="${escapeHTML(item.title)} detaylarını aç">${poster ? `<img class="poster" src="${poster}" alt="${escapeHTML(item.title)} afişi" loading="lazy" onerror="this.remove()">` : '<span class="poster-placeholder">F<span>ilmizle</span></span>'}<span class="rating">★ ${Number(item.rating || 0).toFixed(1)}</span><span class="card-type">${formatMediaType(item.type)}</span></a><div class="card-info"><div class="card-title"><a href="#/icerik/${encodeURIComponent(item.id)}">${escapeHTML(item.title)}</a></div><div class="card-meta">${escapeHTML(item.year || '—')} <span>·</span> ${genres || formatMediaType(item.type)}</div><div class="card-actions"><button class="card-action ${queued ? 'is-active' : ''}" data-action="toggle" data-list="watchlist" data-id="${id}" aria-label="İzleme listesine ${queued ? 'ekli' : 'ekle'}" title="İzleme listesi">＋</button><button class="card-action ${favorite ? 'is-active' : ''}" data-action="toggle" data-list="favorites" data-id="${id}" aria-label="Favorilere ${favorite ? 'ekli' : 'ekle'}" title="Favori">${favorite ? '♥' : '♡'}</button></div></div></article>`;
}
