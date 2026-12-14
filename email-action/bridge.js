'use strict';

// The Firebase hosted action handler forwards its unconsumed one-use code here.
// Keep only the proof fields; never accept an address or a redirect destination.
const incoming = new URLSearchParams(window.location.search);
const outgoing = new URLSearchParams();
const challenge = incoming.get('challenge') || '';
const code = incoming.get('oobCode') || '';
if (incoming.get('mode') === 'signIn' &&
    challenge.length > 0 && challenge.length <= 256 &&
    code.length > 0 && code.length <= 2048) {
  outgoing.set('challenge', challenge);
  outgoing.set('oobCode', code);
}
window.location.replace('/auth/email-action' + (outgoing.size ? '?' + outgoing : ''));
