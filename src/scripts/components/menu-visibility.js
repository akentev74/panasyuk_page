export function initMenuVisibility() {
  const menu = document.querySelector(".wrapper-menu_portraits");
  const logo = document.querySelector(".header .header__logo");

  if (!menu || !logo) return;

  const images = [...document.querySelectorAll("main img")];

  let frameId = null;

  function alignMenu() {
    const logoRect = logo.getBoundingClientRect();

    const centerY =
      logoRect.top + window.scrollY + logoRect.height / 2;

    menu.style.setProperty(
      "--portraits-menu-top",
      `${centerY}px`
    );
  }

  function updateVisibility() {
    frameId = null;

    const menuRect = menu.getBoundingClientRect();

    const overlaps = images.some((img) => {
      const style = window.getComputedStyle(img);

      if (
        style.display === "none" ||
        style.visibility === "hidden" ||
        Number(style.opacity) === 0
      ) {
        return false;
      }

      const rect = img.getBoundingClientRect();

      if (!rect.width || !rect.height) return false;

      return (
        menuRect.left < rect.right &&
        menuRect.right > rect.left &&
        menuRect.top < rect.bottom &&
        menuRect.bottom > rect.top
      );
    });

    menu.classList.toggle("is-over-photo", overlaps);
  }

  function scheduleUpdate() {
    if (frameId !== null) return;

    frameId = requestAnimationFrame(updateVisibility);
  }

  function refresh() {
    alignMenu();
    scheduleUpdate();
  }

  window.addEventListener("scroll", scheduleUpdate, {
    passive: true,
  });

  window.addEventListener("resize", refresh);
  window.addEventListener("load", refresh);

  document.addEventListener("click", scheduleUpdate);
  document.addEventListener("transitionend", scheduleUpdate);

  document.fonts.ready.then(refresh);

  refresh();
}