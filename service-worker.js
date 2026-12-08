// 이 파일은 더 이상 앱 파일이 아닙니다.
// 2026-12-07에 올린 예전 앱('냉장고 한 끼')의 index.html이 이 경로에 서비스 워커를 등록했습니다.
// 그 기기들은 예전 캐시를 계속 보여 주기 때문에, 지금 앱('오늘 뭐 먹냉?')으로 넘어오도록
// 스스로 등록을 해제하고 예전 캐시(fridge-table*)만 지운 뒤 새로고침합니다.
//
// ※ 지금 앱의 캐시(fridge-dinner-pwa-*)는 건드리지 않습니다.
// ※ 이 파일을 지우면 예전 워커가 갱신에 실패해 그대로 남을 수 있으므로, 지우지 말고 이 내용으로 둡니다.

self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(
      keys.filter(key => key.startsWith('fridge-table')).map(key => caches.delete(key))
    );
    await self.registration.unregister();
    const windows = await self.clients.matchAll({ type: 'window' });
    for (const client of windows) {
      client.navigate(client.url).catch(() => {});
    }
  })());
});
