import {validationErrors} from '../constants';
import {limits} from '../constants/validation';

export type ValidationResult = {
  isValid: boolean;
  errorMessage?: string;
};

export const validateName = (value: string): ValidationResult => {
  // Empty check
  if (!value || !value.trim()) {
    return {isValid: false, errorMessage: validationErrors.NAME_REQUIRED};
  }

  if (value.length > limits.textInput.maxLength) {
    return {
      isValid: false,
      errorMessage: validationErrors.NAME_TOO_LONG(limits.textInput.maxLength),
    };
  }

  return {isValid: true};
};

export const validateContractMonths = (value: string): ValidationResult => {
  if (!value || isNaN(Number(value))) {
    return {isValid: false, errorMessage: validationErrors.NUMBER_REQUIRED};
  }

  if (Number(value) < 1) {
    return {isValid: false, errorMessage: validationErrors.CONTRACT_MONTHS_MIN};
  }

  if (Number(value) > limits.contractMonths.max) {
    return {isValid: false, errorMessage: validationErrors.CONTRACT_MONTHS_MAX(limits.contractMonths.max)};
  }

  return {isValid: true};
};

export const validateNumber = (value: string): ValidationResult => {
  if (!value || isNaN(Number(value))) {
    return {isValid: false, errorMessage: validationErrors.NUMBER_REQUIRED};
  }

  return {isValid: true};
};

export const validateEmail = (value: string): ValidationResult => {
  // Empty check
  if (!value || !value.trim()) {
    return {isValid: false, errorMessage: validationErrors.EMAIL_REQUIRED};
  }

  if (value.length > limits.email.maxLength) {
    return {isValid: false, errorMessage: validationErrors.EMAIL_TOO_LONG(limits.email.maxLength)};
  }

  // Email regex
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  if (!emailRegex.test(value)) {
    return {
      isValid: false,
      errorMessage: validationErrors.EMAIL_INVALID,
    };
  }
  return {isValid: true};
};

export const validateEmailOnChange = (value: string): ValidationResult => {
  const validEmailChars = /^[a-zA-Z0-9._%+-@]*$/;
  if (!validEmailChars.test(value)) {
    return {
      isValid: false,
      errorMessage: validationErrors.EMAIL_INVALID,
    };
  }

  return {isValid: true};
};

export const validateEmailOnBlur = (value: string): ValidationResult => {
  // Empty check
  if (!value || !value.trim()) {
    return {isValid: false, errorMessage: validationErrors.EMAIL_REQUIRED};
  }

  if (value.length > limits.email.maxLength) {
    return {isValid: false, errorMessage: validationErrors.EMAIL_TOO_LONG(limits.email.maxLength)};
  }

  // Email regex
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  if (!emailRegex.test(value)) {
    return {
      isValid: false,
      errorMessage: validationErrors.EMAIL_INVALID,
    };
  }
  return {isValid: true};
};

export const validatePhoneNumber = (value: string): ValidationResult => {
  // Empty check
  if (!value || !value.trim()) {
    return {isValid: false, errorMessage: validationErrors.PHONE_NUMBER_REQUIRED};
  }

  // Phone number regex - Japanese format
  // Accepts formats like: 0312345678, 03-1234-5678, 090-1234-5678
  const phoneRegex = /^\d{2}(?:-\d{4}-\d{4}|\d{7,9}|\d-\d{3,4}-\d{4})$/;

  if (!phoneRegex.test(value)) {
    return {
      isValid: false,
      errorMessage: validationErrors.PHONE_NUMBER_INVALID,
    };
  }

  return {isValid: true};
};

export const validateUrl = (value: string): ValidationResult => {
  // Empty check
  if (!value || !value.trim()) {
    return {isValid: false, errorMessage: validationErrors.URL_REQUIRED};
  }

  if (value.length > limits.url.maxLength) {
    return {
      isValid: false,
      errorMessage: validationErrors.STRING_TOO_LONG(limits.url.maxLength),
    };
  }

  // URL regex
  try {
    // Use built-in URL constructor for validation
    new URL(value);
    return {isValid: true};
  } catch {
    return {
      isValid: false,
      errorMessage: validationErrors.URL_INVALID,
    };
  }
};

export const validatePostalCode = (value: string): ValidationResult => {
  // Empty check
  if (!value || !value.trim()) {
    return {isValid: false, errorMessage: validationErrors.POSTAL_CODE_REQUIRED};
  }

  // Japanese postal code regex (format: 123-4567 or 1234567)
  const postalCodeRegex = /^\d{3}-?\d{4}$/;

  if (!postalCodeRegex.test(value)) {
    return {
      isValid: false,
      errorMessage: validationErrors.POSTAL_CODE_INVALID,
    };
  }

  return {isValid: true};
};

export const validateAddress = (value: string): ValidationResult => {
  // Empty check
  if (!value || !value.trim()) {
    return {isValid: false, errorMessage: validationErrors.ADDRESS_REQUIRED};
  }

  // Max length check
  if (value.length > limits.textInput.maxLength) {
    return {
      isValid: false,
      errorMessage: validationErrors.ADDRESS_TOO_LONG(limits.textInput.maxLength),
    };
  }

  return {isValid: true};
};

export const validateCompanyName = (value: string): ValidationResult => {
  // Empty check
  if (!value || !value.trim()) {
    return {isValid: false, errorMessage: validationErrors.COMPANY_NAME_REQUIRED};
  }

  if (value.length > limits.textInput.maxLength) {
    return {
      isValid: false,
      errorMessage: validationErrors.STRING_TOO_LONG(limits.textInput.maxLength),
    };
  }

  return {isValid: true};
};

export const validateSelectedOption = (value: string): ValidationResult => {
  // Empty check
  if (!value) {
    return {isValid: false, errorMessage: validationErrors.SELECTED_OPTION_REQUIRED};
  }

  return {isValid: true};
};

export const validateArray = (value: string[]): ValidationResult => {
  // Empty check
  if (!value) {
    return {isValid: false, errorMessage: validationErrors.SELECTED_OPTION_REQUIRED};
  }

  if (value.length === 0) {
    return {isValid: false, errorMessage: validationErrors.SELECTED_OPTION_REQUIRED};
  }

  return {isValid: true};
};

export const validateRequired = (value: string): ValidationResult => {
  // Empty check
  if (!value || !value.trim()) {
    return {isValid: false, errorMessage: validationErrors.REQUIRED_FIELD};
  }

  return {isValid: true};
};

export const validatePassword = (value: string, repeatPassword?: string): ValidationResult => {
  // Empty check
  if (!value || !value.trim()) {
    return {isValid: false, errorMessage: validationErrors.PASSWORD_REQUIRED};
  }

  // Minimum length of 8 characters
  if (value.length < 8) {
    return {isValid: false, errorMessage: validationErrors.PASSWORD_TOO_SHORT(8)};
  }

  // Maximum length of 64 characters
  if (value.length > 64) {
    return {isValid: false, errorMessage: validationErrors.PASSWORD_TOO_LONG(64)};
  }

  // Check if repeat password matches
  if (repeatPassword && value !== repeatPassword) {
    return {isValid: false, errorMessage: validationErrors.PASSWORD_NOT_MATCH};
  }
  // Check if password contains at least one lowercase one uppercase letter, special character and one number
  if (!/^(?=.*[0-9])(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*()_+\-=])[a-zA-Z0-9!@#$%^&*()_+\-=]{8,64}$/.test(value)) {
    return {
      isValid: false,
      errorMessage: validationErrors.PASSWORD_INVALID,
    };
  }

  return {isValid: true};
};

export const validateLoginPassword = (value: string): ValidationResult => {
  // Maximum length of 100 characters
  if (value.length > 100) {
    return {isValid: false, errorMessage: validationErrors.PASSWORD_TOO_LONG(100)};
  }

  return {isValid: true};
};

export const validateDescription = (value: string): ValidationResult => {
  if (!value || !value.trim()) {
    return {isValid: false, errorMessage: validationErrors.DESCRIPTION_REQUIRED};
  }

  return {isValid: true};
};
export const validateSummary = (value: string): ValidationResult => {
  if (!value || !value.trim()) {
    return {isValid: false, errorMessage: validationErrors.SUMMARY_REQUIRED};
  }

  return {isValid: true};
};
export const validateDate = (value: string): ValidationResult => {
  if (!value || !value.trim()) {
    return {isValid: false, errorMessage: validationErrors.DATE_REQUIRED};
  }

  return {isValid: true};
};

export const validateSingleLineField = (value: string): ValidationResult => {
  const maxLength = limits.common.singleLineInput.maxLength;
  if (value && value.length > maxLength) {
    return {isValid: false, errorMessage: validationErrors.TEXT_TOO_LONG(maxLength)};
  }

  return {isValid: true};
};

export const validateRequiredSingleLineField = (value: string): ValidationResult => {
  if (!value || !value.trim()) {
    return {isValid: false, errorMessage: validationErrors.REQUIRED_FIELD};
  }

  return validateSingleLineField(value);
};

export const validateMultiLineField = (value: string): ValidationResult => {
  const maxLength = limits.common.multiLineInput.maxLength;
  if (value && value.length > maxLength) {
    return {isValid: false, errorMessage: validationErrors.TEXT_TOO_LONG(maxLength)};
  }

  return {isValid: true};
};

export const validateRequiredMultiLineField = (value: string): ValidationResult => {
  if (!value || !value.trim()) {
    return {isValid: false, errorMessage: validationErrors.REQUIRED_FIELD};
  }

  return validateMultiLineField(value);
};
