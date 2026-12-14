// 히어로 — 원본 옵션 (2026-12-09 측정, docs/reference/hero.md "움직임")
// 정지·재생 버튼 동작은 2부(JS) 미션이에요. (CSS에는 .hero-sec.is-paused 모양만 준비)
const swHero = new Swiper(".sw-hero", {
  slidesPerView: "auto",
  centeredSlides: true,
  spaceBetween: 16,
  loop: true,
  autoplay: {
    delay: 3000,
  },
  pagination: {
    el: ".sw-hero .swiper-pagination",
    type: "fraction",
  },
  navigation: {
    nextEl: ".sw-hero .swiper-button-next",
    prevEl: ".sw-hero .swiper-button-prev",
  },
});

// 누르면 자동 재생을 멈추고, 다시 누르면 자동 재생이 켜짐
// 재생, 정지 아이콘 css/style.css 의 .hero-sec.is-paused, JS 클래스만 붙였다 뗐다
const heroSec = document.querySelector(".hero-sec");
const heroPlayBtn = heroSec.querySelector(".icon-pg-play");

heroPlayBtn.addEventListener("click", () => {
  if (swHero.autoplay.running) {
    // 도는 중 -> 멈추기
    swHero.autoplay.stop();
    heroSec.classList.add("is-paused");
    heroPlayBtn.setAttribute("aria-label", "메인 슬라이드 자동 넘김 재생");
  } else {
    // 멈춤 -> 재생
    swHero.autoplay.start();
    heroSec.classList.remove("is-paused");
    heroPlayBtn.setAttribute("aria-label", "메인 슬라이드 자동 넘김 정지");
  }
});
