export function initImageSwaps() {
  const containers = document.querySelectorAll("[data-image-swap]");

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  containers.forEach((container) => {
    const button = container.querySelector("[data-image-swap-toggle]");

    const first = container.querySelector("[data-image-swap-first]");

    const second = container.querySelector("[data-image-swap-second]");

    if (!button || !first || !second) return;

    let current = first;
    let isAnimating = false;

    container.classList.add("is-swap-ready");
    first.classList.add("is-current");

    function toggle() {
      if (isAnimating) return;

      isAnimating = true;

      const next = current === first ? second : first;

      const duration = reducedMotion.matches ? 0 : 500;

      function switchImages() {
        current.classList.remove("is-current");

        next.classList.add("is-current");

        current = next;

        button.setAttribute(
          "aria-pressed",
          String(current === second)
        );

        // Фиксируем начальное состояние нового изображения.
        void current.offsetWidth;

        container.classList.remove("is-swap-fading");

        if (duration === 0) {
          isAnimating = false;
          return;
        }

        setTimeout(() => {
          isAnimating = false;
        }, duration);
      }

      if (duration === 0) {
        switchImages();
        return;
      }

      container.classList.add("is-swap-fading");

      setTimeout(switchImages, duration);
    }

    button.addEventListener("click", toggle);

    button.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") {
        return;
      }

      event.preventDefault();

      if (!event.repeat) {
        toggle();
      }
    });
  });
}