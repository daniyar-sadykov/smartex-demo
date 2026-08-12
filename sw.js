// Офлайн-кеш демонстрации.
//
// Смысл ровно один: после первого открытия демонстрация должна работать без
// интернета. Отдел продаж застройщика часто сидит на первом этаже недостроя,
// где связи нет, и «сейчас, погодите, страница грузится», это конец разговора.
//
// Стратегия простая и намеренно тупая: сначала кеш, сеть только если в кеше
// пусто. Обновляться на лету демонстрации не нужно, ей нужно открываться
// всегда одинаково. Новая версия приезжает при следующей выкладке, потому что
// имя кеша меняется вместе с CACHE_VERSION, а старые кеши стираются.
//
// Файлы приложения собраны с хешем в имени, поэтому кешировать их навсегда
// безопасно: изменился файл, изменилось имя.

// Имя кеша подставляется при сборке и содержит отпечаток её содержимого.
//
// Фиксированное имя здесь, это ловушка: кеш читается раньше сети, старые записи
// при совпадении имени не удаляются, и телефон продолжает показывать прошлую
// версию демонстрации, сколько её ни выкладывай. С отпечатком новая сборка
// заводит новый кеш, а старый стирается на активации.
const CACHE_VERSION = 'smartex-demo-2155f95a4b0e';

// Список файлов подставляется при сборке: scripts/build-demo.ts обходит dist и
// вписывает сюда всё, что там оказалось.
//
// Набивать кеш заранее обязательно, и это не перестраховка. Воркер начинает
// управлять страницей только со второго захода, поэтому при ленивом кешировании
// первое открытие проходит мимо него, кеш остаётся пустым, и офлайн не работает
// ровно тогда, когда он нужен. Проверено на телефоне: без этого списка страница
// без сети отдаёт ERR_FAILED.
const PRECACHE = ["./","/smartex-demo/app-icon.png","/smartex-demo/assets/assets/astana-towers.bc57755acfbc91a2cd55c5efd12f2fca.jpg","/smartex-demo/assets/assets/banner.e81b10d41ceb88e3ddfe51b8ba0ebe14.jpg","/smartex-demo/assets/assets/garden-hills.578c20bf6941843bfc9c307c9432aa31.jpg","/smartex-demo/assets/assets/mark.30632794923d3d2d74d1002994f93452.png","/smartex-demo/assets/assets/smart-house.4b9b3053afe06078cd12c04e9390b168.jpg","/smartex-demo/assets/assets/splash.5091f9b61ed25b357514bea5a2321053.jpg","/smartex-demo/assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/AntDesign.3f78af31cca60105799838a1a7a59fbd.ttf","/smartex-demo/assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Entypo.31b5ffea3daddc69dd01a1f3d6cf63c5.ttf","/smartex-demo/assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/EvilIcons.140c53a7643ea949007aa9a282153849.ttf","/smartex-demo/assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Feather.ca4b48e04dc1ce10bfbddb262c8b835f.ttf","/smartex-demo/assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/FontAwesome.b06871f281fee6b241d60582ae9369b9.ttf","/smartex-demo/assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/FontAwesome5_Brands.3b89dd103490708d19a95adcae52210e.ttf","/smartex-demo/assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/FontAwesome5_Regular.1f77739ca9ff2188b539c36f30ffa2be.ttf","/smartex-demo/assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/FontAwesome5_Solid.605ed7926cf39a2ad5ec2d1f9d391d3d.ttf","/smartex-demo/assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/FontAwesome6_Brands.56c8d80832e37783f12c05db7c8849e2.ttf","/smartex-demo/assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/FontAwesome6_Regular.370dd5af19f8364907b6e2c41f45dbbf.ttf","/smartex-demo/assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/FontAwesome6_Solid.adec7d6f310bc577f05e8fe06a5daccf.ttf","/smartex-demo/assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Fontisto.b49ae8ab2dbccb02c4d11caaacf09eab.ttf","/smartex-demo/assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Foundation.e20945d7c929279ef7a6f1db184a4470.ttf","/smartex-demo/assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Ionicons.b4eb097d35f44ed943676fd56f6bdc51.ttf","/smartex-demo/assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/MaterialCommunityIcons.6e435534bd35da5fef04168860a9b8fa.ttf","/smartex-demo/assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/MaterialIcons.4e85bc9ebe07e0340c9c4fc2f6c38908.ttf","/smartex-demo/assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Octicons.871378c6eab492a3e689a9385dc45a12.ttf","/smartex-demo/assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/SimpleLineIcons.d2285965fe34b05465047401b8595dd0.ttf","/smartex-demo/assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Zocial.1681f34aaca71b8dfb70756bca331eb2.ttf","/smartex-demo/assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png","/smartex-demo/assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png","/smartex-demo/assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png","/smartex-demo/assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png","/smartex-demo/assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png","/smartex-demo/assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png","/smartex-demo/assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png","/smartex-demo/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png","/smartex-demo/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png","/smartex-demo/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png","/smartex-demo/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png","/smartex-demo/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png","/smartex-demo/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png","/smartex-demo/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png","/smartex-demo/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png","/smartex-demo/assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png","/smartex-demo/assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png","/smartex-demo/assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png","/smartex-demo/assets/node_modules/expo-sqlite/web/wa-sqlite/wa-sqlite.7ca566fbbc2ec2a172c5aefa63a20f4b.wasm","/smartex-demo/favicon.ico","/smartex-demo/index.html","/smartex-demo/manifest.json","/smartex-demo/_expo/static/js/web/entry-7c1a05adae2751a2b70e37d2b672865e.js","/smartex-demo/_expo/static/js/web/index-1b02d539f3b2678046296d8cf779df53.js","/smartex-demo/_expo/static/js/web/worker-e34719fb98385c176267a1a26e504fb8.js"];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_VERSION);
    // Поштучно, а не addAll: тот падает целиком, если не доехал один файл,
    // и тогда офлайна не будет вовсе вместо офлайна без одной иконки.
    await Promise.all(PRECACHE.map((url) => cache.add(url).catch(() => {})));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter((name) => name !== CACHE_VERSION).map((name) => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  // Чужие домены не наше дело: их кеширование только запутает.
  if (url.origin !== self.location.origin) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_VERSION);
    const cached = await cache.match(request);
    if (cached) return cached;

    try {
      const response = await fetch(request);
      if (response.ok) cache.put(request, response.clone());
      return response;
    } catch (err) {
      // Приложение одностраничное, поэтому любой переход внутри него, это
      // всё тот же index.html. Без этой ветки открытие ссылки на внутренний
      // экран без сети даёт браузерную ошибку вместо приложения.
      if (request.mode === 'navigate') {
        const shell = await cache.match('./') || await cache.match('./index.html');
        if (shell) return shell;
      }
      throw err;
    }
  })());
});
