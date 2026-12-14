// 프로모션 배너의 정지, 재생 버튼 요소 선택
const stopPlayBtn = document.querySelector(".sw-promo-banner .icon-pg-play");
const stop = stopPlayBtn.querySelector(".stop");
const play = stopPlayBtn.querySelector(".play");

// 프로모션 배너 슬라이드 설정
const swPromoBannerSwiper = new Swiper(".sw-promo-banner", {
  loop: true, // 마지막 슬라이드 다음에 첫 슬라이드가 이어지도록 반복
  speed: 500, // 슬라이드가 넘어가는 애니메이션 속도를 500ms로 설정
  autoplay: {
    delay: 3000, // 3초마다 다음 슬라이드로 자동 이동
    disableOnInteraction: false, // 사용자가 조작해도 자동 재생 유지
  },
  pagination: {
    el: ".sw-promo-banner .swiper-pagination", // 페이지 번호가 표시될 HTML 요소 지정
    type: "fraction", // 현재 슬라이드 / 전체 슬라이드 형태로 표시
  },
});

// 슬라이드 정지, 재생 버튼 기능
stopPlayBtn.addEventListener("click", () => {
  // 자동 재생 중인지 확인
  if (swPromoBannerSwiper.autoplay.running) {
    // 돌아가는 중 -> 멈추기
    // 재생 중이면 자동 재생 정지
    swPromoBannerSwiper.autoplay.stop();
    stop.style.display = "none"; // 정지 아이콘 숨기기
    play.style.display = "block"; // 재생 아이콘 보여주기
  } else {
    // 멈추어 있음 -> 다시 시작
    // 정지 상태이면 자동 재생 다시 시작
    swPromoBannerSwiper.autoplay.start();
    stop.style.display = "block"; // 정지 아이콘 보여주기
    play.style.display = "none"; // 재생 아이콘 숨기기
  }
});
