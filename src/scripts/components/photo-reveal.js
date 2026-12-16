export function initPhotoReveals(configs) {
  const mobile = window.matchMedia("(max-width: 620px)");

  const items = configs
    .map((config) => {
      const container = document.querySelector(config.containerSelector);

      return {
        container,
        mobileOnly: config.mobileOnly ?? false,
        button: container?.querySelector(config.buttonSelector),
        images: [...(container?.querySelectorAll(config.imageSelector) ?? [])],
      };
    })
    .filter(({ button, images }) => button && images.length);

  if (!items.length) return;

  let activeItem = null;

  function setVisibility(item, isVisible) {
    item.container.classList.toggle("is-photo-revealed", isVisible);

    item.button.setAttribute("aria-expanded", String(isVisible));
  }

  function closeActive() {
    if (!activeItem) return;

    setVisibility(activeItem, false);

    activeItem = null;
  }

  function toggle(item) {
    if (item.mobileOnly && !mobile.matches) return;

    const isActive = activeItem === item;

    closeActive();

    if (!isActive) {
      setVisibility(item, true);

      activeItem = item;
    }
  }

  items.forEach((item) => {
    setVisibility(item, false);

    item.button.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();

      toggle(item);
    });
  });

  document.addEventListener(
    "click",
    (event) => {
      if (!activeItem) return;

      const clickedButton = activeItem.button.contains(event.target);

      const clickedImage = activeItem.images.some((image) =>
        image.contains(event.target),
      );

      if (!clickedButton && !clickedImage) {
        closeActive();
      }
    },
    true,
  );

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeActive();
    }
  });

  mobile.addEventListener("change", () => {
    if (activeItem?.mobileOnly) {
      closeActive();
    }
  });
}
