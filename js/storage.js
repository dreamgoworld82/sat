// LocalStorage wrapper with version awareness and safety checks.

const STORAGE_VERSION = '1';
const STORAGE_KEYS = {
  version: 'sat:version',
  mistakes: 'sat:mistakes',
  history: 'sat:history',
  settings: 'sat:settings'
};

function _ensureVersion() {
  const v = localStorage.getItem(STORAGE_KEYS.version);
  if (v !== STORAGE_VERSION) {
    // If version mismatch, preserve nothing silently on first load.
    // Could add migration here later.
    localStorage.setItem(STORAGE_KEYS.version, STORAGE_VERSION);
  }
}

function get(key, def) {
  _ensureVersion();
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return def;
    return JSON.parse(raw);
  } catch (e) {
    return def;
  }
}

function set(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    // storage full
    console.warn('localStorage set failed', e);
  }
}

function remove(key) {
  localStorage.removeItem(key);
}

window.SATStorage = { STORAGE_KEYS, get, set, remove };
