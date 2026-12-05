# 사보르 (SAVOR) — 공식 원페이지

조리 전공 경험을 바탕으로 외식·식품 매장의 **메뉴 카피**와 **매장 원페이지**를 만드는 사보르의 소개 페이지입니다.
정적 HTML·CSS·JS 한 장짜리 사이트이며, GitHub Pages로 배포됩니다.

- 공개 주소: https://xsvw1.github.io/savor/
- 크몽: https://kmong.com/gig/891012
- 인스타그램: https://www.instagram.com/savor_cr
- 문의: savor.note@gmail.com

## 구성

| 파일 | 설명 |
| --- | --- |
| `index.html` | 전체 섹션(히어로 · 비포/애프터 · 서비스 · 경력/수상 · 프로세스 · 문의) |
| `styles.css` | 다크 에스프레소/차콜 + 크림 팔레트, 반응형, 스크롤 리빌 |
| `script.js` | 사례 탭, 비포/애프터 드래그 비교, 진행 바, 모바일 내비게이션 |
| `assets/` | 실제 플레이팅 사진 2장과 고양이 드로잉 로고(용량 최적화본) |

## 수정 방법

1. 문구는 `index.html`에서 바로 고칩니다.
2. 색·간격은 `styles.css` 맨 위 `:root` 변수에서 바꿉니다.
3. 사진을 교체할 때는 `assets/`에 같은 이름으로 넣으면 경로를 고칠 필요가 없습니다.

## 배포 메모

- GitHub Pages: `main` 브랜치 루트(`/`)를 소스로 사용합니다.
- 로컬 미리보기: `python3 -m http.server 8000` 실행 후 http://localhost:8000 접속.
- 사이트에 본명·학교명·휴대폰 번호는 넣지 않습니다. 수상 경력은 대회명과 등급만 표기합니다.
