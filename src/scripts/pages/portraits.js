import { initScrollFade } from "../components/scroll-fade.js";
import { initVisibilityZooms } from "../components/scroll-zoom.js";
import { initPhotoReveals } from "../components/photo-reveal.js";
import { initPhotoCardReveals } from "../components/photo-card-reveal.js";
import { initImageSwaps } from "../components/image-swap.js";
import { initMenuVisibility } from "../components/menu-visibility.js";

function initPortraitFades() {
  initScrollFade({
    targetSelector: ".first-section__second_portrait",
    triggerSelector: ".naked-women",
    mobileExit: true,
  });

  initScrollFade({
    targetSelector: ".naked-women__main-img",
    triggerSelector: ".coupleInLove",
    mobileExit: true,
  });

  initScrollFade({
    targetSelector: ".photo-cards__main-img",
    triggerSelector: ".portraitsPhoto-cards__wrapper",
    mobileExit: true,
  });

  initScrollFade({
    targetSelector: ".secondBlockPhoto__bay-img",
    triggerSelector: ".secondBlockPhoto__wrapper-antohaMC",
    start: 0.3,
    end: 0.6,
    mobileExit: true,
  });

  initScrollFade({
    targetSelector: ".moscowPeople__wrapper-ironMan",
    triggerSelector: ".moscowPeople__wrapper-ironMan-left",
    start: 0,
    end: 1,
    from: 0.2,
    to: 1,
    rootMargin: "0px 0px -100px 0px",
  });

  initScrollFade({
    targetSelector: ".studio__wrapper-girl-tights-img-right",
    triggerSelector: ".studio__wrapper-plasticGirl",
    start: 0.2,
    end: 0.7,
  });
};

function initPortraitZooms() {
  initVisibilityZooms([
    {
      targetSelector: ".secondBlockPhoto__bay-img-2",
      triggerSelector: ".secondBlockPhoto",
      from: 0.7,
      to: 1,
    },
    {
      targetSelector: ".setInForest__wrapper-river-img-1",
      triggerSelector: ".setInForest__wrapper-river",
      from: 0.75,
      to: 1,
    },
    {
      targetSelector: ".studio__wrapper-girl-tights-img-left",
      triggerSelector: ".studio__wrapper-girl-tights",
      from: 0.75,
      to: 1,
    },
    {
      targetSelector: ".studio__wrapper-studioTsenev-img-left",
      triggerSelector: ".studio__wrapper-studioTsenev",
      from: 0.75,
      to: 1,
    },
    {
      targetSelector: ".studio__wrapper-studioTsenev-img-right",
      triggerSelector: ".studio__wrapper-studioTsenev",
      from: 1,
      to: 0.75,
    },
  ]);
};
function initPortraitReveals() {
  initPhotoReveals([
    {
      containerSelector: ".naked-women",
      buttonSelector: ".naked-women__icon",
      imageSelector: ".naked-women__hidden-img",
    },
    {
      containerSelector: ".studio__wrapper-girl-tights",
      buttonSelector: ".girl-tights__icon",
      imageSelector: ".studio__wrapper-girl-tights-img-left",
      mobileOnly: true,
    },
    {
      containerSelector: ".moscowPeople__wrapper-moscowMan",
      buttonSelector: ".moscowMan__icon",
      imageSelector: ".moscowPeople__moscowMan-img_hidden",
      mobileOnly: true,
    },
    {
      containerSelector: ".setInForest__wrapper-river",
      buttonSelector: ".tsenevRiver__icon",
      imageSelector: ".moscowPeople__moscowMan-img_hidden",
      mobileOnly: true,
    },
    {
      containerSelector: ".setInForest__wrapper-forest",
      buttonSelector: ".forestWomen__icon",
      imageSelector: ".moscowPeople__moscowMan-img_hidden",
      mobileOnly: true,
    },
  ]);
};
function initSecondPortraitWidth() {
  const image = document.querySelector(
    ".first-section__second_portrait"
  );

  if (!image) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  let startWidth = 0;

  function updateWidth() {
    const progress = Math.min(
      Math.max((window.scrollY - 200) / 300, 0),
      1
    );

    image.style.width = `${startWidth + 100 * progress}px`;
  }

  function updateDimensions() {
    image.style.removeProperty("width");

    startWidth = image.clientWidth;

    updateWidth();
  }

  window.addEventListener("scroll", updateWidth, {
    passive: true,
  });

  window.addEventListener("resize", updateDimensions);
  window.addEventListener("load", updateDimensions);

  updateDimensions();
}

function initCoupleInLove() {
  const img2 = document.querySelector(".coupleInLove__img-2");
  const wrapper = document.querySelector(".coupleInLove__wrapper");
  const section = document.querySelector(".coupleInLove");

  if (!img2 || !wrapper || !section) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  let maxMargin = 0;

  function updatePosition() {
    const rect = section.getBoundingClientRect();

    const viewportHeight = window.innerHeight;
    const totalDistance = viewportHeight + rect.height;

    const progress = Math.min(
      Math.max(
        (viewportHeight - rect.top) / totalDistance,
        0
      ),
      1
    );

    img2.style.marginTop = `${progress * maxMargin}px`;
  }

  function updateDimensions() {
    img2.style.marginTop = "0px";

    maxMargin = Math.max(
      wrapper.clientHeight - img2.clientHeight,
      0
    );

    updatePosition();
  }

  window.addEventListener("scroll", updatePosition, {
    passive: true,
  });

  window.addEventListener("resize", updateDimensions);
  window.addEventListener("load", updateDimensions);

  updateDimensions();
}

function initPortraits() {
  initSecondPortraitWidth();
  initCoupleInLove();

  initPortraitFades();
  initPortraitZooms();
  initPortraitReveals();

  initPhotoCardReveals();
  initImageSwaps();
  initMenuVisibility();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initPortraits, {
    once: true,
  });
} else {
  initPortraits();
}