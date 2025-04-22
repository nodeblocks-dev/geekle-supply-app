import {errorMessages} from '../../constants';
import {routes} from '../../routes';
import {AppMiddleware, AppState, Toast} from '../../types/common';
import {getErrorMessage} from '../../utils/common';
import {validatePassword} from '../../utils/validation';
import {PageResult} from '../types';
import {ResetPasswordSubmitPageResultData} from './types';

export const useResetPasswordSubmitPage = (
  state: AppState,
  middleware: AppMiddleware,
  toast: Toast,
): PageResult<ResetPasswordSubmitPageResultData> => {
  const onSubmitResetPassword = async (password: string, repeatPassword: string) => {
    const validationResult = validatePassword(password, repeatPassword);
    if (!validationResult.isValid) {
      toast.error(validationResult.errorMessage || errorMessages.PASSWORD_NOT_VALID);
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
