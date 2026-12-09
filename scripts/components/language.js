import { translations } from "../i18n/translations.js";

const STORAGE_KEY = "site-language";

function getLanguage() {
  try {
    return localStorage.getItem(STORAGE_KEY) === "en"
      ? "en"
      : "ru";
  } catch {
    return "ru";
  }
}

function setLanguage(language) {
  const dictionary = translations[language];

  if (!dictionary) return;

  document.documentElement.lang = language;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;

    if (dictionary[key] !== undefined) {
      element.textContent = dictionary[key];
    }
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    const key = element.dataset.i18nAria;

    if (dictionary[key] !== undefined) {
      element.setAttribute("aria-label", dictionary[key]);
    }
  });

  const switcher = document.querySelector(".language-switch");

  if (switcher) {
    switcher.querySelectorAll("[data-lang]").forEach((button) => {
      const isActive = button.dataset.lang === language;

      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });

    switcher.setAttribute(
      "aria-label",
      language === "ru" ? "Выбор языка" : "Language selection"
    );
  }

  try {
    localStorage.setItem(STORAGE_KEY, language);
  } catch {
    // Сайт продолжит работать, даже если хранилище недоступно.
  }

  window.dispatchEvent(new Event("site:languagechange"));
}

export function initLanguage() {
  if (document.querySelector(".language-switch")) return;

  const switcher = document.createElement("div");

  switcher.className = "language-switch";
  switcher.setAttribute("role", "group");

  switcher.innerHTML = `
    <button type="button" data-lang="ru" aria-label="Русский">
      RU
    </button>

    <span class="language-switch__divider" aria-hidden="true">/</span>

    <button type="button" data-lang="en" aria-label="English">
      EN
    </button>
  `;

  document.body.append(switcher);

  switcher.querySelectorAll("[data-lang]").forEach((button) => {
    button.addEventListener("click", () => {
      setLanguage(button.dataset.lang);
    });
  });

  setLanguage(getLanguage());
}