// 변수를 선언 하고 할당한다.
const languageWrap = document.querySelector(".language-wrap");
const languageBtn = languageWrap.querySelector("button");
const languageLayer = languageWrap.querySelector(".language-layer");
// console.log(languageLayer);

// 언어 선택 버튼 클릭 이벤트 리스너 추가
languageBtn.addEventListener("click", () => {
 // 언어 선택 버튼을 클릭 할 때마다 is-open 클래스를 추가 또는 제거
 const isOpen = languageWrap.classList.toggle("is-open");
 console.log(isOpen);

 // aria-expanded 상태 변경
 languageBtn.setAttribute("aria-expanded", isOpen);
});

// 바깥을 누르면 닫기
document.addEventListener("click", (e) => {
 // 누른 곳이 언어 선택 상자 안이 아니면
 if (!languageWrap.contains(e.target)) {
  languageWrap.classList.remove("is-open");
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
