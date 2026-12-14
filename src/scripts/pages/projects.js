import { initLightbox } from "../components/lightbox.js";
import { initGallerySlider } from "../components/gallery-slider.js";
import { initExpandableText } from "../components/expandable-text.js";

function initProjectsPage() {
  initLightbox();
  initGallerySlider();
  initExpandableText();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initProjectsPage, {
    once: true,
  });
} else {
  initProjectsPage();
}