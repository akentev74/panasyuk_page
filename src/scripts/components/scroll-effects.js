export function clamp(value) {
  return Math.min(Math.max(value, 0), 1);
}

export function lerp(from, to, progress) {
  return from + (to - from) * progress;
}

function getLayoutTop(element, scrollY) {
  let top = 0;
  let current = element;

  while (current) {
    top += current.offsetTop;

    const parent = current.offsetParent;

    if (parent) {
      top += parent.clientTop;
    }

    current = parent;
  }

  return top - scrollY;
}

export function initScrollEffects(configs) {
  const mobile = window.matchMedia("(max-width: 620px)");

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  const items = configs
    .map((config) => {
      const target = document.querySelector(config.targetSelector);

      const trigger = config.triggerSelector
        ? document.querySelector(config.triggerSelector)
        : target;

      return {
        ...config,
        target,
        trigger,
        appliedProperties: [],
      };
    })
    .filter(({ target, trigger }) => target && trigger);

  if (!items.length) return;

  let frameId = null;

  function applyStyles(item, styles) {
    const properties = Object.keys(styles);

    item.appliedProperties.forEach((property) => {
      if (!properties.includes(property)) {
        item.target.style.removeProperty(property);
      }
    });

    Object.entries(styles).forEach(([property, value]) => {
      item.target.style.setProperty(property, String(value));
    });

    item.appliedProperties = properties;
  }

  function update() {
    frameId = null;

    const viewportHeight = Math.max(1, window.innerHeight);
    const viewportWidth = window.innerWidth;
    const scrollY = window.scrollY;

    const measurements = items.map((item) => {
      if (
        reducedMotion.matches ||
        (item.desktopOnly && mobile.matches)
      ) {
        return {
          item,
          styles: {},
        };
      }

      const context = {
        viewportHeight,
        viewportWidth,
        mobile: mobile.matches,
        targetTop: getLayoutTop(item.target, scrollY),
        triggerTop: getLayoutTop(item.trigger, scrollY),
        targetHeight: item.target.offsetHeight,
      };

      const top = item.measureTop
        ? item.measureTop(context)
        : context.triggerTop;

      const start = viewportHeight * (item.start ?? 1);
      const end = viewportHeight * (item.end ?? 0);

      const progress = clamp(
        (start - top) / Math.max(1, start - end)
      );

      return {
        item,
        styles: item.styles(progress, context),
      };
    });

    measurements.forEach(({ item, styles }) => {
      applyStyles(item, styles);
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

  mobile.addEventListener("change", scheduleUpdate);
  reducedMotion.addEventListener("change", scheduleUpdate);

  scheduleUpdate();
}