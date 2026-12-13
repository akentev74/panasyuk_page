export function initScrollLine() {
  const story = document.querySelector(".scroll-story");
  const svg = document.querySelector(".scroll-ink");
  const path = document.querySelector(".scroll-ink__path");

  const signature = document.querySelector(
    ".seeing__title a"
  );

  if (!story || !svg || !path || !signature) return;

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  const clamp = (value, min = 0, max = 1) =>
    Math.min(Math.max(value, min), max);

  let totalLength = 0;
  let checkpoints = [];

  let scheduled = false;
  let needsLayout = true;

  // Построение рукописной траектории
  function buildPath() {
    const width = story.clientWidth;
    const height = story.clientHeight;

    if (width < 4 || height < 4) return;

    const mobile = width <= 768;

    svg.setAttribute(
      "viewBox",
      `0 0 ${width} ${height}`
    );

    const storyRect = story.getBoundingClientRect();

    // Получаем реальные границы текста подписи
    const range = document.createRange();

    range.selectNodeContents(signature);

    const signatureRect = range.getBoundingClientRect();

    // Координаты будущего подчёркивания
    const signatureLeft = clamp(
      signatureRect.left - storyRect.left - 4,
      2,
      width - 2
    );

    const signatureRight = clamp(
      signatureRect.right - storyRect.left + 4,
      2,
      width - 2
    );

    const signatureY = clamp(
      signatureRect.bottom - storyRect.top + 6,
      1,
      height - 2
    );

    // Основные точки рукописной линии
    const coordinates = [
      [0.17, 0],
      [0.76, 0.14],
      [0.24, 0.30],
      [0.83, 0.47],
      [0.35, 0.61],
      [0.72, 0.76],
      [0.19, 0.90]
    ];

    const points = coordinates.map(([x, y]) => ({
      x: x * width,
      y: y * signatureY
    }));

    let d = `M ${points[0].x} ${points[0].y}`;

    checkpoints = [
      {
        y: points[0].y,
        length: 0
      }
    ];

    // Сохраняем длину каждого участка
    function addCheckpoint(y) {
      path.setAttribute("d", d);

      checkpoints.push({
        y,
        length: path.getTotalLength()
      });
    }

    for (let i = 1; i < points.length; i++) {
      const previous = points[i - 1];
      const current = points[i];

      const dy = current.y - previous.y;

      const direction =
        current.x > previous.x ? 1 : -1;

      const hasLoop = i % 3 !== 0;

      if (hasLoop) {
        // Размер петли
        const radius = Math.min(
          width * (mobile ? 0.11 : 0.15),
          dy * 0.2,
          140
        );

        const cx = clamp(
          (previous.x + current.x) / 2,
          radius * 1.5,
          width - radius * 1.5
        );

        const cy = previous.y + dy * 0.48;

        // Подход к петле
        d += `
          C ${previous.x} ${previous.y + dy * 0.22},
            ${cx - direction * radius * 0.7}
            ${cy - radius * 0.4},
            ${cx} ${cy}
        `;

        // Первая половина петли
        d += `
          C ${cx + direction * radius * 0.8}
            ${cy + radius * 0.65},
            ${cx + direction * radius * 1.3}
            ${cy - radius * 0.55},
            ${cx + direction * radius * 0.3}
            ${cy - radius * 0.9}
        `;

        // Замыкание петли
        d += `
          C ${cx - direction * radius * 0.8}
            ${cy - radius * 1.25},
            ${cx - direction * radius * 0.65}
            ${cy - radius * 0.35},
            ${cx} ${cy}
        `;

        // Продолжение линии
        d += `
          C ${cx + direction * radius * 0.8}
            ${cy + radius * 0.6},
            ${current.x}
            ${current.y - dy * 0.18},
            ${current.x} ${current.y}
        `;
      } else {
        // Свободный асимметричный изгиб
        d += `
          C ${previous.x}
            ${previous.y + dy * 0.65},
            ${current.x}
            ${previous.y + dy * 0.15},
            ${current.x} ${current.y}
        `;
      }

      addCheckpoint(current.y);
    }

    // Финальный росчерк к подписи
    const last = points[points.length - 1];

    const finalDistance = signatureY - last.y;

    d += `
      C ${last.x}
        ${last.y + finalDistance * 0.5},
        ${Math.max(2, signatureLeft - 30)}
        ${signatureY},
        ${signatureLeft}
        ${signatureY}
    `;

    // Рукописное подчёркивание
    d += `
      Q ${(signatureLeft + signatureRight) / 2}
        ${signatureY + 3},
        ${signatureRight}
        ${signatureY}
    `;

    addCheckpoint(signatureY);

    totalLength = path.getTotalLength();

    path.style.strokeDasharray =
      `${totalLength} ${totalLength}`;

    path.style.strokeDashoffset =
      String(totalLength);

    svg.classList.add("is-ready");
  }

  // Определяем длину линии по положению скролла
  function getLengthAtY(targetY) {
    if (targetY <= 0) return 0;

    for (let i = 1; i < checkpoints.length; i++) {
      const previous = checkpoints[i - 1];
      const current = checkpoints[i];

      if (targetY <= current.y) {
        const progress = clamp(
          (targetY - previous.y) /
          Math.max(current.y - previous.y, 1)
        );

        return (
          previous.length +
          (current.length - previous.length) *
          progress
        );
      }
    }

    return totalLength;
  }

  // Прорисовка при прокрутке
  function updateLine() {
    if (!totalLength) return;

    if (reducedMotion.matches) {
      path.style.strokeDashoffset = "0";
      return;
    }

    const rect = story.getBoundingClientRect();

    const viewportHeight = window.innerHeight;

    const remainingScroll =
      document.documentElement.scrollHeight -
      window.scrollY -
      viewportHeight;

    const bottomProgress =
      1 - clamp(remainingScroll / viewportHeight);

    const drawingPoint =
      viewportHeight * (0.65 + 0.35 * bottomProgress);

    const targetY = drawingPoint - rect.top;

    const visibleLength = getLengthAtY(targetY);

    path.style.strokeDashoffset = String(
      totalLength - visibleLength
    );
  }

  // Оптимизация обновлений
  function requestUpdate() {
    if (scheduled) return;

    scheduled = true;

    requestAnimationFrame(() => {
      scheduled = false;

      if (needsLayout) {
        buildPath();
        needsLayout = false;
      }

      updateLine();
    });
  }

  function requestLayout() {
    needsLayout = true;
    requestUpdate();
  }

  window.addEventListener("scroll", requestUpdate, {
    passive: true
  });

  window.addEventListener("resize", requestLayout);

  window.addEventListener("load", requestLayout);

  window.addEventListener(
    "site:languagechange",
    requestLayout
  );

  reducedMotion.addEventListener(
    "change",
    requestUpdate
  );

  const resizeObserver = new ResizeObserver(
    requestLayout
  );

  resizeObserver.observe(story);
  resizeObserver.observe(signature);

  document.fonts.ready.then(requestLayout);

  requestLayout();
}