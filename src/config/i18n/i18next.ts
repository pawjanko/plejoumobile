import i18next from "i18next";
import { initReactI18next } from "react-i18next";

import en from "../../../assets/translations/en.json";
import pl from "../../../assets/translations/pl.json";
import * as Localization from "expo-localization";

const languageDetector: any = {
  type: "languageDetector",
  async: true,
  detect: (callback: any) => {
    return Localization.getLocalizationAsync().then(({ locale }) => {
      callback(locale);
    });
  },
  init: () => {},
  cacheUserLanguage: () => {},
};

i18next
  .use(initReactI18next)
  .use(languageDetector)
  .init({
    fallbackLng: "pl",
    resources: {
      en: {
        translation: en,
      },
      pl: {
        translation: pl,
      },
    },
    interpolation: {
      escapeValue: false,
    },
    react: {
      wait: true,
      useSuspense: false,
    },
  });

export default i18next;
