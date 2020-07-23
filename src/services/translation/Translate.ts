import { useTranslation } from "react-i18next";

export const translate = (label: string) => {
  const { t } = useTranslation();
  return t(label);
};
