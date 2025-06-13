import {useState} from 'react';

import {errorMessages} from '../../constants';
import {routes} from '../../routes';
import {AppMiddleware, AppState, Toast} from '../../types/common';
import {validateEmailOnBlur, validateEmailOnChange, validateLoginPassword} from '../../utils/validation';
import {PageResult} from '../types';
import {LoginPageResultData} from './types';

export const useLoginPage = (
  state: AppState,
  middleware: AppMiddleware,
  toast: Toast,
): PageResult<LoginPageResultData> => {
  const [data, setData] = useState<{
    email: string;
    password: string;
  }>({
    email: '',
    password: '',
  });

  const [errors, setErrors] = useState<{
    email: string;
    password: string;
  }>({
    email: '',
    password: '',
  });

  const isSubmitDisabled =
    Object.values(data).some(value => value === '') || Object.values(errors).some(value => value !== '');

  const onLogin = async (email: string, password: string) => {
    const res = await middleware.onActionLogin({email, password});

    if (res.ok) {
      if (state.intendedUrl) {
        middleware.onSuccessLogin(state.intendedUrl);
      } else {
        middleware.onSuccessLogin(routes.products);
      }
    } else {
      toast.error(errorMessages.FAILED_LOGIN);
    }
  };

  const validateInput = (value: string, name: string) => {
    let errorMessage = '';

    if (name === 'email') {
      const validationResult = validateEmailOnChange(value);
      if (!validationResult.isValid) {
        errorMessage = validationResult.errorMessage || '';
      }
    }

    if (name === 'password') {
      const validationResult = validateLoginPassword(value);
      if (!validationResult.isValid) {
        errorMessage = validationResult.errorMessage || '';
      }
    }

    return errorMessage;
  };
  const validateInputOnBlur = (value: string, name: string) => {
    let errorMessage = '';

    if (name === 'email') {
      const validationResult = validateEmailOnBlur(value);
      if (!validationResult.isValid) {
        errorMessage = validationResult.errorMessage || '';
      }
    }

    return errorMessage;
  };

  const onInputChange = (value: string, name?: string) => {
    if (name) {
      setData({...data, [name]: value});
      const errorMessage = validateInput(value, name);
      setErrors({...errors, [name]: errorMessage});
    }
  };

  const onInputBlur = (value: string, name: string) => {
    const errorMessage = validateInputOnBlur(value, name);
    setErrors({...errors, [name]: errorMessage});
  };

  return {
    type: 'render',
    data: {
      isLoading: state.isLoading,
      onLogin,
      data,
      errors,
      isSubmitDisabled,
      onInputChange,
      onInputBlur,
    },
  };
};
