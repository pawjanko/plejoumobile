import {
  EMPTY_FIELD,
  FIELD_TOO_LONG,
  FIELD_TOO_SHORT,
  TERMS_NEED_TO_BE_CHECKED,
  WRONG_EMAIL_ADDRESS,
} from "./ValidationMessages";

const isEmailValid = (email: string): boolean => {
  let emailRegex = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
  return emailRegex.test(email);
};

export function validateEmail(email: string): void {
  if (!isEmailValid(email)) {
    throw { errorMessage: WRONG_EMAIL_ADDRESS };
  }
}

export const isValueEmpty = (value: string): boolean => {
  return value === null || value === "";
};

// TODO what with #!@#$%^ + whitespaces combinations ;)
export function validateName(name: string): void {
  if (isValueEmpty(name)) {
    throw { errorMessage: EMPTY_FIELD };
  } else if (name.length > 20) {
    throw { errorMessage: FIELD_TOO_LONG };
  } else if (name.length < 4) {
    throw { errorMessage: FIELD_TOO_SHORT };
  }
}

export function validatePassword(password: string): void {
  if (isValueEmpty(password)) {
    throw { errorMessage: EMPTY_FIELD };
  } else if (password.length < 8) {
    throw { errorMessage: FIELD_TOO_SHORT };
  } else if (password.length > 20) {
    throw { errorMessage: FIELD_TOO_LONG };
  }
}

export function validateTermsAccepted(termsAccepted: boolean) {
  if (!termsAccepted) {
    throw { errorMessage: TERMS_NEED_TO_BE_CHECKED };
  }
}
