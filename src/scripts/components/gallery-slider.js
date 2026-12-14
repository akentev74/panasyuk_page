export function initGallerySlider() {
  const wrapper = document.querySelector(".twinPeaks__wrapper");
  const images = document.querySelectorAll(".twinPeaks__img");
  const leftArrow = document.querySelector(".twinPeaks__icon-left");
  const rightArrow = document.querySelector(".twinPeaks__icon-right");

  if (!wrapper || !images.length || !leftArrow || !rightArrow) {
    return;
  }

  let currentIndex = 0;

  function updateSlider() {
    images.forEach((img, index) => {
      img.style.opacity = index === currentIndex ? "1" : "0";
      img.style.zIndex = index === currentIndex ? "2" : "1";
      img.style.transform = "translateX(0)";
    });
  }

  function slide(direction) {
    images[currentIndex].style.opacity = "0";
    images[currentIndex].style.zIndex = "1";

    if (direction === "right") {
      currentIndex = (currentIndex + 1) % images.length;
      images[currentIndex].style.transform = "translateX(100%)";
    } else {
      currentIndex = (currentIndex - 1 + images.length) % images.length;

      images[currentIndex].style.transform = "translateX(-100%)";
    }

    images[currentIndex].style.opacity = "1";
    images[currentIndex].style.zIndex = "2";

    setTimeout(() => {
      images[currentIndex].style.transform = "translateX(0)";
    }, 10);
  }

  rightArrow.addEventListener("click", () => {
    slide("right");
  });

  leftArrow.addEventListener("click", () => {
    slide("left");
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") slide("right");
    if (e.key === "ArrowLeft") slide("left");
  });

  updateSlider();
}
