---
version: alpha
name: 대한민국 구석구석 클론
description: 흰 바탕에 사진 카드가 주인공인, 밝고 정돈된 여행 정보 화면
colors:
  primary: "#236cf6"
  on-primary: "#ffffff"
  neutral: "#ffffff"
  surface: "#ffffff"
  surface-muted: "#f3f3fa"
  on-surface: "#29292c"
  on-surface-strong: "#3d3d43"
  on-surface-muted: "#58585f"
  icon-muted: "#71717c"
  border: "#e9e9f4"
  counter-muted: "#d6d6e2"
  badge-ongoing: "#007cff"
typography:
  display-lg: { fontFamily: Pretendard GOV, fontSize: 40px, fontWeight: 800, lineHeight: 1.2, letterSpacing: -0.02em }
  headline-md: { fontFamily: Pretendard GOV, fontSize: 26px, fontWeight: 800, lineHeight: 1.3, letterSpacing: -0.02em }
  title-md: { fontFamily: Pretendard GOV, fontSize: 20px, lineHeight: 1.5, letterSpacing: -0.02em }
  body-md: { fontFamily: Pretendard GOV, fontSize: 16px, fontWeight: 400, lineHeight: 1.5, letterSpacing: -0.02em }
  body-sm: { fontFamily: Pretendard GOV, fontSize: 14px, fontWeight: 400, lineHeight: 1.5, letterSpacing: -0.02em }
rounded:
  sm: 2px
  md: 6px
  lg: 12px
  full: 999px
spacing:
  space-1: 4px
  space-2: 8px
  space-3: 12px
  space-4: 16px
  space-6: 24px
  space-8: 32px
  space-12: 48px
  section: 72px
  container: 1280px
  header: 90px
components:
  page:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
  section-title:
    textColor: "{colors.on-surface}"
    typography: "{typography.headline-md}"
  hero-title:
    textColor: "{colors.on-primary}"
    typography: "{typography.display-lg}"
  search-button:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
  menu-title:
    textColor: "{colors.primary}"
    typography: "{typography.title-md}"
  language-item-hover:
    backgroundColor: "{colors.surface-muted}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-sm}"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface-strong}"
    rounded: "{rounded.lg}"
  card-date:
    textColor: "{colors.on-surface-muted}"
    typography: "{typography.body-sm}"
  card-badge:
    backgroundColor: "{colors.badge-ongoing}"
    textColor: "{colors.on-primary}"
  more-link:
    textColor: "{colors.icon-muted}"
  page-counter:
    textColor: "{colors.counter-muted}"
  section-divider:
    backgroundColor: "{colors.border}"
    height: 1px
---

# 대한민국 구석구석 클론 디자인 시스템

> 💡 디자인 시스템은 색·글자·간격·모서리 같은 값과, 그 값으로 만든 부품(버튼·카드)을 **한 곳에 정해 두고 모든 화면이 함께 쓰는 약속**이에요.
> 화면마다 값을 따로 쓰면 조금씩 어긋나고, 하나를 바꾸려면 모든 화면을 고쳐야 해요. 그래서 화면보다 먼저 만들어요.
> 값 하나에 이름을 붙인 것을 **토큰**이라고 해요(위 `---` 사이). 이 파일은 DESIGN.md 형식이라 사람도, AI도, 검사 도구도 같은 값을 읽어요.

값은 모두 `css/tokens.css` 에 이미 쓴 값이고, 원본에서 잰 곳은 `docs/reference/<영역>.md` 예요(화면 너비 1864~1920px에서 측정). 아래 "코드 이름"은 `tokens.css` 의 변수 이름이에요.

## Overview

> 💡 브랜드 느낌이에요. 값이 정해지지 않은 곳에서 무엇을 고를지 판단하는 기준이 돼요.

- 느낌: 밝은 · 정돈된 · 사진이 주인공인
- 누구를 위해: 주말 여행지를 고르는 방문자 (PRD 3절)
- 원본에서 본 느낌: 흰 바탕에 큰 사진 카드를 슬라이드로 보여 주고, 색은 파랑 하나와 회색 단계만 써요. 우리도 같은 값을 써요.

## Colors

> 💡 색마다 무엇에 쓰는지 적어요. 클론이면 원본에서 잰 곳도 적어요.

| 토큰 | 값 | 코드 이름 | 어디에 쓰나 | 원본에서 잰 곳 |
|---|---|---|---|---|
| primary | `#236cf6` | `--color-primary-50` | 검색 버튼 · 하위 메뉴 제목 · AI 요약 강조 | `ai-digest.md` |
| on-primary | `#ffffff` | `--color-white` | 파랑·사진 위 글자 | — |
| neutral · surface | `#ffffff` | `--color-white` | 페이지·카드 바탕 (페이지 바탕은 CSS에 따로 안 썼고 브라우저 기본 흰색) | — |
| surface-muted | `#f3f3fa` | `--color-gray-05` | 언어 목록·정지 버튼에 마우스를 올렸을 때 바탕 | `ai-digest.md` |
| on-surface | `#29292c` | `--color-text` | 본문 글자 | `ai-digest.md` |
| on-surface-strong | `#3d3d43` | `--color-gray-80` | 카드 제목 · 화살표 아이콘 · 활성 점 | `festival.md` |
| on-surface-muted | `#58585f` | `--color-gray-70` | 날짜 | `event.md` · `news.md` |
| icon-muted | `#71717c` | `--color-gray-60` | 더보기 아이콘 선 | `event.md` · `news.md` |
| border | `#e9e9f4` | `--color-gray-10` | 영역 위 선 | `event.md` |
| counter-muted | `#d6d6e2` | `--color-gray-30` | 페이지 숫자 "전체" | `theme.md` · `promo-banner.md` |
| badge-ongoing | `#007cff` | `--color-blue-400` | 이벤트 이름표 "진행중" | `event.md` |

- 반투명 색(`--color-white-75` · `-50` · `--color-black-40`, 사진 위 글자·테두리·버튼 바탕)은 DESIGN.md 토큰이 `#RRGGBB` 만 받아서 위 표에 넣지 않았어요. `tokens.css` 에만 있어요. (`hero.md`)
- 검사(`npx -p @google/design.md designmd lint DESIGN.md`, 2026-12-11): 오류 0 · 경고 1 — 이름표 "진행중"의 흰 글자와 `#007cff` 의 대비가 3.94:1로, WCAG AA 기준 4.5:1보다 낮아요. 원본 값 그대로예요. 11장 마무리 점검에서 다룰지 정해요.
- 오류 색(`error`)은 원본에서 아직 재지 않았어요. 댓글 폼 오류 문구를 만들 때(9장) 원본에서 재서 넣어요.

## Typography

> 💡 글꼴은 원본 글꼴 이름만 적고, 우리는 무료 글꼴로 크기·굵기·줄 간격을 같게 해요.

| 토큰 | 크기 / 굵기 / 줄 간격 | 코드 이름 | 어디에 쓰나 | 원본에서 잰 곳 |
|---|---|---|---|---|
| display-lg | 40px / 800 / 1.2 | `--fs-display` | 히어로 제목 | `hero.md` |
| headline-md | 26px / 800 / 1.3 | `--fs-section` | 영역 제목 | `festival.md` · `news.md` |
| title-md | 20px / 확인 필요 / 1.5 | `--fs-lg` | 메뉴 · 부제목 | `ai-digest.md` |
| body-md | 16px / 400 / 1.5 | `--fs-base` | 본문 | `ai-digest.md` |
| body-sm | 14px / 400 / 1.5 | `--fs-sm` | 작은 버튼 · 날짜 | `ai-digest.md` |

- 자간은 모두 `-0.02em` (`--ls-base`, `festival.md` · `news.md`).
- 글꼴: 원본은 Pretendard GOV예요. `--font-base` 에 같은 이름을 적었어요.
- 20px 글자의 굵기는 쓰는 곳마다 달라서 토큰에 넣지 않았어요.

## Layout

> 💡 화면 폭에 따라 무엇이 바뀌는지와 간격 규칙이에요. 1px 차이는 많이 쓰인 쪽으로 묶고, 2px 이상 다르면 토큰을 따로 둬요(강의 클론 사양서 규칙).

| 폭 | 바뀌는 것 |
|---|---|
| 1920 | 이번에 맞추는 폭. 가운데 콘텐츠 1280px(`container`). 반응형은 이번 범위 밖(PRD 10절) |

- 간격은 4px 단위(`space-1` 4 ~ `space-12` 48). 카드 사이 24(`space-6`), 제목 아래 32(`space-8`), 영역 위 여백 72(`section`).
- 머리글 높이 90px(`header`).

## Elevation & Depth

> 💡 무엇이 위에 떠 있는지 보여 주는 방법이에요(그림자, 테두리, 바탕색 차이).

- 쌓임 순서: 머리글 110(`--z-header`) > 하위 메뉴·언어 목록 10(`--z-dropdown`).
- 그림자는 영역마다 값이 달라서 아직 토큰이 없어요. `css/style.css` 에 6가지가 있어요(예: 언어 목록 `0 0 8px rgba(26, 26, 26, 0.08)`). 여러 곳에서 같은 값이 나오면 토큰으로 묶어요.

## Shapes

> 💡 모서리 둥글기 규칙이에요. 한 화면에서 둥근 것과 각진 것을 섞지 않아요.

| 토큰 | 값 | 어디에 쓰나 | 원본에서 잰 곳 |
|---|---|---|---|
| sm | 2px | 작은 버튼 | `hero.md` |
| md | 6px | 축제·이벤트 카드 사진 | `event.md` |
| lg | 12px | 카드 | `hero.md` |
| full | 999px | 원형 버튼 · 알약 모양 | — |

## Motion & Micro-interaction

> 💡 무엇이, 얼마나 빨리 움직이나예요. 작은 변화는 빠르게, 큰 변화는 천천히. `prefers-reduced-motion`(움직임 줄이기 설정)을 켠 사람에게는 움직임을 줄여요.

- 지금 코드: 마우스 올림 변화 0.3s(`css/style.css`), 색다른 주제 카드 모서리 0.5s. 원본과 같은지는 확인 못 함.
- 자동 슬라이드: 3000ms마다 넘김 (히어로 · 홍보 배너 1·2, `js/sw*.js`).
- 움직임 줄이기 설정은 아직 처리하지 않았어요 (11장 마무리 점검에서).

## Voice & Content Strategy

> 💡 화면 글자의 규칙이에요. 버튼은 결과를 말하는 동사로("저장하기"), 빈 화면·오류 문구는 무엇이 일어났고 다음에 무엇을 하면 되는지 말해요.

- 버튼 말: 원본처럼 짧은 낱말("더보기", "바로가기", "신고", "등록")
- 글자 없는 버튼에는 `aria-label`(예: "언어선택", "홍보배너 롤링 정지")
- 원본 알림 말: "좋아요를 누르셨습니다." / "좋아요가 취소되었습니다." (2026-12-10 관찰)
- 빈 화면 · 오류 문구: 8~10장에서 정해요

## Components

> 💡 부품마다 상태(보통·마우스 올림·눌림·꺼짐·키보드 초점)와 쓰는 토큰이에요. React에서는 상태·종류가 props가 돼요(강의 Day 26 컴포넌트 정의표).

| 부품 | 나오는 화면 | 종류·상태 | 쓰는 토큰 · 코드 위치 |
|---|---|---|---|
| 이전·다음 원형 버튼 | AI 요약 · 여행 코스 · 색다른 주제 · 축제 · 이벤트 | 보통 | `on-surface-strong` · `--btn-size` · `css/components.css` |
| 숫자 페이지 + 진행 막대 | 색다른 주제 · 축제 · 이벤트 | 슬라이드가 바뀔 때 숫자 갱신 | `counter-muted` · `css/components.css` |
| 더보기 | 축제 · 이벤트 · 여행 소식 | 보통 | `icon-muted` · `css/components.css` |
| 카드 (`card`) | AI 요약 · 여행 코스 · 축제 · 이벤트 | 보통 · 마우스 올림(테두리·그림자·사진 크기) | `surface` · `rounded.lg` · `--card-img-h` · `css/components.css` |
| 이름표 (`card-badge`) | 이벤트 | 진행중 | `badge-ongoing` · `css/components.css` |
| 정지·재생 버튼 | 히어로 · 홍보 배너 1·2 | 넘어가는 중 · 멈춤(`is-paused`) · 마우스 올림 | `surface-muted` · `css/style.css` |
| 언어 선택 | 머리글 | 닫힘 · 열림(`is-open`) · 항목 마우스 올림 | `surface-muted` · `body-sm` · `css/style.css` |
| 하위 메뉴 | 머리글 | 닫힘 · 열림(`is-open`) | `primary` · `title-md` · `css/style.css` |
| 좋아요 버튼 | 여행기사 상세 | 안 누름 · 누름 | 7장에서 원본 측정 |
| 팝업 (로그인 안내 · 신고) | 여행기사 상세 | 닫힘 · 열림 | 7장에서 원본 측정 |

## Do's and Don'ts

> 💡 지키면 일관되고, 어기면 어색해지는 규칙이에요. 봐 줄 때 이 목록으로 확인해요.

- Do: 색·글자·간격·모서리는 `css/tokens.css` 변수(`var(--이름)`)로 쓰기
- Do: 상태(열림·멈춤·눌림)는 `is-` 클래스로 나타내기
- Do: 글자 대비 WCAG AA(4.5:1) 이상
- Don't: 토큰에 없는 색·간격을 코드에 바로 쓰기 — 지금 `css/style.css` 에 바로 쓴 굵기(500·700)가 남아 있어요
- Don't: 원본 사진·아이콘이 들어간 화면을 배포·공개하기
