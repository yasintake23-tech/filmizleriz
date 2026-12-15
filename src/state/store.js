import { readStorage, writeStorage } from '../lib/storage.js';

const keys = { favorites: 'filmizle:favorites', watchlist: 'filmizle:watchlist', watched: 'filmizle:watched', ratings: 'filmizle:ratings' };
const asSet = key => {
  const value = readStorage(key, []);
  return new Set(Array.isArray(value) ? value.map(String) : []);
};
const savedRatings = readStorage(keys.ratings, {});
const state = {
  favorites: asSet(keys.favorites),
  watchlist: asSet(keys.watchlist),
  watched: asSet(keys.watched),
  ratings: savedRatings && typeof savedRatings === 'object' && !Array.isArray(savedRatings) ? savedRatings : {}
};
const listeners = new Set();

function notify() { listeners.forEach(listener => listener(state)); }
function persist(name) { writeStorage(keys[name], name === 'ratings' ? state[name] : [...state[name]]); }

export const store = {
  getState: () => state,
  subscribe(listener) { listeners.add(listener); return () => listeners.delete(listener); },
  has(name, id) { return state[name].has(String(id)); },
  toggle(name, id) {
    if (!(state[name] instanceof Set)) return;
    const key = String(id);
    state[name].has(key) ? state[name].delete(key) : state[name].add(key);
    persist(name); notify();
  },
  setRating(id, rating) { state.ratings[String(id)] = Number(rating); persist('ratings'); notify(); }
};
