# BEYOND THE LIGHT — 빛 너머의 감각 (LUMINA ART LAB)
정적 사이트(HTML5/CSS3/Vanilla JS). 실행: 압축 해제 후 `index.html` 열기 또는 `python -m http.server 8000` → http://localhost:8000
## 파일
index.html / style.css / script.js / assets/{images,videos,fonts} / ASSET_SOURCES.md / QA_REPORT.md
## 미디어 매핑 (원본 → 프로젝트 경로, 원본 보존·무편집)
| 위치 | 원본 | 경로 |
|---|---|---|
| 01 HERO | 1000001341.mp4 (1280x720, 24fps, 5.03초) | assets/videos/intro.mp4 (포스터 assets/images/intro-poster.webp) |
| 02 ABOUT | 35eab681-….png | assets/images/about-exhibition.png |
| 03 ZONE 01/02/03 | unnamed / (1) / (2).webp | assets/images/experience/zone01-nature, zone02-time, zone03-emotion.webp |
| 04 갤러리 | 01_light_of_nature / 02_fragments_of_time / 03_colors_of_emotion.png | assets/images/gallery/zone01-nature, zone02-time, zone03-emotion.png |
| 05 TEASER | 티저.mp4 | assets/videos/teaser.mp4 |
| 05 BRAND FILM | 브랜드필름영상mp4(1)(1).mp4 | assets/videos/brand-film.mp4 |
| 05 TICKET FILM | 애매유도(2) (1).mp4 | assets/videos/ticket-promotion.mp4 |
썸네일(assets/images/thumbnails/)은 각 영상의 실제 프레임(티저 2초, 브랜드 6초, 예매 3초, HERO 1.5초)에서 추출했습니다.
## 수정 방법
- 이미지/영상 교체: HTML의 `[교체 GUIDE]` 주석 위치에서 src·alt(·width/height)만 수정. 03 시간·감정은 1920x1080 교체본이 오면 src와 width/height만 변경.
- 문구·운영시간·요금: index.html 각 SECTION 주석 구간, 예매 시연 값은 script.js 상단 `CONFIG`.
- 컬러: style.css `:root` 토큰. 메뉴 호버/포인터 색: 헤더 `data-c`, 섹션 `data-cur`.
- 폰트: assets/fonts/에 Cinzel-SemiBold.woff2를 넣으면 사용(없으면 시스템 serif 폴백). Noto Serif KR·Pretendard는 시스템 설치 폰트를 사용하며 별도 WOFF2를 넣고 @font-face를 추가해야 일관되게 보입니다.
## 시연 안내
예매 UI는 시연용입니다. 회차 10/12/14/16/18시, 인원 최대 10명, 20% 할인 적용 조건은 가정값이며 실결제·개인정보 저장·전송은 없습니다. 장소·주소·교통·유의사항·할인 기간은 "추후 안내"입니다.
