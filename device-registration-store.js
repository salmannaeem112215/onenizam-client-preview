'use strict';
(() => {
  const validId = value => typeof value === 'string' && /^[A-Za-z0-9_-]{16,128}$/.test(value);
  function decode(raw) {
    const data = JSON.parse(raw);
    if (!data || !validId(data.deviceId) || !Number.isSafeInteger(data.registrationVersion) ||
        data.registrationVersion <= 0) throw new Error('Invalid notification state');
    return {deviceId: data.deviceId, registrationVersion: data.registrationVersion};
  }
  async function run(operation, namespace, legacyId) {
    if (!['provider', 'consumer'].includes(namespace) || !navigator.locks) throw new Error('Secure device storage unavailable');
    return navigator.locks.request('onenizam-' + namespace + '-push-device', () => {
      const key = namespace + '.pushRegistrationState', raw = localStorage.getItem(key);
      const current = raw ? decode(raw) : null;
      if (operation === 'read') return current ? JSON.stringify(current) : 'null';
      if (operation !== 'next') throw new Error('Unsupported device operation');
      if (!validId(legacyId) && namespace === 'provider') {
        const old = localStorage.getItem('flutter.provider.pushDeviceId');
        try { legacyId = JSON.parse(old); } catch { legacyId = old; }
      }
      const bytes = new Uint8Array(20);
      if (!current && !validId(legacyId)) crypto.getRandomValues(bytes);
      const deviceId = current?.deviceId || (validId(legacyId) ? legacyId : Array.from(bytes, value => value.toString(16).padStart(2, '0')).join(''));
      const registrationVersion = Math.max(Date.now() * 1000, (current?.registrationVersion || 0) + 1);
      const encoded = JSON.stringify(decode(JSON.stringify({deviceId, registrationVersion})));
      localStorage.setItem(key, encoded);
      if (localStorage.getItem(key) !== encoded) throw new Error('Device state not saved');
      return encoded;
    });
  }
  Object.defineProperty(globalThis, 'onenizamDeviceStore', {value: Object.freeze({run})});
})();
