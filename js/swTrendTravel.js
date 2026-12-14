// 트렌드 여행 슬라이드 설정
const swTrendTravel = new Swiper(".sw-trend-travel", {
  slidesPerView: "auto", // 슬라이드 너비에 맞춰 한 화면에 보이는 개수 자동 조절
  centeredSlides: true, // 현재 활성화된 슬라이드를 가운데 배치
  loop: true, // 마지막 슬라이드 다음에 첫 슬라이드가 이어지도록 반복
  spaceBetween: 24, // 슬라이드 사이 간격을 24px로 설정
  pagination: {
    el: ".sw-trend-travel .swiper-pagination", // 페이지 표시 기능을 적용할 HTML 요소 지정
    type: "progressbar", // 페이지 표시를 진행률 막대 형태로 설정
  },
  navigation: {
    nextEl: ".sw-trend-travel .swiper-button-next", // 다음 슬라이드 버튼으로 사용할 HTML 요소 지정
    prevEl: ".sw-trend-travel .swiper-button-prev", // 이전 슬라이드 버튼으로 사용할 HTML 요소 지정
  },
});
