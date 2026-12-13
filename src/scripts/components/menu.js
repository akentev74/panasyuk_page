export function initMenu() {
  const openButton = document.querySelector("[data-menu-open]");
  const modal = document.querySelector("[data-menu-modal]");
  const container = modal?.querySelector(".menu-container");
  const closeButton = modal?.querySelector("[data-menu-close]");

  if (!openButton || !modal || !container || !closeButton) {
    return;
  }

  let previousFocus = null;

  const focusableSelector = [
    "a[href]",
    "button:not([disabled])",
    '[tabindex]:not([tabindex="-1"])',
  ].join(",");

  function getFocusableElements() {
    return [...modal.querySelectorAll(focusableSelector)].filter(
      (element) => !element.hasAttribute("hidden")
    );
  }

  function openMenu() {
    previousFocus =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    modal.setAttribute("aria-hidden", "false");
    openButton.setAttribute("aria-expanded", "true");
    document.body.classList.add("is-scroll-locked");

    requestAnimationFrame(() => {
      container.setAttribute("aria-hidden", "false");
      closeButton.focus();
    });
  }

  function closeMenu() {
    container.setAttribute("aria-hidden", "true");
    modal.setAttribute("aria-hidden", "true");
    openButton.setAttribute("aria-expanded", "false");
    document.body.classList.remove("is-scroll-locked");

    previousFocus?.focus();
  }

  function trapFocus(event) {
    if (
      event.key !== "Tab" ||
      modal.getAttribute("aria-hidden") !== "false"
    ) {
      return;
    }

    const focusableElements = getFocusableElements();

    if (!focusableElements.length) {
      return;
    }

    const first = focusableElements[0];
    const last = focusableElements[focusableElements.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    }

    if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  openButton.addEventListener("click", openMenu);
  closeButton.addEventListener("click", closeMenu);

  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeMenu();
    }
  });

  modal.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (
      event.key === "Escape" &&
      modal.getAttribute("aria-hidden") === "false"
    ) {
      closeMenu();
    }

    trapFocus(event);
  });
}