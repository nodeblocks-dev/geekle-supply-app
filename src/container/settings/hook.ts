import {toast} from 'react-toastify';

import {errorMessages, successMessages} from '../../constants';
import {AppMiddleware, AppState} from '../../types/common';
import {getErrorMessage} from '../../utils/common';
import {PageResult} from '../types';
import {SettingsPageResultData} from './types';

export const useSettingsPage = (state: AppState, middleware: AppMiddleware): PageResult<SettingsPageResultData> => {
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
    const res = await middleware.onChangeEmail(email);
    if (res) {
      toast.success(successMessages.EMAIL_CHANGED);
    } else {
      toast.error(getErrorMessage(state.errors));
    }
  };

  const onPhoneChange = async (phone: string) => {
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
    if (newPassword !== repeatPassword) {
      toast.error(errorMessages.PASSWORD_NOT_MATCH);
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
