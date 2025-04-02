import {toast} from 'react-toastify';

import {successMessages} from '../../constants';
import {AppMiddleware, AppState} from '../../types/common';
import {Routes} from '../../types/common';
import {getErrorMessage} from '../../utils/common';
import {PageResult} from '../types';
import {ResetPasswordRequestPageResultData} from './types';

export const useResetPasswordRequestPage = (
  state: AppState,
  middleware: AppMiddleware,
  routes: Routes,
): PageResult<ResetPasswordRequestPageResultData> => {
  const onResetPassword = async (email: string) => {
    const res = await middleware.onRequestPasswordChange(email);
    if (res) {
      toast.success(successMessages.PASSWORD_RESET_REQUESTED);
      middleware.redirect(routes.login);
    } else {
      toast.error(getErrorMessage(state.errors));
    }
  };

  return {
    type: 'render',
    data: {
      onResetPassword,
    },
  };
};
