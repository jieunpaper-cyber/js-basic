const languageWrap = document.querySelector(".language-wrap");
const languageBtn = languageWrap.querySelector("button");
const languageLayer = languageWrap.querySelector(".language-layer");
// console.log(languageLayer);

languageBtn.addEventListener("click", () => {
  let isOpen = languageWrap.classList.toggle("is-open");
  console.log(isOpen);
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

// 하위 메뉴 열고 닫기
const header = document.querySelector(".header");
const headerDim = document.querySelector(".header-dim");

// 하위 메뉴가 있는 메뉴(여행·추천)를 모두 찾는다
const depthItems = document.querySelectorAll(".depth1-travel, .depth1-rec");
// console.log(depthItems);

depthItems.forEach((item) => {
  const depth1Btn = item.querySelector(".depth1-btn");
  // console.log(depth1Btn);

  depth1Btn.addEventListener("click", () => {
    // 전부 끄기 전에, 누른 메뉴가 열려 있었는지 기억해 둔다
    const isOpen = item.classList.contains("is-open");

    //  전부 끄기
    depth1Items.forEach((other) => {
      other.classList.remove("is-open");
      other.querySelector(".depth1-btn").setAttribute("aria-expanded", false);
    });
    header.classList.remove("is-menu-open");

    //  닫혀 있던 메뉴였으면 누른 것만 켜기
    if (!isOpen) {
      item.classList.add("is-open");
      depth1Btn.setAttribute("aria-expanded", true);
      header.classList.add("is-menu-open");
    }
  });
});

// 어두운 막을 누르면 모두 닫기
headerDim.addEventListener("click", () => {
  depth1Items.forEach((item) => {
    item.classList.remove("is-open");
    item.querySelector(".depth1-btn").setAttribute("aria-expended", false);
  });
  header.classList.remove("is-menu-open");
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
