
const links = [['/', 'Keşfet'], ['/filmler', 'Filmler'], ['/diziler', 'Diziler'], ['/listem', 'Listem'], ['/izlediklerim', 'İzlediklerim']];

export function renderHeader(path, state) {
  return `<header class="topbar"><a class="brand" href="#/" aria-label="Filmizle ana sayfa"><span class="brand-mark">F</span><span>filmizle<span class="brand-dot">.</span></span></a><nav class="main-nav" aria-label="Ana menü">${links.map(([href, label]) => `<a class="${path === href ? 'active' : ''}" href="#${href}">${label}</a>`).join('')}</nav><div class="top-actions"><button class="icon-button" data-route="/listem" aria-label="Listem" title="Listem">♡<span class="favorite-count">${new Set([...state.favorites, ...state.watchlist]).size}</span></button><button class="settings-button" data-action="settings"><span aria-hidden="true">⚙</span><span>Bağlantı</span></button><button class="menu-toggle" data-action="menu" aria-label="Menüyü aç">☰</button></div></header>`;
}

export function renderFooter() {
  return `<footer class="footer"><a class="brand small-brand" href="#/"><span class="brand-mark">F</span><span>filmizle<span class="brand-dot">.</span></span></a><span>Keşfet, listene ekle, keyfine bak.</span><span class="footer-note">Filmizle bir keşif ve takip deneyimidir.</span></footer>`;
}

export function renderSettings(apiKey) {
  return `<dialog class="modal" id="settings-dialog" aria-labelledby="settings-title"><form method="dialog" class="modal-close-wrap"><button class="close-button" aria-label="Kapat">×</button></form><div class="modal-content"><div class="eyebrow muted-eyebrow">KİŞİSELLEŞTİR</div><h2 id="settings-title">Kataloğunu bağla</h2><p>TMDB Read Access Token ile haftalık trendleri göster. Anahtarını yalnızca kendi cihazında sakla.</p><label class="field-label" for="api-key">TMDB Read Access Token</label><input class="api-input" id="api-key" type="password" placeholder="Token" autocomplete="off"><label class="remember-row"><input type="checkbox" id="remember-key" checked><span>Bu cihazda hatırla</span></label><p class="security-note">Yayın ortamında istemci tarafı token yerine sunucu proxy kullan.</p><div class="modal-actions"><button class="secondary-button" data-action="clear-key">Demo moduna dön</button><button class="primary-button" data-action="save-key">Kaydet ve bağlan</button></div><p class="form-feedback" id="settings-feedback" role="status">${apiKey ? 'Canlı katalog etkin.' : ''}</p></div></dialog>`;
}

