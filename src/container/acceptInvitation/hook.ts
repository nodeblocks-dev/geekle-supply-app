import {useState} from 'react';

import {errorMessages, successMessages, validationErrors} from '../../constants';
import {routes} from '../../routes';
import {AppMiddleware, AppState, Toast, UpdateState} from '../../types/common';
import {validateName, validatePassword} from '../../utils/validation';
import {PageResult} from '../types';
import {AcceptInvitationPageResultData} from './types';

export const useAcceptInvitationPage = (
  state: AppState,
  middleware: AppMiddleware,
  updateState: UpdateState,
  toast: Toast,
): PageResult<AcceptInvitationPageResultData> => {
  const path = window.location.pathname?.split('/');
  const token = path[path.length - 1];
  const invitationId = path[path.length - 2];

  const searchParams = new URLSearchParams(window.location.search);
  const email = searchParams.get('email')?.replace(' ', '+') || '';

  const [showPassword, setShowPassword] = useState(false);
  const [showRepeatPassword, setShowRepeatPassword] = useState(false);

  const [data, setData] = useState<{
    name: string;
    password: string;
    repeatPassword: string;
  }>({
    name: '',
    password: '',
    repeatPassword: '',
  });

  const [errors, setErrors] = useState<{
    name: string;
    password: string;
    repeatPassword: string;
  }>({
    name: '',
    password: '',
    repeatPassword: '',
  });

  function validateInput(value: string, name?: string) {
    let errorMessage = '';

    if (name === 'name') {
      const validationResult = validateName(value);
      if (!validationResult.isValid) {
        errorMessage = validationResult.errorMessage || '';
      }
    }

    if (name === 'password') {
      const validationResult = validatePassword(value);
      if (!validationResult.isValid) {
        errorMessage = validationResult.errorMessage || '';
      }
    }

    if (name === 'repeatPassword') {
      const validationResult = validatePassword(data.password, value);
      if (!validationResult.isValid) {
        errorMessage = validationResult.errorMessage || '';
      }
    }

    return errorMessage;
  }

  function onInputChange(value: string, name?: string) {
    if (name) setData({...data, [name]: value});

    const errorMessage = validateInput(value, name);
    if (name) setErrors({...errors, [name]: errorMessage});
  }

  function onShowPasswordClick() {
    setShowPassword(!showPassword);
  }

  function onShowRepeatPasswordClick() {
    setShowRepeatPassword(!showRepeatPassword);
  }

  const isSubmitDisabled =
    Object.values(data).some(value => value === '') || Object.values(errors).some(value => value !== '');

  const onAcceptInvitation = async (name: string, password: string, repeatPassword: string) => {
    if (!name || !password || !repeatPassword) {
      updateState('hasError', true);
      updateState('errors', [
        ...state.errors,
        {
          code: 'ALL_FIELDS_REQUIRED',
          message: validationErrors.ALL_FIELDS_REQUIRED,
        },
      ]);
      return;
    }
    const validationResult = validatePassword(password, repeatPassword);
    if (!validationResult.isValid) {
      updateState('hasError', true);
      updateState('errors', [
        ...state.errors,
        {
          code: 'PASSWORD_INVALID',
          message: validationResult.errorMessage || validationErrors.PASSWORD_INVALID,
        },
      ]);
      return;
    }
    const res = await middleware.onAcceptInvitation({
      invitationId: invitationId,
      name: name,
      password: password,
      token: token,
      typeId: '010',
    });
    if (res.ok) {
      const loginRes = await middleware.onActionLogin({
        email: email,
        password: password,
      });
      toast.success(successMessages.ACCOUNT_CREATED);
      if (loginRes.ok) {
        middleware.onSuccessLogin(routes.home);
      } else {
        middleware.redirect(routes.login);
      }
    } else {
      toast.error(errorMessages.ERROR_ACCEPTING_INVITATION);
    }
  };

  return {
    type: 'render',
    data: {
      onAcceptInvitation,
      email,
      showPassword,
      showRepeatPassword,
      onShowPasswordClick,
      onShowRepeatPasswordClick,
      isSubmitDisabled,
      onInputChange,
      data,
      errors,
    },
  };
};
