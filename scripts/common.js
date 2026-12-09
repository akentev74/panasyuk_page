import { initMenu } from "./components/menu.js";

initMenu();

import("./components/language.js")
  .then(({ initLanguage }) => {
    initLanguage();
  })
  .catch((error) => {
    console.error("Language initialization failed:", error);
  });