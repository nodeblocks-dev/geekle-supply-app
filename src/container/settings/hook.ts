import {errorMessages, successMessages} from '../../constants';
import {AppMiddleware, AppState, Toast} from '../../types/common';
import {validateEmail, validateName, validatePassword, validatePhoneNumber} from '../../utils/validation';
import {PageResult} from '../types';
import {SettingsPageResultData} from './types';

export const useSettingsPage = (
  state: AppState,
  middleware: AppMiddleware,
  toast: Toast,
): PageResult<SettingsPageResultData> => {
  const user = state.loggedInUser;
  if (!user) {
    return {
      type: 'render',
      data: {
        isLoading: true,
      },
    };
  }

  const onNameChange = async (name: string) => {
    const validationResult = validateName(name);
    if (!validationResult.isValid) {
      toast.error(validationResult.errorMessage || '');
      return;
    }
    const res = await middleware.onUpdateUser({
      name: name,
    });
    if (res.ok) {
      toast.success(successMessages.NAME_CHANGED);
      return;
    }
    toast.error(errorMessages.ERROR_NAME_CHANGE);
  };

  const onEmailChange = async (email: string) => {
    const validationResult = validateEmail(email);
    if (!validationResult.isValid) {
      toast.error(validationResult.errorMessage || '');
      return;
    }
    const res = await middleware.onChangeEmail(email);
    if (res.ok) {
      toast.success(successMessages.EMAIL_CHANGED);
      return;
    }
    toast.error(errorMessages.ERROR_EMAIL_CHANGE);
  };

  const onPhoneChange = async (phone: string) => {
    const validationResult = validatePhoneNumber(phone);
    if (!validationResult.isValid) {
      toast.error(validationResult.errorMessage || '');
      return;
    }
    const res = await middleware.onUpdateUser({
      phoneNumber: phone,
    });
    if (res.ok) {
      toast.success(successMessages.PHONE_CHANGED);
      return;
    }
    toast.error(errorMessages.ERROR_PHONE_CHANGE);
  };

  const onPasswordChange = async (password: string, newPassword: string, repeatPassword: string) => {
    const validationResult = validatePassword(newPassword, repeatPassword);
    if (!validationResult.isValid) {
      toast.error(validationResult.errorMessage || '');
      return;
    }
    const res = await middleware.onChangePassword({
      id: user.id,
      newPassword: newPassword,
      password: password,
    });
    if (res.ok) {
      toast.success(successMessages.PASSWORD_CHANGED);
      return;
    }
    toast.error(errorMessages.ERROR_PASSWORD_CHANGE);
  };

  return {
    type: 'render',
    data: {
      isLoading: false,
      user,
      onNameChange,
      onEmailChange,
      onPhoneChange,
      onPasswordChange,
    },
  };
};
