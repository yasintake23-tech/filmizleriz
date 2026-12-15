const demoTitles = [
  {id:'dune2',title:'Dune: Part Two',year:2024,type:'movie',rating:8.6,genre:'Aksiyon',tag:'action',poster:'https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg',backdrop:'https://image.tmdb.org/t/p/w1280/xOMo8BRK7PfcJv9JCnx7s5hj0PX.jpg',overview:'Paul Atreides, ailesini yok eden komploculara karşı intikam arayışında Fremenlerle birleşir. Kaderi ile evrenin geleceği arasında seçim yaparken Arrakis’in çöl dünyasında destansı bir yolculuğa çıkar.'},
  {id:'poor-things',title:'Zavallılar',year:2023,type:'movie',rating:7.8,genre:'Dram',tag:'drama',poster:'https://image.tmdb.org/t/p/w500/kCGlIMHnOm8JPXq3rXM6c5wMxcT.jpg',backdrop:'https://image.tmdb.org/t/p/w1280/bC6jZ2p8bP5p9T6W4YgW5v0hJfF.jpg',overview:'Olağanüstü bir bilim insanı tarafından hayata döndürülen Bella Baxter, dünyayı yeniden keşfetmek ve özgürlüğünü bulmak için sıra dışı bir yolculuğa çıkar.'},
  {id:'puss-in-boots',title:'Çizmeli Kedi: Son Dilek',year:2022,type:'movie',rating:8.2,genre:'Komedi',tag:'comedy',poster:'https://image.tmdb.org/t/p/w500/kuf6E5W6L4mQ7T2R0n3qW8Y8W.jpg',backdrop:'https://image.tmdb.org/t/p/w1280/aTovumsNlDjof7YVoU5nW2RHaYn.jpg',overview:'Macera tutkunu Çizmeli Kedi, dokuz canından sekizini tükettiğini fark eder. Efsanevi Son Dilek’i bulmak için son macerasına atılır.'},
  {id:'the-batman',title:'The Batman',year:2022,type:'movie',rating:7.7,genre:'Aksiyon',tag:'action',poster:'https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg',backdrop:'https://image.tmdb.org/t/p/w1280/b0PlSFdDwbyK0cf5RxwDpaOJQvQ.jpg',overview:'Batman, Gotham’ın karanlık sokaklarında bir seri katilin izini sürerken şehrin yozlaşmış geçmişini ortaya çıkarır.'},
  {id:'bear',title:'The Bear',year:2022,type:'tv',rating:8.5,genre:'Dram',tag:'drama',poster:'https://image.tmdb.org/t/p/w500/sHFlbKS3WLqMnp9t2ghADIJFnuQ.jpg',backdrop:'https://image.tmdb.org/t/p/w1280/9Gtg2DzBhmYamXBS1hKAhiwbBKS.jpg',overview:'Genç ve yetenekli bir şef, ailesinden kalan sandviç dükkânını devralmak için Chicago’ya döner. Mutfakta ve hayatında yepyeni bir düzen kurmaya çalışır.'},
  {id:'arcane',title:'Arcane',year:2021,type:'tv',rating:9.0,genre:'Aksiyon',tag:'action',poster:'https://image.tmdb.org/t/p/w500/fqldf2t8ztc9aiwn3k6mlX3tvRT.jpg',backdrop:'https://image.tmdb.org/t/p/w1280/7cqKGQMnNabzOpi7qaIgZvQ7NGV.jpg',overview:'İki kız kardeş, Piltover ve Zaun arasındaki çatışmanın karşıt taraflarında yer alırken büyülü güçlerin ve sarsılmaz inançların ortasında kalır.'},
  {id:'inside-out-2',title:'Ters Yüz 2',year:2024,type:'movie',rating:7.6,genre:'Komedi',tag:'comedy',poster:'https://image.tmdb.org/t/p/w500/vpnVM9B6NMmQpWeZvzLvDESb2QY.jpg',backdrop:'https://image.tmdb.org/t/p/w1280/stKGOm8UyhuLPR9sZLjs5AkmncA.jpg',overview:'Riley ergenliğe adım atarken merkezdeki kumanda odası yenilenir ve yeni duygular, yıllardır kurulu dengeyi değiştirir.'},
  {id:'oppenheimer',title:'Oppenheimer',year:2023,type:'movie',rating:8.1,genre:'Dram',tag:'drama',poster:'https://image.tmdb.org/t/p/w500/ptpr0kGAckfQkJeJIt8st5dglvd.jpg',backdrop:'https://image.tmdb.org/t/p/w1280/fm6KqXpk3M2HVveHwCrBSSBaO0V.jpg',overview:'J. Robert Oppenheimer ve ekibi, dünyanın kaderini değiştirecek atom bombasını geliştirmek için zamana karşı yarışır.'},
  {id:'only-murders',title:'Only Murders in the Building',year:2021,type:'tv',rating:8.1,genre:'Komedi',tag:'comedy',poster:'https://image.tmdb.org/t/p/w500/y2A9Ekwiyr4a4b8C9S9l8z8i8.jpg',backdrop:'https://image.tmdb.org/t/p/w1280/uDgy6hyPd82kOHh6I95FLtLnj6p.jpg',overview:'Gerçek suç hikâyelerine takıntılı üç yabancı, yaşadıkları binada bir cinayet işlenince kendi podcast’lerini yaparak olayı çözmeye koyulur.'},
  {id:'blue-eye-samurai',title:'Blue Eye Samurai',year:2023,type:'tv',rating:8.6,genre:'Aksiyon',tag:'action',poster:'https://image.tmdb.org/t/p/w500/9b1n2q5tJ3qB2v5N4C3w6p7j8.jpg',backdrop:'https://image.tmdb.org/t/p/w1280/4Uvm8Z7Y7r6m3P6P2H5N4q8S9.jpg',overview:'Edo dönemi Japonya’sında yaşayan genç bir savaşçı, intikam yolunda kimliğini gizleyerek tehlikeli bir yolculuğa çıkar.'}
];
const $ = (selector) => document.querySelector(selector);
const grid = $('#movie-grid');
let catalog = [...demoTitles];
let activeFilter = 'all';
let favoritesOnly = false;
let favorites;
try { favorites = new Set(JSON.parse(localStorage.getItem('filmizle:favorites') || '[]').map(String)); }
catch { favorites = new Set(); }
let apiKey = localStorage.getItem('filmizle:tmdb-key') || '';

function escapeHTML(value='') { return String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char])); }
function render() {
  const query = $('#search-input').value.trim().toLocaleLowerCase('tr');
  const visible = catalog.filter(item => {
    const matchesFilter = activeFilter === 'all' || (activeFilter === 'movie' || activeFilter === 'tv' ? item.type === activeFilter : item.tag === activeFilter);
    const matchesSearch = !query || `${item.title} ${item.genre} ${item.year}`.toLocaleLowerCase('tr').includes(query);
    return matchesFilter && matchesSearch && (!favoritesOnly || favorites.has(String(item.id)));
  });
  grid.innerHTML = visible.map(item => `<article class="movie-card" data-id="${escapeHTML(item.id)}" tabindex="0" aria-label="${escapeHTML(item.title)} detaylarını aç"><div class="poster-wrap">${item.poster ? `<img class="poster" src="${escapeHTML(item.poster)}" alt="${escapeHTML(item.title)} afişi" loading="lazy" onerror="this.remove()">` : '<div class="poster-placeholder">✦</div>'}<span class="rating"><span>★</span> ${Number(item.rating).toFixed(1)}</span><span class="card-type">${item.type === 'tv' ? 'Dizi' : 'Film'}</span><button class="card-favorite ${favorites.has(String(item.id))?'is-favorite':''}" type="button" data-favorite="${escapeHTML(item.id)}" aria-label="Favorilere ${favorites.has(String(item.id))?'ekli':'ekle'}">${favorites.has(String(item.id))?'♥':'♡'}</button></div><div class="card-info"><div class="card-title">${escapeHTML(item.title)}</div><div class="card-meta"><span>${escapeHTML(item.year || '—')}</span><span class="meta-separator">•</span><span>${escapeHTML(item.genre || (item.type === 'tv' ? 'Dizi' : 'Film'))}</span></div></div></article>`).join('');
  $('#empty-state').hidden = visible.length !== 0;
  $('#favorite-count').textContent = favorites.size;
}
function setFilter(filter) {
  activeFilter = filter;
  document.querySelectorAll('.chip').forEach(chip => chip.classList.toggle('selected', chip.dataset.genre === filter));
  render();
}
function toggleFavorite(id) {
  id = String(id);
  if (favorites.has(id)) favorites.delete(id); else favorites.add(id);
  localStorage.setItem('filmizle:favorites', JSON.stringify([...favorites]));
  render();
}
function showDetails(id) {
  const item = catalog.find(entry => String(entry.id) === String(id));
  if (!item) return;
  const backdrop = item.backdrop || item.poster || '';
  $('#detail-content').innerHTML = `<div class="detail-backdrop" style="background-image:url('${escapeHTML(backdrop)}')"></div><div class="detail-body"><div class="eyebrow muted-eyebrow">${item.type === 'tv' ? 'DİZİ' : 'FİLM'} · ${escapeHTML(item.year || '')}</div><h2>${escapeHTML(item.title)}</h2><div class="detail-meta">★ ${Number(item.rating).toFixed(1)} <span class="meta-separator"> · </span>${escapeHTML(item.genre || '')}</div><p>${escapeHTML(item.overview || 'Bu içerik için henüz açıklama bulunmuyor.')}</p><button class="primary-button" type="button" data-detail-favorite="${escapeHTML(item.id)}">${favorites.has(String(item.id)) ? '♥ Favorilerinde' : '♡ Favorilere ekle'}</button></div>`;
  $('#detail-dialog').showModal();
}
async function loadTrending() {
  if (!apiKey) { catalog = [...demoTitles]; $('#source-label').innerHTML = '<span class="source-dot"></span> Demo içerik'; render(); return; }
  $('#status-message').hidden = false;
  $('#status-message').textContent = 'TMDB kataloğu yükleniyor…';
  try {
    const response = await fetch('https://api.themoviedb.org/3/trending/all/week?language=tr-TR', {headers:{Authorization:`Bearer ${apiKey}`,Accept:'application/json'}});
    if (!response.ok) throw new Error(response.status === 401 ? 'API anahtarı geçersiz. Ayarlardan kontrol edip tekrar dene.' : `TMDB yanıt vermedi (${response.status}).`);
    const data = await response.json();
    const genreNames = {28:'Aksiyon',10759:'Aksiyon',18:'Dram',35:'Komedi'};
    const genreTags = {28:'action',10759:'action',18:'drama',35:'comedy'};
    catalog = (data.results || []).filter(item => item.poster_path).map(item => {
      const genreId = (item.genre_ids || []).find(id => genreNames[id]);
      return {id:item.id,title:item.title || item.name || 'İsimsiz içerik',year:(item.release_date || item.first_air_date || '').slice(0,4),type:item.media_type || 'movie',rating:Number(item.vote_average) || 0,genre:genreNames[genreId] || (item.media_type === 'tv' ? 'Dizi' : 'Film'),tag:genreTags[genreId] || '',poster:`https://image.tmdb.org/t/p/w500${item.poster_path}`,backdrop:item.backdrop_path ? `https://image.tmdb.org/t/p/w1280${item.backdrop_path}` : '',overview:item.overview || ''};
    });
    $('#source-label').innerHTML = '<span class="source-dot"></span> TMDB canlı katalog';
    $('#status-message').hidden = true;
  } catch (error) {
    catalog = [...demoTitles];
    $('#source-label').innerHTML = '<span class="source-dot"></span> Demo içerik';
    $('#status-message').textContent = `${error.message} Demo içerik gösteriliyor.`;
  }
  render();
}

document.querySelectorAll('.chip').forEach(chip => chip.addEventListener('click', () => setFilter(chip.dataset.genre)));
document.querySelectorAll('[data-nav-filter]').forEach(link => link.addEventListener('click', () => setFilter(link.dataset.navFilter)));
$('#search-input').addEventListener('input', render);
grid.addEventListener('click', event => {
  const favoriteButton = event.target.closest('[data-favorite]');
  if (favoriteButton) { event.stopPropagation(); toggleFavorite(favoriteButton.dataset.favorite); return; }
  const card = event.target.closest('.movie-card');
  if (card) showDetails(card.dataset.id);
});
grid.addEventListener('keydown', event => { if ((event.key === 'Enter' || event.key === ' ') && event.target.classList.contains('movie-card')) { event.preventDefault(); showDetails(event.target.dataset.id); } });
$('#favorites-toggle').addEventListener('click', () => { favoritesOnly = !favoritesOnly; $('#favorites-toggle').classList.toggle('active', favoritesOnly); render(); $('#kesfet').scrollIntoView({behavior:'smooth'}); });
$('#detail-content').addEventListener('click', event => { const button = event.target.closest('[data-detail-favorite]'); if (button) { toggleFavorite(button.dataset.detailFavorite); showDetails(button.dataset.detailFavorite); } });
const settingsDialog = $('#settings-dialog');
function openSettings() { $('#api-key').value = apiKey; settingsDialog.showModal(); }
$('#settings-open').addEventListener('click', openSettings);
$('#banner-settings').addEventListener('click', openSettings);
$('#save-key').addEventListener('click', () => {
  const value = $('#api-key').value.trim();
  if (!value) { $('#settings-feedback').textContent = 'Devam etmek için bir token gir veya demo moduna dön.'; return; }
  apiKey = value;
  if ($('#remember-key').checked) localStorage.setItem('filmizle:tmdb-key', apiKey); else localStorage.removeItem('filmizle:tmdb-key');
  $('#settings-feedback').textContent = '';
  settingsDialog.close();
  loadTrending();
});
$('#clear-key').addEventListener('click', () => { apiKey = ''; localStorage.removeItem('filmizle:tmdb-key'); $('#settings-feedback').textContent = ''; settingsDialog.close(); loadTrending(); });
render();
if (apiKey) loadTrending();
