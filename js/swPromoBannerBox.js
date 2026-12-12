// 정지 · 재생 버튼 (배너 1과 같은 방식)
const boxRollingBtn = document.querySelector(
  ".sw-promo-banner-box .icon-pg-play", // 두 번째 홍보 배너의 정지, 재생 버튼 선택
);
const boxStop = boxRollingBtn.querySelector(".stop"); // 정지 아이콘 선택
const boxPlay = boxRollingBtn.querySelector(".play"); // 재생 아이콘 선택

// 홍보 배너 2 — 원본 옵션 (2026-12-08 측정)
const swPromoBannerBox = new Swiper(".sw-promo-banner-box", {
  slidesPerView: 1, // 한 화면에 슬라이드 하나씩 표시
  spaceBetween: 12, // 슬라이드 사이 간격을 12px로 설정
  loop: true, // 마지막 슬라이드 다음에 첫 슬라이드가 이어지도록  반복
  autoplay: {
    delay: 3000, // 3초마다 다음 슬라이드로 자동 이동
  },
  pagination: {
    el: ".sw-promo-banner-box .swiper-pagination", // 페이지 표시 요소 저장
    type: "bullets", // 페이지 표시를 점 형태로 설정
  },
});

// 정지, 재생 버튼 클릭 이벤트
boxRollingBtn.addEventListener("click", () => {
  if (swPromoBannerBox.autoplay.running) { // 자동 재생 중인지 확인
    // 돌아가는 중 → 멈추기
    swPromoBannerBox.autoplay.stop(); // 자동 재생 정지
    boxStop.style.display = "none"; // 정지 아이콘 숨기기
    boxPlay.style.display = "flex"; // 재생 아이콘 표시
    boxRollingBtn.setAttribute("aria-label", "홍보배너 롤링 재생"); // 스크린 리더에 재생 버튼이라고 안내
  } else {
    // 멈춤 → 다시 시작
    swPromoBannerBox.autoplay.start(); // 자동 재생 다시 시작
    boxStop.style.display = "flex"; // 정지 아이콘 표시
    boxPlay.style.display = "none"; // 재생 아이콘 숨기기
    boxRollingBtn.setAttribute("aria-label", "홍보배너 롤링 정지"); // 스크린 리더에 정지 버튼이라고 안내
  }
});
