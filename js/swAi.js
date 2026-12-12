// AI 요약 — 원본 옵션 (2026-12-09 측정, swiper.params)
const swAi = new Swiper(".sw-ai", {
  slidesPerView: "auto", // 슬라이드 너비에 맞춰 한 화면에 보이는 개수 자동 조절
  centeredSlides: true, // 현재 활성화된 슬라이드를 가운데 배치
  spaceBetween: 24, // 슬라이드 사이 간격을 24px로 설정
  loop: true, // 마지막 슬라이드 다음에 첫 슬라이드가 이어지도록 반복
  pagination: {
    el: ".sw-ai .swiper-pagination", // 페이지 표시가 들어갈 HTML 요소 지정
    type: "bullets", // 페이지 표시를 숫자가 아닌 점 형태로 설정
  },
  navigation: {
    nextEl: ".sw-ai .swiper-button-next", // 다음 슬라이드 버튼 연결
    prevEl: ".sw-ai .swiper-button-prev", // 이전 슬라이드 버튼 연결
  },
});
