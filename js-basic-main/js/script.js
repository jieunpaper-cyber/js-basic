// 언어 선택 영역을 HTML에서 찾아서 변수에 저장해라
const languageWrap = document.querySelector(".language-wrap");
// 언어 선택 영역 안에 있는 버튼을 선택해라
const languageBtn = languageWrap.querySelector("button");
// 언어 목록 영역을 선택해라
const languageLayer = languageWrap.querySelector(".language-layer");
// console.log(languageLayer);

// 버튼을 클릭하면 메뉴 열고 닫기를 실행해라
languageBtn.addEventListener("click", () => {
  //  is-open 클래스를 추가하거나 제거하고 결과를 저장해라
  let isOpen = languageWrap.classList.toggle("is-open");
  // 메뉴의 열림/닫힘의 결과를 콘솔에 출력해라
  console.log(isOpen);
  // 메뉴의 상태를 aria-expanded 속성에 반영해라
  languageBtn.setAttribute("aria-expanded", isOpen);
});

// 바깥을 누르면 닫기
// 문서 전체의 클릭 이벤트 감지
document.addEventListener("click", (e) => {
  // 누른 곳이 언어 선택 상자 안이 아니면 (클릭한 곳이 언어 선택 영역 바깥이라면)
  if (!languageWrap.contains(e.target)) {
    // 열림 상태의 클래스를 제거해라
    languageWrap.classList.remove("is-open");
    // 접근성 상태를 닫힘(false)으로 변경해라
    languageBtn.setAttribute("aria-expanded", false);
  }
});

// 스터디 알림 모달
// const modal = document.querySelector(".modal");
// const modalClose = document.querySelector(".modal-close");

// const closeModal = () => {
//   modal.classList.add("close");
// };

// modalClose.addEventListener("click", closeModal);
// modal.addEventListener("click", (e) => {
//   if (e.target === modal) closeModal();
// });
