export function initLightbox() {
  const images = document.querySelectorAll(".artDecor__img");
  const modal = document.querySelector(".artDecor-modal");
  const modalImg = document.querySelector(".artDecor-modal__img");
  const modalClose = document.querySelector(".artDecor-modal__close");

  if (!images.length || !modal || !modalImg || !modalClose) {
    return;
  }

  images.forEach((img) => {
    img.addEventListener("click", function (e) {
      e.stopPropagation();

      modal.style.display = "block";
      modalImg.src = this.src;
      modalImg.alt = this.alt;

      document.body.style.overflow = "hidden";
    });
  });

  modalClose.addEventListener("click", function (e) {
    e.stopPropagation();
    closeModal();
  });

  modal.addEventListener("click", function (e) {
    if (e.target === modal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && modal.style.display === "block") {
      closeModal();
    }
  });

  function closeModal() {
    modal.classList.add("hidden");

    setTimeout(() => {
      modal.style.display = "none";
      modal.classList.remove("hidden");
      document.body.style.overflow = "";
    }, 300);
  }
}
