import { initLightbox } from "../components/lightbox.js";
import { initGallerySlider } from "../components/gallery-slider.js";
import { initExpandableText } from "../components/expandable-text.js";
import { initScrollZoom } from "../components/scroll-zoom.js";

function initProjectsPage() {
  initLightbox();
  initGallerySlider();
  initExpandableText();

  initScrollZoom({
    sectionSelector: ".voron",
    imageSelector: ".voron__main-img",
    minScale: 0.65,
    maxScale: 0.90,
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initProjectsPage, {
    once: true,
  });
} else {
  initProjectsPage();
}