// 힐링 여행 슬라이드 설정
const swHealingTravel = new Swiper(".sw-healing-travel", {
  slidesPerView: "auto", // 슬라이드 너비에 맞춰 한 화면에 보이는 개수 자동 조절
  effect: "cards", // 카드가 겹쳐지는 형태의 슬라이드 효과 적용
  centeredSlides: true, // 활성화된 카드를 가운데 배치
  loop: true, // 마지막 슬라이드 다음에 첫 슬라이드가 이어지도록 반복
  cardsEffect: {
    slideShadows: false, // 카드에 기본 그림자 효과를 적용하지 않음
    rotate: false, // 카드가 회전하는 효과 사용 안 함
    perSlideOffset: 50.6, // 카드가 겹쳐지는 간격 설정
  },
  navigation: {
    nextEl: ".sw-healing-travel .swiper-button-next", // 다음 슬라이드 버튼 연결
    prevEl: ".sw-healing-travel .swiper-button-prev", // 이전 슬라이드 버튼 연결
  },
  pagination: {
    el: ".sw-healing-travel .swiper-pagination", // 페이지 표시 요소 지정
  },
});
