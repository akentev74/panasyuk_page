import {
  initScrollEffects,
  clamp,
  lerp,
} from "../components/scroll-effects.js";

function initPlanetPage() {
  initScrollEffects([
    // Dagestan: изменение высоты
    {
      targetSelector: ".dagestan__first-wrapper__img-little",
      triggerSelector: ".dagestan__first-wrapper",
      desktopOnly: true,
      start: 0.8,
      end: 0.4,

      styles: (progress) => ({
        height: `${lerp(30, 50, progress)}vw`,
      }),
    },

    // Dagestan: увеличение, прозрачность и яркость
    {
      targetSelector: ".dagestan__women-wrapper__img-main",
      start: 1,
      end: 0.3,

      styles: (progress) => ({
        transform: `scale(${lerp(0.75, 1, progress)})`,
        opacity: lerp(0.9, 1, progress),
        filter: `brightness(${lerp(0.7, 1, progress)})`,
      }),
    },

    // Dagestan: фотография лошади
    {
      targetSelector: ".dagestan__hourse-block__img",
      triggerSelector: ".dagestan__hourse-block",
      desktopOnly: true,
      start: 1,
      end: 0,

      styles: (progress) => ({
        transform: `
          translateX(${lerp(0, -50, progress)}px)
          scale(${lerp(1, 2, progress)})
        `,
      }),
    },

    // La Coruna: увеличение первой фотографии
    {
      targetSelector: ".laCoruna__first-wrapper__img",
      start: 1,
      end: 0.3,

      styles: (progress) => ({
        width: `${lerp(40, 50, progress)}vw`,
      }),
    },

    // La Coruna: уменьшение правой фотографии
    {
      targetSelector: ".laCoruna__img-right",
      start: 1,
      end: 0.3,

      styles: (progress) => ({
        width: `${lerp(35, 25, progress)}vw`,
      }),
    },

    // La Coruna: прозрачность нижней фотографии
    {
      targetSelector: ".laCoruna__img-down",
      start: 1,
      end: 0.1,

      styles: (progress, context) => {
        const { targetTop, targetHeight, viewportHeight } = context;

        const bottom = targetTop + targetHeight;

        const enterOpacity = clamp(0.5 + 0.7 * progress);

        const fadeDistance = Math.max(
          1,
          Math.min(targetHeight, viewportHeight) * 0.7,
        );

        const exitOpacity = clamp(bottom / fadeDistance);

        return {
          opacity: Math.min(enterOpacity, exitOpacity),
        };
      },
    },

    ,
    // Madrid и Porto: одинаковые анимации прозрачности
    ...[".madrid__main-img", ".porto__main-img"].map((targetSelector) => ({
      targetSelector,
      start: 0.95,
      end: 0.3,

      styles: (progress) => ({
        opacity: lerp(0.3, 1, progress),
      }),
    })),

    // Istanbul: перемещение и масштабирование
    {
      targetSelector: ".istanbul__img",
      triggerSelector: ".istanbul__wrapper",
      start: 0.7,
      end: 0,

      measureTop: (context) => {
        if (context.mobile) {
          return context.targetTop;
        }

        return context.triggerTop + context.viewportWidth * 0.28;
      },

      styles: (progress, context) => ({
        ...(context.mobile
          ? {}
          : {
              top: `${lerp(28, 48, progress)}vw`,
            }),

        transform: `scale(${lerp(1, 1.3, progress)})`,
      }),
    },

    // Lisbon: масштабирование
    {
      targetSelector: ".lisbon__main-img-scale",
      start: 1,
      end: 0,

      styles: (progress) => ({
        transform: `scale(${lerp(1, 1.15, progress)})`,
      }),
    },
  ]);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initPlanetPage, { once: true });
} else {
  initPlanetPage();
}
