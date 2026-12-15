import { demoTitles } from '../data/catalog.js';

const genreLabels = { 28: 'Aksiyon', 12: 'Macera', 16: 'Animasyon', 18: 'Dram', 35: 'Komedi', 80: 'Suç', 99: 'Belgesel', 878: 'Bilim kurgu', 9648: 'Gizem', 10749: 'Romantik', 10751: 'Aile', 10759: 'Aksiyon', 10765: 'Bilim kurgu', 10768: 'Savaş' };

function fromTMDB(item) {
  const image = path => path ? `https://image.tmdb.org/t/p/w500${path}` : '';
  return {
    id: String(item.id), title: item.title || item.name || 'İsimsiz içerik',
    year: (item.release_date || item.first_air_date || '').slice(0, 4),
    type: item.media_type || 'movie', rating: Number(item.vote_average) || 0,
    genres: (item.genre_ids || []).map(id => genreLabels[id]).filter(Boolean),
    poster: image(item.poster_path), backdrop: item.backdrop_path ? `https://image.tmdb.org/t/p/w1280${item.backdrop_path}` : '',
    overview: item.overview || ''
  };
}

export async function getTrending(apiKey, signal) {
  const response = await fetch('https://api.themoviedb.org/3/trending/all/week?language=tr-TR', {
    headers: { Authorization: `Bearer ${apiKey}`, Accept: 'application/json' }, signal
  });
  if (!response.ok) throw new Error(response.status === 401 ? 'TMDB anahtarı geçersiz. Ayarlardan kontrol et.' : `TMDB yanıt vermedi (${response.status}).`);
  const data = await response.json();
  return (data.results || []).filter(item => item.poster_path).map(fromTMDB);
}

export async function loadCatalog(apiKey, signal) {
  if (!apiKey) return { items: demoTitles, source: 'Demo içerik' };
  return { items: await getTrending(apiKey, signal), source: 'TMDB canlı katalog' };
}
