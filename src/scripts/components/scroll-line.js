export function initScrollLine() {
  const story = document.querySelector(".scroll-story");
  const svg = story?.querySelector("svg.scroll-ink");
  const path = svg?.querySelector(".scroll-ink__path");
  const label = story?.querySelector(".seeing__title a");
  if (!story || !svg || !path || !label) return;
  if (svg.dataset.inkInitialized === "true") return;
  svg.dataset.inkInitialized = "true";

  const mark = svg.querySelector("[data-ink-signature]");
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const clamp = (n, min = 0, max = 1) => Math.min(max, Math.max(min, n));

  // Ограничения ширины автографа в CSS-пикселях.
  const desktopWidth = 158;
  const mobileWidth = 126;

  // pathLength="1" нормализует штрих. Длину измеряем только для того,
  // чтобы длинная петля получила больше прокрутки, чем короткие буквы.
  let inkLength = 0;
  const strokes = Array.from(mark?.querySelectorAll("path") ?? [], (el) => {
    const start = inkLength;
    const length = el.getTotalLength();
    inkLength += length;
    return { el, start, length };
  });

  let checkpoints = [];
  let approachLength = 0;
  let underlineLength = 0;
  let startAt = 0;
  let endAt = 0;
  let scheduled = false;
  let needsLayout = true;
  let lastProgress = -1;

  function placeMark(width, height, textWidth, right, y) {
    if (!mark) return;
    const originalWidth = Number(mark.dataset.inkWidth);
    const originalHeight = Number(mark.dataset.inkHeight);
    const mobile = width <= 768;
    const top = y + (mobile ? 10 : 14);
    const markWidth = Math.min(
      mobile ? mobileWidth : desktopWidth,
      textWidth * 0.74,
      right - 4,
      ((height - top - 4) * originalWidth) / originalHeight,
    );
    if (!(markWidth > 0)) {
      mark.setAttribute("visibility", "hidden");
      return;
    }

    const scale = markWidth / originalWidth;
    mark.setAttribute(
      "transform",
      `translate(${right - markWidth} ${top}) scale(${scale})`,
    );
    mark.setAttribute("visibility", "visible");
  }

  function drawMark(progress) {
    if (progress === lastProgress) return;
    lastProgress = progress;
    const drawn = progress * inkLength;

    for (const { el, start, length } of strokes) {
      const part = length > 0 ? clamp((drawn - start) / length) : 0;
      // При нуле прячем и круглую точку на конце линии.
      el.style.visibility = part > 0 ? "inherit" : "hidden";
      el.style.strokeDashoffset = progress === 1 ? "0" : String(1 - part);
    }
  }

  function buildPath() {
    const width = story.clientWidth;
    const height = story.clientHeight;
    if (width < 4 || height < 4) return;

    const mobile = width <= 768;
    const storyRect = story.getBoundingClientRect();
    const range = document.createRange();
    range.selectNodeContents(label);
    const text = range.getBoundingClientRect();
    if (!text.width || !text.height) return;

    const left = clamp(text.left - storyRect.left - 4, 2, width - 2);
    const right = clamp(text.right - storyRect.left + 4, 2, width - 2);
    const y = clamp(text.bottom - storyRect.top + 6, 1, height - 3);
    const vh = Math.max(1, window.innerHeight);

    // Начинаем подчёркивание, когда под текстом уже виден первый штрих.
    // Конец должен быть достижим даже на высоком экране у самого низа.
    const bottomSpace =
      document.documentElement.scrollHeight -
      (window.scrollY + storyRect.top + y);
    const endRoom = clamp(bottomSpace - 10, 0, vh * 0.54);
    const startRoom = Math.max(
      Math.min(78, endRoom * 0.38),
      endRoom - clamp(vh * 0.28, 135, 235),
    );

    // Все контрольные точки заданы относительно верха .scroll-story.
    // Во время прокрутки ориентир проходит по 65% высоты окна.
    startAt = y - vh * 0.35 + startRoom;
    endAt = y - vh * 0.35 + endRoom;

    svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
    placeMark(width, height, text.width, right, y);

    // Геометрия прежней линии. Значение at задаёт момент её прорисовки.
    const coordinates = [
      [0.17, 0],
      [0.76, 0.14],
      [0.24, 0.3],
      [0.83, 0.47],
      [0.35, 0.61],
      [0.72, 0.76],
      [0.19, 0.9],
    ];
    const travel = Math.min(y, Math.max(0, startAt / 0.94));
    const points = coordinates.map(([x, fraction]) => ({
      x: x * width,
      y: fraction * y,
      at: fraction * travel,
    }));

    let d = `M ${points[0].x} ${points[0].y}`;
    checkpoints = [{ at: 0, length: 0 }];

    function savePoint(at) {
      path.setAttribute("d", d);
      const length = path.getTotalLength();
      checkpoints.push({ at, length });
      return length;
    }

    for (let i = 1; i < points.length; i++) {
      const prev = points[i - 1];
      const next = points[i];
      const dy = next.y - prev.y;
      const direction = next.x > prev.x ? 1 : -1;
      if (i % 3 !== 0) {
        const r = Math.min(width * (mobile ? 0.11 : 0.15), dy * 0.2, 140);
        const cx = clamp((prev.x + next.x) / 2, r * 1.5, width - r * 1.5);
        const cy = prev.y + dy * 0.48;
        d += `
          C ${prev.x} ${prev.y + dy * 0.22}
            ${cx - direction * r * 0.7} ${cy - r * 0.4} ${cx} ${cy}
          C ${cx + direction * r * 0.8} ${cy + r * 0.65}
            ${cx + direction * r * 1.3} ${cy - r * 0.55}
            ${cx + direction * r * 0.3} ${cy - r * 0.9}
          C ${cx - direction * r * 0.8} ${cy - r * 1.25}
            ${cx - direction * r * 0.65} ${cy - r * 0.35} ${cx} ${cy}
          C ${cx + direction * r * 0.8} ${cy + r * 0.6}
            ${next.x} ${next.y - dy * 0.18} ${next.x} ${next.y}
        `;
      } else {
        d += `
          C ${prev.x} ${prev.y + dy * 0.65}
            ${next.x} ${prev.y + dy * 0.15} ${next.x} ${next.y}
        `;
      }
      savePoint(next.at);
    }

    // До левого края текста идёт обычная линия.
    const last = points[points.length - 1];
    d += ` C ${last.x} ${(last.y + y) / 2}
             ${Math.max(2, left - 30)} ${y} ${left} ${y}`;
    approachLength = savePoint(startAt);

    // Только последняя кривая Q является подчёркиванием.
    d += ` Q ${(left + right) / 2} ${y + 3} ${right} ${y}`;
    path.setAttribute("d", d);
    const total = path.getTotalLength();
    underlineLength = total - approachLength;
    path.style.strokeDasharray = `${total} ${total}`;
    path.style.transition = "none";
    path.style.vectorEffect = "none";
    svg.classList.add("is-ready");
    lastProgress = -1;
  }

  function getApproachLength(at) {
    if (at <= 0) return 0;
    for (let i = 1; i < checkpoints.length; i++) {
      const a = checkpoints[i - 1];
      const b = checkpoints[i];
      if (at <= b.at) {
        const t = clamp((at - a.at) / Math.max(0.001, b.at - a.at));
        return a.length + (b.length - a.length) * t;
      }
    }
    return approachLength;
  }

  function updateLine() {
    if (!checkpoints.length) return;
    const at = window.innerHeight * 0.65 - story.getBoundingClientRect().top;

    // Один и тот же progress управляет подчёркиванием и автографом.
    const progress =
      motion.matches || at >= endAt
        ? 1
        : clamp((at - startAt) / Math.max(0.001, endAt - startAt));
    const approachLeft =
      motion.matches || at >= startAt
        ? 0
        : approachLength - getApproachLength(at);
    const split = 0.45;
    const underlineProgress = clamp(progress / split);
    const signatureProgress = clamp((progress - split) / (1 - split));

    path.style.strokeDashoffset = String(
      approachLeft + underlineLength * (1 - underlineProgress),
    );
    drawMark(signatureProgress);
  }

  function requestUpdate() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => {
      scheduled = false;
      if (needsLayout) {
        needsLayout = false;
        buildPath();
      }
      updateLine();
    });
  }

  function requestLayout() {
    needsLayout = true;
    requestUpdate();
  }

  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", requestLayout);
  window.addEventListener("load", requestLayout);
  window.addEventListener("pageshow", requestLayout);
  window.addEventListener("site:languagechange", requestLayout);
  motion.addEventListener("change", requestUpdate);

  const observer = new ResizeObserver(requestLayout);
  observer.observe(story);
  observer.observe(label);
  observer.observe(document.body);
  document.fonts.ready.then(requestLayout);
  requestLayout();
}
