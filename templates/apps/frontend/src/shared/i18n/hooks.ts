import { useTranslation } from "react-i18next";

const useCommonTexts = () => {
  const { t: translate } = useTranslation("common");
  return {
    appTitle: translate("appTitle"),
    navHome: translate("navHome"),
    footerCopyright: translate("footerCopyright"),
  };
};

const useWeatherTexts = () => {
  const { t: translate } = useTranslation("weather");
  return {
    title: translate("title"),
    error: translate("error"),
  };
};

export { useCommonTexts, useWeatherTexts };
