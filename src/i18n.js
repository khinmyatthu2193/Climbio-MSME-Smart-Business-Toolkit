// src/i18n.js
import * as Localization from "expo-localization";
import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import en from "./locales/en.json";
import my from "./locales/my.json";

const resources = {
  en: { translation: en },
  my: { translation: my },
};

const detectInitial = () => {
  try {
    const locales = Localization.getLocales(); // [{ languageCode, regionCode, languageTag }]
    const tag = (locales?.[0]?.languageTag || "en").toLowerCase();
    if (tag.startsWith("my")) return "my";
  } catch {}
  return "en";
};

if (!i18n.isInitialized) {
  i18n
    .use(initReactI18next)
    .init({
      resources,
      lng: detectInitial(),
      fallbackLng: "en",
      interpolation: { escapeValue: false },
      react: { useSuspense: false },
      returnNull: false,
    });
}

export default i18n;
