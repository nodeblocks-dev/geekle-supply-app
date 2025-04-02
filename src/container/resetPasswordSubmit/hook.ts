import {toast} from 'react-toastify';

import {errorMessages} from '../../constants';
import {AppMiddleware, AppState} from '../../types/common';
import {Routes} from '../../types/common';
import {getErrorMessage} from '../../utils/common';
import {PageResult} from '../types';
import {ResetPasswordSubmitPageResultData} from './types';

export const useResetPasswordSubmitPage = (
  state: AppState,
  middleware: AppMiddleware,
  routes: Routes,
): PageResult<ResetPasswordSubmitPageResultData> => {
  const onSubmitResetPassword = async (password: string, repeatPassword: string) => {
    if (!password || !repeatPassword) {
      toast.error(errorMessages.ALL_FIELDS_REQUIRED);
      return;
    }
    if (password !== repeatPassword) {
      toast.error(errorMessages.PASSWORD_NOT_MATCH);
      return;
    }
    const res = await middleware.onResetPasswordSubmit({
      password,
      token: state.resetPasswordToken,
    });
    if (res) {
      middleware.redirect(routes.resetPasswordSuccess);
    } else {
      toast.error(getErrorMessage(state.errors));
    }
  };

  return {
    type: 'render',
    data: {
      onSubmitResetPassword,
    },
  };
};
