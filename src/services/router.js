const routes = ['/', '/filmler', '/diziler', '/listem', '/izlediklerim'];
let listener = () => {};

function parseHash() {
  const hash = location.hash.slice(1) || '/';
  if (hash.startsWith('/icerik/')) return { path: '/icerik', id: decodeURIComponent(hash.slice('/icerik/'.length)) };
  return { path: routes.includes(hash) ? hash : '/', id: null };
}

export function navigate(path) {
  const next = path.startsWith('/icerik/') ? path : routes.includes(path) ? path : '/';
  if (`#${next}` === location.hash) listener(parseHash());
  else location.hash = next;
}

export function startRouter(onChange) {
  listener = onChange;
  addEventListener('hashchange', () => listener(parseHash()));
  listener(parseHash());
}
