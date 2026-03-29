import i18next from "i18next";
import { initReactI18next } from "react-i18next";
import enCommon from "@frontend/shared/i18n/messages/en/common.json";
import enWeather from "@frontend/shared/i18n/messages/en/weather.json";

i18next.use(initReactI18next).init({
  lng: "en",
  resources: {
    en: { common: enCommon, weather: enWeather },
  },
  defaultNS: "common",
  interpolation: { escapeValue: false },
});

export { i18next };
