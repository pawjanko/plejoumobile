import { TERMS_NEED_TO_BE_CHECKED } from "./ValidationMessages";

export const isValueEmpty = (value: string): boolean => {
  return value === null || value === "";
};

export function validateTermsAccepted(termsAccepted: boolean) {
  if (!termsAccepted) {
    throw { errorMessage: TERMS_NEED_TO_BE_CHECKED };
  }
}
