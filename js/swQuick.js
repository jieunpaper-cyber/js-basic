// 빠른 메뉴 — 원본 옵션 (2026-12-09 측정, swiper.params)
// 9칸이 1280 안에 다 들어가서 원본도 움직이지 않아요(잠김). 칸 사이는 (1280 − 122 × 9) ÷ 8 = 22.75

// 빠른 메뉴 영역에 Swiper 기능을 생성
const swQuick = new Swiper(".sw-quick", {
  slidesPerView: "auto", // 각 메뉴의 실제 너비에 맞춰 슬라이드 표시
  spaceBetween: 22.75, // 메뉴 슬라이드 사이 간격을 22.75px로 설정
});
