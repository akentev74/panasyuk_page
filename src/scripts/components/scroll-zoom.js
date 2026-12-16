export function initScrollZoom({
  sectionSelector,
  imageSelector,
  minScale = 0.75,
  maxScale = 1,
}) {
  const section = document.querySelector(sectionSelector);
  const image = section?.querySelector(imageSelector);

  if (!section || !image) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  function updateScale() {
    const rect = section.getBoundingClientRect();
    const viewportHeight = window.innerHeight;

    const start = viewportHeight;
    const end = viewportHeight * 0.25;

    const progress = Math.min(
      Math.max((start - rect.top) / (start - end), 0),
      1,
    );

    const scale = minScale + (maxScale - minScale) * progress;

    image.style.transform = `scale(${scale})`;
  }

  window.addEventListener("scroll", updateScale, {
    passive: true,
  });

  window.addEventListener("resize", updateScale);
  window.addEventListener("load", updateScale);

  updateScale();
}

export function initVisibilityZooms(configs, { bottomOffset = 100 } = {}) {
  const elements = configs
    .map((config) => ({
      ...config,
      target: document.querySelector(config.targetSelector),
      trigger: document.querySelector(config.triggerSelector),
    }))
    .filter(({ target, trigger }) => target && trigger);

  if (!elements.length) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    elements.forEach(({ target }) => {
      target.style.transform = "scale(1)";
    });

    return;
  }

  let frameId = null;

  function getProgress(element) {
    const rect = element.getBoundingClientRect();

    const viewportHeight = Math.max(1, window.innerHeight - bottomOffset);

    const distance = Math.min(rect.height, viewportHeight);

    if (distance <= 0) return 0;

    const progress = (viewportHeight - rect.top) / distance;

    return Math.min(Math.max(progress, 0), 1);
  }
  function update() {
    frameId = null;

    const scales = elements.map(({ trigger, from, to }) => {
      const progress = getProgress(trigger);
      return from + (to - from) * progress;
    });

    elements.forEach(({ target }, index) => {
      target.style.transform = `scale(${scales[index]})`;
    });
  }

  function scheduleUpdate() {
    if (frameId !== null) return;

    frameId = requestAnimationFrame(update);
  }

  window.addEventListener("scroll", scheduleUpdate, {
    passive: true,
  });

  window.addEventListener("resize", scheduleUpdate);
  window.addEventListener("load", scheduleUpdate);

  scheduleUpdate();
}
