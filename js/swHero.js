// 히어로 — 원본 옵션 (2026-12-09 측정, docs/reference/hero.md "움직임")
// 정지·재생 버튼 동작은 2부(JS) 미션이에요. (CSS에는 .hero-sec.is-paused 모양만 준비)

// Swiper 슬라이드 기능을 생성하고 옵션을 설정
const swHero = new Swiper(".sw-hero", {
  slidesPerView: "auto", // 한 화면에 보여줄 슬라이드 개수를 자동으로 계산
  centeredSlides: true, // 현재 슬라이드를 가운데 배치
  spaceBetween: 16, // 슬라이드 사이 간격을 16px로 설정
  loop: true, // 마지막 슬라이드 다음에 첫 슬라이드가 이어지도록 설정
  autoplay: {
    delay: 3000, // 3초마다 다음 슬라이드로 자동 이동
  },
  pagination: {
    el: ".sw-hero .swiper-pagination", // 페이지 번호를 표시할 HTML 요소 지정
    type: "fraction", // 현재 번호 / 전체 번호 형태로 표시
  },
  navigation: {
    nextEl: ".sw-hero .swiper-button-next", // 다음 슬라이드 버튼 지정
    prevEl: ".sw-hero .swiper-button-prev", // 이전 슬라이드 버튼 지정
  },
});

// 누르면 자동 재생을 멈추고, 다시 누르면 자동 재생이 켜짐
// 재생, 정지 아이콘 css/style.css 의 .hero-sec.is-paused, JS 클래스만 붙였다 뗐다
const heroSec = document.querySelector(".hero-sec");
const heroPayBtn = heroSec.querySelector(".icon-pg-play");

heroPlayBtn.addEventListener("click", () => {
  if (swHero.autoplay.running) {
    // 도는 중 -> 멈추기
    swHero.autoplay.stop();
    heroSec.classList.add("is-paused");
    heroPlayBtn.setAttribute("aria-label", "메인 슬라이드 자동 넘김 재생");
  } else {
    // 멈춤 -> 재생
    swHero.autoplay.start();
    heroSec.classList.remove(".is-paused");
    heroPlayBtn.setAttribute("aria-label", "메인 슬라이드 자동 넘김 정지");
  }
});
