export function initExpandableText() {
  const plusIcon = document.querySelector(".kidIt-icon");
  const textBlock = document.querySelector(".kidIt__text");

  if (!plusIcon || !textBlock) {
    return;
  }

  function toggleText(event) {
    event.stopPropagation();

    const isVisible = textBlock.classList.toggle("visible");

    plusIcon.classList.toggle("rotated", isVisible);
  }

  function closeText() {
    textBlock.classList.remove("visible");
    plusIcon.classList.remove("rotated");
  }

  plusIcon.addEventListener("click", toggleText);

  document.addEventListener("click", closeText);

  textBlock.addEventListener("click", (event) => {
    event.stopPropagation();
  });
}
