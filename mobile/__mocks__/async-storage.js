// In-memory AsyncStorage stub for unit tests.
const store = new Map();

module.exports = {
  getItem: key => Promise.resolve(store.has(key) ? store.get(key) : null),
  setItem: (key, value) => {
    store.set(key, String(value));
    return Promise.resolve();
  },
  removeItem: key => {
    store.delete(key);
    return Promise.resolve();
  },
  clear: () => {
    store.clear();
    return Promise.resolve();
  },
};
