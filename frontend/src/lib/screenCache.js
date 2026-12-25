/*
 * What each screen last showed, kept in memory while the tab is open. Going back to a screen
 * draws it from here at once, then useLoad quietly fetches the latest. It belongs to one
 * student: signing in or out empties it.
 */
const entries = new Map();
let owner = 0;

export const readCache = (key) => entries.get(key);
export const writeCache = (key, value) => entries.set(key, value);
export const forget = (key) => entries.delete(key);

/** Returns a writer that stops working once someone else signs in, for answers that arrive late. */
export const openCache = () => {
  const openedBy = owner;
  return (key, value) => {
    if (openedBy === owner) entries.set(key, value);
  };
};

export const clearCache = () => {
  owner += 1;
  entries.clear();
};
