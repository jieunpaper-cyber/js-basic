// 요소 선택하기
const languageWrap = document.querySelector(".language-wrap");
// console.log(languageWrap);
const languageBtn = languageWrap.querySelector("button");
// console.log(languageBtn);

languageBtn.addEventListener("click", function () {
  console.log("언어선택 버튼 클릭했습니다!");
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
