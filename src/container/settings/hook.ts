import {successMessages} from '../../constants';
import {AppMiddleware, AppState, Toast} from '../../types/common';
import {getErrorMessage} from '../../utils/common';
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
    if (res) {
      toast.success(successMessages.NAME_CHANGED);
    } else {
      toast.error(getErrorMessage(state.errors));
    }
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
    } else {
      // todo: change error handling after backend error type is fixed
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      //@ts-ignore
      toast.error(getErrorMessage([res.error.response.data]));
    }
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
    if (res) {
      toast.success(successMessages.PHONE_CHANGED);
    } else {
      toast.error(getErrorMessage(state.errors));
    }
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
    if (res) {
      toast.success(successMessages.PASSWORD_CHANGED);
    } else {
      toast.error(getErrorMessage(state.errors));
    }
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
