'use strict';

// A same-origin Web Lock makes the initial proof claim atomic across tabs.
// UID-scoped keys keep independent account removals from erasing each other.
(() => {
  const prefix = 'provider.pendingAccountDeletion.';
  function decode(raw) {
    const record = JSON.parse(raw);
    if (!record || typeof record.uid !== 'string' || !record.uid.length ||
        record.uid.length > 128 || typeof record.token !== 'string' ||
        !/^[A-Za-z0-9_-]{43}$/.test(record.token)) throw new Error('Invalid removal record');
    return {uid: record.uid, token: record.token};
  }
  async function run(action, uid, token) {
    if (!navigator.locks) throw new Error('Secure browser storage locking is unavailable');
    return navigator.locks.request('onenizam-business-account-removal', () => {
      if (action === 'read') {
        if (uid && (typeof uid !== 'string' || uid.length > 128)) throw new Error('Invalid account');
        const key = uid ? prefix + uid : Object.keys(localStorage).filter(value => value.startsWith(prefix)).sort()[0];
        const raw = key && localStorage.getItem(key);
        const record = raw ? decode(raw) : null;
        if (record && uid && record.uid !== uid) throw new Error('Account mismatch');
        return record ? JSON.stringify(record) : 'null';
      }
      const candidate = decode(JSON.stringify({uid, token}));
      const key = prefix + candidate.uid;
      const raw = localStorage.getItem(key);
      const current = raw ? decode(raw) : null;
      if (current && current.uid !== candidate.uid) throw new Error('Account mismatch');
      if (action === 'getOrCreate') {
        if (current) return JSON.stringify(current);
        const encoded = JSON.stringify(candidate);
        localStorage.setItem(key, encoded);
        if (localStorage.getItem(key) !== encoded) throw new Error('Removal storage write failed');
        return encoded;
      }
      if (action === 'clear') {
        if (current && current.token === candidate.token) localStorage.removeItem(key);
        return 'null';
      }
      throw new Error('Unsupported removal storage action');
    });
  }
  Object.defineProperty(globalThis, 'onenizamDeletionStore', {value: Object.freeze({run})});
})();
