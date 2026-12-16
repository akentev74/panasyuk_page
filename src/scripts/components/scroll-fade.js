export function initScrollFade({
  targetSelector,
  triggerSelector,
  start = 0.1,
  end = 0.6,
  from = 1,
  to = 0,
  rootMargin = "0px",
  mobileExit = false,
}) {
  const target = document.querySelector(targetSelector);
  const trigger = document.querySelector(triggerSelector);

  if (!target || !trigger) return;

  const clamp = (value) => Math.min(Math.max(value, 0), 1);

  const observer = new IntersectionObserver(
    ([entry]) => {
      const progress = clamp((entry.intersectionRatio - start) / (end - start));

      target.style.opacity = from + (to - from) * progress;
    },
    {
      threshold: Array.from({ length: 21 }, (_, index) => index / 20),
      rootMargin,
    },
  );

  if (!mobileExit) {
    observer.observe(trigger);
    return;
  }

  const mobile = window.matchMedia("(max-width: 768px)");

  function updateMobileOpacity() {
    const rect = target.getBoundingClientRect();

    if (!rect.height) return;

    const fadeDistance = Math.min(rect.height * 0.4, window.innerHeight * 0.4);

    const progress = clamp(rect.bottom / fadeDistance);

    target.style.opacity = progress;
  }

  function updateMode() {
    observer.disconnect();

    window.removeEventListener("scroll", updateMobileOpacity);
    window.removeEventListener("resize", updateMobileOpacity);
    window.removeEventListener("load", updateMobileOpacity);

    if (mobile.matches) {
      window.addEventListener("scroll", updateMobileOpacity, {
        passive: true,
      });

      window.addEventListener("resize", updateMobileOpacity);
      window.addEventListener("load", updateMobileOpacity);

      updateMobileOpacity();
    } else {
      observer.observe(trigger);
    }
  }

  mobile.addEventListener("change", updateMode);

  updateMode();
}
