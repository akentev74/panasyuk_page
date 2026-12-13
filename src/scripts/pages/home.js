import { initScrollLine } from "../components/scroll-line.js";
const clamp = (value, min = 0, max = 1) => Math.min(Math.max(value, min), max);

const reducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

function getVisibilityRatio(element) {
  const rect = element.getBoundingClientRect();
  const viewportHeight = window.innerHeight;

  const visibleHeight =
    Math.min(rect.bottom, viewportHeight) - Math.max(rect.top, 0);

  return clamp(visibleHeight / viewportHeight);
}

function createRafUpdater(update) {
  let scheduled = false;

  function requestUpdate() {
    if (scheduled) {
      return;
    }

    scheduled = true;

    requestAnimationFrame(() => {
      scheduled = false;
      update();
    });
  }

  window.addEventListener("scroll", requestUpdate, {
    passive: true,
  });

  window.addEventListener("resize", requestUpdate);

  requestUpdate();
}

function initScrollEffects() {
  const firstSection = document.querySelector(".first-main");
  const beautySection = document.querySelector(".beauty");

  const showSection = document.querySelector(".show");
  const showImage = document.querySelector(".show__img");
  const showText = document.querySelector(".show__content .beauty__text-ru");

  const manifestPhoto = document.querySelector(".manifest__photo");

  const heroSection = document.querySelector(".hero");
  const heroImage = document.querySelector(".hero__img");
  const heroText = document.querySelector(".hero__content .beauty__text-ru");

  const seeingSection = document.querySelector(".seeing");
  const seeingImage = document.querySelector(".seeing__img");
  const seeingText = document.querySelector(".seeing__inside-title");

  if (reducedMotion) {
    [beautySection, showImage, manifestPhoto, heroImage, heroText].forEach(
      (element) => {
        if (element) {
          element.style.opacity = "1";
        }
      },
    );

    if (seeingImage) {
      seeingImage.style.opacity = "0.4";
    }

    if (seeingText) {
      seeingText.style.opacity = "0.7";
    }

    return;
  }

  createRafUpdater(() => {
    if (firstSection) {
      const firstSectionHeight = firstSection.offsetHeight;
      const progress = clamp(window.scrollY / (firstSectionHeight * 0.6));

      firstSection.style.setProperty("--fade-opacity", String(progress));

      if (beautySection) {
        beautySection.style.opacity =
          window.scrollY > firstSectionHeight * 0.7 ? "1" : "0";
      }
    }

    if (showSection) {
      const showVisibility = getVisibilityRatio(showSection);

      if (showImage) {
        showImage.style.opacity = String(clamp((showVisibility - 0.2) / 0.8));
      }

      if (manifestPhoto) {
        const fadeStart = 0.7;
        const fadeProgress = clamp(
          (showVisibility - fadeStart) / (1 - fadeStart),
        );

        manifestPhoto.style.opacity = String(1 - fadeProgress);
      }
    }

    if (heroSection && heroImage && heroText) {
      const rect = heroSection.getBoundingClientRect();
      const sectionCenter = rect.top + rect.height / 2;
      const viewportCenter = window.innerHeight / 2;

      const distance = Math.abs(viewportCenter - sectionCenter);
      const opacity = 1 - clamp(distance / viewportCenter);

      heroImage.style.opacity = String(opacity);
      heroText.style.opacity = String(opacity);
    }

    if (seeingSection && seeingImage && seeingText) {
      const rect = seeingSection.getBoundingClientRect();
      const viewportHeight = window.innerHeight;

      const visibleHeight = Math.max(
        0,
        Math.min(rect.bottom, viewportHeight) - Math.max(rect.top, 0),
      );

      const maxVisibleHeight = Math.min(rect.height, viewportHeight);

      const visibility =
        maxVisibleHeight > 0 ? clamp(visibleHeight / maxVisibleHeight) : 0;

      const startPoint = 0.9;
      const endPoint = 1;

      const progress = clamp(
        (visibility - startPoint) / (endPoint - startPoint),
      );

      const easedProgress = Math.pow(progress, 1.5);

      seeingImage.style.opacity = String(0.4 + 0.6 * easedProgress);

      seeingText.style.opacity = String(0.7 * (1 - easedProgress));
    }

    if (showText && showImage) {
      const textRect = showText.getBoundingClientRect();
      const imageRect = showImage.getBoundingClientRect();

      const overlaps = !(
        textRect.right < imageRect.left ||
        textRect.left > imageRect.right ||
        textRect.bottom < imageRect.top ||
        textRect.top > imageRect.bottom
      );

      showText.style.color = overlaps
        ? "var(--c-light-grey)"
        : "var(--c-black-hover)";
    }
  });
}

function initPortfolioGlow() {
  const ellipses = document.querySelectorAll(".portfolio__ellipse");

  ellipses.forEach((ellipse) => {
    ellipse.addEventListener("pointermove", (event) => {
      if (reducedMotion) {
        return;
      }

      const rect = ellipse.getBoundingClientRect();

      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const distance = Math.hypot(x - centerX, y - centerY);

      const maxDistance = Math.hypot(centerX, centerY);
      const intensity = clamp(1 - distance / maxDistance);

      ellipse.style.setProperty("--glow-opacity", String(intensity * 0.6));

      ellipse.style.setProperty("--glow-position-x", `${(x - centerX) / 10}px`);

      ellipse.style.setProperty("--glow-position-y", `${(y - centerY) / 10}px`);
    });

    ellipse.addEventListener("pointerleave", () => {
      ellipse.style.setProperty("--glow-opacity", "0");
    });
  });
}

function initVideo() {
  const video = document.querySelector(".main__video-mp4");

  if (!video || reducedMotion) {
    return;
  }

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        video.play().catch(() => {
          // Браузер может заблокировать autoplay.
        });
      } else {
        video.pause();
      }
    },
    {
      threshold: 0.5,
    },
  );

  observer.observe(video);
}

initScrollEffects();
initPortfolioGlow();
initVideo();
initScrollLine();
