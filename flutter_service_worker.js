'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"assets/AssetManifest.bin": "2c98637ed2d69470753e82b415904e9a",
"assets/AssetManifest.bin.json": "47316a4416992d6f0ff475e34706fff9",
"assets/AssetManifest.json": "b65c9c36c4025d01084dec70ca4c6d5d",
"assets/assets/data/animal_listing.json": "923a3815f5da768f5915b7040ecbb2e7",
"assets/assets/data/appointment_data.json": "6c23b887c135480d7bc4f2d0a13cc66d",
"assets/assets/data/drag_n_drop_data.json": "9b71fef82780d186f491caca9ac37a3d",
"assets/assets/data/manage_pets_data.json": "2ea9354369164d8182abdcf36ea5b89f",
"assets/assets/data/pet_care_service_data.json": "3a119e6e99ea1e8937d65a44c561f1c9",
"assets/assets/data/visitors_by_channels_data.json": "c043645575bfbf3d3bb05ca24d613f19",
"assets/assets/images/animals/animal_1.jpg": "53d90b9a315a5777cd5f4efa7597d17d",
"assets/assets/images/animals/animal_10.jpg": "a086c6a1e53474914c4a73b5929ca5cd",
"assets/assets/images/animals/animal_2.jpg": "27bc68cc6c016c1cd0959b7512222baa",
"assets/assets/images/animals/animal_3.jpg": "3ea886858547902127dd65fe1d3e922a",
"assets/assets/images/animals/animal_4.jpg": "db77900a088098b8d851f5b11d8b8284",
"assets/assets/images/animals/animal_5.jpg": "a7e52c6ea498c0dc3d5a0539313cb680",
"assets/assets/images/animals/animal_6.jpg": "870ac942c8d3e770c428f3c2fd59b5b6",
"assets/assets/images/animals/animal_7.jpg": "dfe1ec1dddb1e0694c60e75854155de6",
"assets/assets/images/animals/animal_8.jpg": "7091c3a00badba97eb750ab749c5f17d",
"assets/assets/images/animals/animal_9.jpg": "6e49dea7a0ba064d0359117bcbc29c5e",
"assets/assets/images/avatar/avatar_1.png": "1c383402616e08fef790158cf58b0c00",
"assets/assets/images/avatar/avatar_10.png": "13bb6f32341697bc15f5cf23a1518192",
"assets/assets/images/avatar/avatar_2.png": "3ab38f38e356559eb2af71bb75c5258b",
"assets/assets/images/avatar/avatar_3.png": "15e6fb546831637c3e7da45fd10fc2aa",
"assets/assets/images/avatar/avatar_4.png": "83c46694524f405a41eeffb7bd67c6f1",
"assets/assets/images/avatar/avatar_5.png": "966f7d395f2e9fc0adbe6a02f307e056",
"assets/assets/images/avatar/avatar_6.png": "d642f0e963f62873d3f4af92b4defd20",
"assets/assets/images/avatar/avatar_7.png": "3391653c9fe23c9b7f296ba2372fc373",
"assets/assets/images/avatar/avatar_8.png": "3aa274414a47fd33f80cbce093a7d2bc",
"assets/assets/images/avatar/avatar_9.png": "b878ce0ac256cd397f5a453b0a5f09b6",
"assets/assets/images/dummy/auth_background.jpg": "1cf01f3da0984bcf80dcf533497ad730",
"assets/assets/images/dummy/courier_1.png": "941b0abbebcf1bd4a1c83b1676e7044e",
"assets/assets/images/dummy/dog-food.png": "e2c14754a1205f2c7fba6b7e02de3097",
"assets/assets/images/dummy/dummy_1.jpg": "05d53c1da8fc3d83d34d2d75f583540c",
"assets/assets/images/dummy/dummy_2.jpg": "473f1faccfcf2fa2e3ddc9fd716c8ac5",
"assets/assets/images/dummy/dummy_3.jpg": "c2b5e67dd3bd59f4986ae621ac672f6b",
"assets/assets/images/dummy/dummy_4.jpg": "2383b702f92db7eea65d3409fffc3545",
"assets/assets/images/dummy/dummy_5.jpg": "4c53dfa3de8f07ac508f7e8f3310f2b5",
"assets/assets/images/dummy/playing.png": "e1597d5a489950e04268bfe9ed316a64",
"assets/assets/lang/ar.jpg": "9143f6bb9f70a7082b2d49a2fa2b0339",
"assets/assets/lang/ar.json": "bedfccbb1e3e00e8b85fdfeb3756d9a3",
"assets/assets/lang/en.jpg": "6dd96569bff0a5c5ada7d99222b9815d",
"assets/assets/lang/en.json": "5aa4b21b832d042fe7b8e074000d312b",
"assets/assets/lang/es.jpg": "25d67fb418ce2623d770679b2fd4f575",
"assets/assets/lang/es.json": "e82c1ebf29d4470255a4e44e09a7bbd4",
"assets/assets/lang/fr.jpg": "ed28420a8f74b0631c24659a40511c2d",
"assets/assets/lang/fr.json": "26dce1b579a959b7c9293428349e01b4",
"assets/assets/lang/hi.jpg": "806b19b66156a2bfcb232d4f6518747a",
"assets/assets/lang/hi.json": "a2fdcd0adb66155b23cab5deab5caa66",
"assets/FontManifest.json": "95204935b8d19811d87fbae8f5d2c2d1",
"assets/fonts/MaterialIcons-Regular.otf": "64e91e404e45d243738f5ae28280d944",
"assets/NOTICES": "768466c512795b2abddd93f2d8dd81c6",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/packages/flutter_lucide/lib/fonts/lucide.ttf": "9e3247f4cf00ba39c5b28f1d067a2da5",
"assets/packages/flutter_map/lib/assets/flutter_map_logo.png": "208d63cc917af9713fc9572bd5c09362",
"assets/packages/quill_native_bridge_linux/assets/xclip": "d37b0dbbc8341839cde83d351f96279e",
"assets/packages/timezone/data/latest_all.tzf": "df0e82dd729bbaca78b2aa3fd4efd50d",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"canvaskit/canvaskit.js": "728b2d477d9b8c14593d4f9b82b484f3",
"canvaskit/canvaskit.js.symbols": "bdcd3835edf8586b6d6edfce8749fb77",
"canvaskit/canvaskit.wasm": "7a3f4ae7d65fc1de6a6e7ddd3224bc93",
"canvaskit/chromium/canvaskit.js": "8191e843020c832c9cf8852a4b909d4c",
"canvaskit/chromium/canvaskit.js.symbols": "b61b5f4673c9698029fa0a746a9ad581",
"canvaskit/chromium/canvaskit.wasm": "f504de372e31c8031018a9ec0a9ef5f0",
"canvaskit/skwasm.js": "ea559890a088fe28b4ddf70e17e60052",
"canvaskit/skwasm.js.symbols": "e72c79950c8a8483d826a7f0560573a1",
"canvaskit/skwasm.wasm": "39dd80367a4e71582d234948adc521c0",
"favicon.ico": "bd3f3f2f0facba14d6e77e5a6dc57e9f",
"flutter.js": "83d881c1dbb6d6bcd6b42e274605b69c",
"flutter_bootstrap.js": "c8cbc0a4e62d0b9dec079d3fa260a01e",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"img/splash.png": "793ac62e1b1fd08f87bdce71b8e7409e",
"index.html": "26a80be09cde428c5eeeecfdebda13f0",
"/": "26a80be09cde428c5eeeecfdebda13f0",
"main.dart.js": "940e0c9cc6cc0d3ae766e735478e6ed5",
"manifest.json": "25fa94ea5edd84ecec17a4acd1a43cb9",
"version.json": "03678da2f56b28d52fce5a04bd844d0b",
"_redirects": "6a02faf7ea2a9584134ffe15779a0e44"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
