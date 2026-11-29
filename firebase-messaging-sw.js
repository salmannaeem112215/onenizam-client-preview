/* Firebase SDK version matches firebase_core_web in pubspec.lock. */
importScripts('https://www.gstatic.com/firebasejs/12.19.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/12.19.0/firebase-messaging-compat.js');
firebase.initializeApp({
  apiKey: 'AIzaSyD9F9_pQavhPq0z3IEGMKhBKaxDydp80K8',
  appId: '1:457914372270:web:65a6a3b25b57663f08dd3f',
  messagingSenderId: '457914372270',
  projectId: 'onenizam-b95ad',
  authDomain: 'onenizam-b95ad.firebaseapp.com',
  storageBucket: 'onenizam-b95ad.firebasestorage.app'
});
firebase.messaging();
