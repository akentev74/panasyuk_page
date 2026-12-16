export function initPhotoCardReveals() {
  const items = [...document.querySelectorAll("[data-photo-card]")]
    .map((card) => ({
      button: card.querySelector("[data-photo-card-toggle]"),
      image: card.querySelector("[data-photo-card-image]"),
      hideTimer: null,
    }))
    .filter(({ button, image }) => button && image);

  if (!items.length) return;

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const duration = reducedMotion ? 0 : 300;

  let activeItem = null;

  function showImage(item) {
    clearTimeout(item.hideTimer);

    item.hideTimer = null;

    if (item.image.style.display === "none") {
      item.image.style.opacity = "0";
      item.image.style.display = "block";

      // Фиксируем начальное состояние перед переходом.
      void item.image.offsetWidth;
    }

    item.image.style.opacity = "1";

    item.button.setAttribute("aria-expanded", "true");
  }

  function hideImage(item) {
    clearTimeout(item.hideTimer);

    item.image.style.opacity = "0";

    item.button.setAttribute("aria-expanded", "false");

    if (duration === 0) {
      item.image.style.display = "none";
      item.hideTimer = null;
      return;
    }

    item.hideTimer = setTimeout(() => {
      item.image.style.display = "none";
      item.hideTimer = null;
    }, duration);
  }

  function closeActive() {
    if (!activeItem) return;

    hideImage(activeItem);

    activeItem = null;
  }

  function toggle(item) {
    const isActive = activeItem === item;

    closeActive();

    if (!isActive) {
      activeItem = item;

      showImage(item);
    }
  }

  items.forEach((item) => {
    item.image.style.display = "none";
    item.image.style.opacity = "0";

    item.button.setAttribute("aria-expanded", "false");

    if (reducedMotion) {
      item.image.style.transitionDuration = "0s";
    }

    item.button.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();

      toggle(item);
    });

    item.button.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") {
        return;
      }

      event.preventDefault();

      if (!event.repeat) {
        toggle(item);
      }
    });
  });

  document.addEventListener("click", (event) => {
    if (!activeItem) return;

    const clickedButton = activeItem.button.contains(event.target);
    const clickedImage = activeItem.image.contains(event.target);

    if (!clickedButton && !clickedImage) {
      closeActive();
    }
  }, true);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeActive();
    }
  });
}