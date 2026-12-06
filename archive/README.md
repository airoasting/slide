# 보관 템플릿

사이트와 스킬에서 내린 템플릿을 지우지 않고 보관하는 곳이다. 이 폴더는 사이트(`docs/`)에 올라가지 않고, 스킬의 색인(`docs/index.json`)에도 잡히지 않는다.

## 보관 목록

| 템플릿 | 보관일 | 이유 |
|---|---|---|
| retro-magazine | 2026-11-29 | 인디 진·음악용으로 쓰임이 좁음 |
| peach-tone | 2026-11-29 | 크리에이터 포트폴리오용, 격식이 낮음 |
| pastel-card | 2026-11-29 | pin-note와 쓰임이 겹침 |
| night-pink | 2026-11-29 | tri-color-magazine과 쓰임이 겹침 |
| warm-cream | 2026-11-29 | 서퍼클럽·커뮤니티 행사용으로 쓰임이 좁음 |
| coral | 2026-11-29 | 패션·뷰티·F&B 브랜드용으로 쓰임이 좁음 |
| sunshine-yellow | 2026-11-29 | 비엔날레·미술관 행사용으로 쓰임이 좁음 |
| earth-archive | 2026-11-29 | 박물관·건축 아카이브용으로 쓰임이 좁음 |
| bain-red | 2026-12-05 | 컨설팅 덱 하나로 합침 |
| bcg-green | 2026-12-05 | 컨설팅 덱 하나로 합침 |
| kearney-purple | 2026-12-05 | 컨설팅 덱 하나로 합침 |

라이브러리를 경영 리더 중심 50종으로 재구성하면서 내렸다. 보관 템플릿은 `~함`·`~임` 헤드라인 전환을 거치지 않았다. 컨설팅 갈래의 네 종은 맥킨지 네이비를 바탕으로 한 컨설팅 덱(`consulting-deck`) 하나로 합쳤다.

## 되살리는 법

1. `git mv archive/templates/<slug> docs/templates/<slug>`, 미리보기는 `archive/screenshots/<slug>-*.png`를 `docs/assets/screenshots/`로 옮긴다.
2. `scripts/screenshot.mjs`의 MANIFEST, `docs/index.html`의 TEMPLATES, README 갤러리에 다시 넣는다.
3. 예시 카피를 `~함`·`~임`으로 바꾸고 `node scripts/build-index.mjs`, `node scripts/build-prompts.mjs`를 돌린다.
