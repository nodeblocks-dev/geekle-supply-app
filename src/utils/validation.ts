import {errorMessages} from '../constants';
import {limits} from '../constants/validation';

export type ValidationResult = {
  isValid: boolean;
  errorMessage?: string;
};

export const validateName = (value: string): ValidationResult => {
  // Empty check
  if (!value || !value.trim()) {
    return {isValid: false, errorMessage: '名前を入力してください'};
  }

  const maxLength = limits.common.singleLineInput.maxLength;
  // Maximum length check
  if (value.length > maxLength) {
    return {
      isValid: false,
      errorMessage: `名前は${maxLength}文字以内で入力してください`,
    };
  }

  // Check for valid name characters (includes English, Japanese, and spaces)
  // This regex allows Japanese characters, English letters, and spaces
  // Maximum length of 35 characters
  const nameRegex = /^[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}a-zA-Z\s]{1,101}$/u;

  if (!nameRegex.test(value)) {
    return {
      isValid: false,
      errorMessage: '名前に無効な文字が含まれています',
    };
  }

  return {isValid: true};
};

export const validateContractMonths = (value: string): ValidationResult => {
  if (!value || isNaN(Number(value))) {
    return {isValid: false, errorMessage: '数値を入力してください'};
  }

  if (Number(value) < 1) {
    return {isValid: false, errorMessage: '契約月数は1ヶ月以上で入力してください'};
  }

  if (Number(value) > limits.contractMonths.max) {
    return {isValid: false, errorMessage: `契約月数は${limits.contractMonths.max}ヶ月以内で入力してください`};
  }

  return {isValid: true};
};

export const validateNumber = (value: string): ValidationResult => {
  if (!value || isNaN(Number(value))) {
    return {isValid: false, errorMessage: '数値を入力してください'};
  }

  return {isValid: true};
};

export const validateEmail = (value: string): ValidationResult => {
  // Empty check
  if (!value.trim()) {
    return {isValid: false, errorMessage: 'メールアドレスを入力してください'};
  }

  const maxLength = limits.email.maxLength;
  // Maximum length check
  if (value.length > maxLength) {
    return {
      isValid: false,
      errorMessage: `メールアドレスは${maxLength}文字以内で入力してください`,
    };
  }

  // Email regex
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  if (!emailRegex.test(value)) {
    return {
      isValid: false,
      errorMessage: '有効なメールアドレスを入力してください',
    };
  }
  return {isValid: true};
};

export const validatePhoneNumber = (value: string): ValidationResult => {
  // Empty check
  if (!value.trim()) {
    return {isValid: false, errorMessage: '電話番号を入力してください'};
  }

  const maxLength = limits.common.singleLineInput.maxLength;
  // Maximum length check
  if (value.length > maxLength) {
    return {
      isValid: false,
      errorMessage: `電話番号は${maxLength}文字以内で入力してください`,
    };
  }

  // Phone number regex - Japanese format
  // Accepts formats like: 0312345678, 03-1234-5678, 090-1234-5678
  const phoneRegex = /^0\d{1,4}-?\d{1,4}-?\d{4}$/;

  if (!phoneRegex.test(value)) {
    return {
      isValid: false,
      errorMessage: '有効な電話番号を入力してください',
    };
  }

  return {isValid: true};
};

export const validateUrl = (value: string): ValidationResult => {
  // Empty check
  if (!value.trim()) {
    return {isValid: false, errorMessage: 'URLを入力してください'};
  }

  // URL regex
  try {
    // Use built-in URL constructor for validation
    new URL(value);
    return {isValid: true};
  } catch {
    return {
      isValid: false,
      errorMessage: '有効なURLを入力してください',
    };
  }
};

export const validatePostalCode = (value: string): ValidationResult => {
  // Empty check
  if (!value.trim()) {
    return {isValid: false, errorMessage: '郵便番号を入力してください'};
  }

  // Japanese postal code regex (format: 123-4567 or 1234567)
  const postalCodeRegex = /^\d{3}-?\d{4}$/;

  if (!postalCodeRegex.test(value)) {
    return {
      isValid: false,
      errorMessage: '有効な郵便番号を入力してください（例：123-4567）',
    };
  }

  return {isValid: true};
};

export const validateAddress = (value: string): ValidationResult => {
  // Empty check
  if (!value.trim()) {
    return {isValid: false, errorMessage: '住所を入力してください'};
  }

  const maxLength = limits.common.singleLineInput.maxLength;
  // Maximum length check
  if (value.length > maxLength) {
    return {
      isValid: false,
      errorMessage: `住所は${maxLength}文字以内で入力してください`,
    };
  }

  // For addresses, we just check if it's not empty and has reasonable length
  if (value.length < 2) {
    return {
      isValid: false,
      errorMessage: '正しい住所を入力してください',
    };
  }

  return {isValid: true};
};

export const validateCompanyName = (value: string): ValidationResult => {
  // Empty check
  if (!value.trim()) {
    return {isValid: false, errorMessage: '会社名を入力してください'};
  }

  const maxLength = limits.common.singleLineInput.maxLength;
  // Maximum length check
  if (value.length > maxLength) {
    return {
      isValid: false,
      errorMessage: `会社名は${maxLength}文字以内で入力してください`,
    };
  }

  // For company names, we primarily check if it's not empty and has reasonable length
  if (value.length < 1) {
    return {
      isValid: false,
      errorMessage: '正しい会社名を入力してください',
    };
  }

  return {isValid: true};
};

export const validateSelectedOption = (value: string): ValidationResult => {
  // Empty check
  if (!value) {
    return {isValid: false, errorMessage: 'オプションを選択してください'};
  }

  return {isValid: true};
};

export const validateArray = (value: string[]): ValidationResult => {
  // Empty check
  if (!value) {
    return {isValid: false, errorMessage: '選択してください'};
  }

  if (value.length === 0) {
    return {isValid: false, errorMessage: '選択してください'};
  }

  return {isValid: true};
};

export const validateRequired = (value: string): ValidationResult => {
  // Empty check
  if (!value || !value.trim()) {
    return {isValid: false, errorMessage: `必須項目です`};
  }

  return {isValid: true};
};

export const validatePassword = (value: string, repeatPassword?: string): ValidationResult => {
  // Empty check
  if (!value || !value.trim()) {
    return {isValid: false, errorMessage: errorMessages.PASSWORD_REQUIRED};
  }

  // Minimum length of 8 characters
  if (value.length < 8) {
    return {isValid: false, errorMessage: 'パスワードは8文字以上で入力してください'};
  }

  // Maximum length of 64 characters
  if (value.length > 64) {
    return {isValid: false, errorMessage: 'パスワードは64文字以内で入力してください'};
  }

  // Check if repeat password matches
  if (repeatPassword && value !== repeatPassword) {
    return {isValid: false, errorMessage: errorMessages.PASSWORD_NOT_MATCH};
  }

  // Check if password contains at least one lowercase letter, and one number
  if (!/[a-z]/.test(value) || !/[A-Z]/.test(value) || !/\d/.test(value) || !/[!@#$%^&*()_+\-=]/.test(value)) {
    return {
      isValid: false,
      errorMessage: 'パスワードは小文字、大文字、数字、記特殊文字(!@#$%^&*()_+\\-=を含めてください',
    };
  }

  return {isValid: true};
};

export const validateLoginPassword = (value: string) => {
  // Empty check
  if (!value || !value.trim()) {
    return {isValid: false, errorMessage: errorMessages.PASSWORD_REQUIRED};
  }

  // Maximum length of 100 characters
  const maxLength = limits.common.singleLineInput.maxLength;
  if (value.length > maxLength) {
    return {isValid: false, errorMessage: `パスワードは${maxLength}文字以内で入力してください`};
  }
  return {isValid: true};
};

export const validateDescription = (value: string): ValidationResult => {
  if (!value || !value.trim()) {
    return {isValid: false, errorMessage: '説明を入力してください'};
  }

  const maxLength = limits.common.multiLineInput.maxLength;
  // Maximum length check
  if (value.length > maxLength) {
    return {
      isValid: false,
      errorMessage: `説明は${maxLength}文字以内で入力してください`,
    };
  }

  return {isValid: true};
};
export const validateSummary = (value: string): ValidationResult => {
  if (!value || !value.trim()) {
    return {isValid: false, errorMessage: '概要を入力してください'};
  }

  return {isValid: true};
};
export const validateDate = (value: string): ValidationResult => {
  if (!value || !value.trim()) {
    return {isValid: false, errorMessage: '日付を入力してください'};
  }

  return {isValid: true};
};

export const validateSingleLineField = (value: string): ValidationResult => {
  if (!value || !value.trim()) {
    return {isValid: false, errorMessage: '必須項目です'};
  }

  const maxLength = limits.common.singleLineInput.maxLength;
  if (value.length > maxLength) {
    return {isValid: false, errorMessage: `文字数は${maxLength}文字以内で入力してください`};
  }

  return {isValid: true};
};

export const validateRequiredSingleLineField = (value: string): ValidationResult => {
  if (!value || !value.trim()) {
    return {isValid: false, errorMessage: '必須項目です'};
  }

  return validateSingleLineField(value);
};

export const validateMultiLineField = (value: string): ValidationResult => {
  const maxLength = limits.common.multiLineInput.maxLength;
  if (value.length > maxLength) {
    return {isValid: false, errorMessage: `文字数は${maxLength}文字以内で入力してください`};
  }

  return {isValid: true};
};

export const validateRequiredMultiLineField = (value: string): ValidationResult => {
  if (!value || !value.trim()) {
    return {isValid: false, errorMessage: '必須項目です'};
  }

  return validateMultiLineField(value);
};
