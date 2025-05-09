import {successMessages} from '../../constants';
import {routes} from '../../routes';
import {AppMiddleware, Toast} from '../../types/common';
import {getErrorMessage} from '../../utils/common';
import {PageResult} from '../types';
import {ResetPasswordRequestPageResultData} from './types';

export const useResetPasswordRequestPage = (
  middleware: AppMiddleware,
  toast: Toast,
): PageResult<ResetPasswordRequestPageResultData> => {
  const onResetPassword = async (email: string) => {
    const res = await middleware.onRequestPasswordChange(email);
    if (res.ok) {
      toast.success(successMessages.PASSWORD_RESET_REQUESTED);
      middleware.redirect(routes.login);
    } else {
      // @ts-expect-error todo: change type
      const errorCode = res.error.response.data.code;
      toast.error(getErrorMessage([{code: errorCode}]));
    }
  };

  return {
    type: 'render',
    data: {
      onResetPassword,
    },
  };
};
