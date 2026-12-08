# 오늘 뭐 먹냉?

냉장고·냉동실 재료를 넣으면 저녁 메뉴와 간단한 레시피를 추천해 주는 설치형 PWA입니다. 입력한 재료는 브라우저(이 기기)에만 저장됩니다.

## 바로 쓰기 (아이폰)

- 주소: https://orangepieco-maker.github.io/orange_store/
- 사파리로 열고 **공유 → 홈 화면에 추가**를 누르면 앱처럼 아이콘이 생깁니다.
- 한 번 열어 두면 비행기 모드에서도 화면과 추천 메뉴가 열립니다(오프라인 캐시).

## 파일

- `index.html` — 앱 전체(화면·스크립트·스타일 인라인)
- `manifest.webmanifest` — 앱 이름, 아이콘, 시작 주소
- `sw.js` — 오프라인 캐시 서비스 워커 (페이지는 네트워크 우선, 오프라인일 때만 캐시)
- `service-worker.js` — 2026-12-07 예전 앱이 등록했던 서비스 워커를 스스로 해제하고 예전 캐시(`fridge-table*`)만 지우는 정리용 파일 (앱 파일 아님)
- `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` — 홈 화면 아이콘

## 배포

`main` 브랜치 루트가 GitHub Pages(Settings → Pages → Deploy from a branch: `main` / `/ (root)`)로 배포됩니다. 파일을 고쳐 `main`에 올리면 1분 안에 반영됩니다.
