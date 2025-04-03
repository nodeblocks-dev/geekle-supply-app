import {ResetPasswordPage} from '../../components/ResetPassword';
import {AppMiddleware, AppState, Toast} from '../../types/common';
import {useResetPasswordRequestPage} from './hook';

export const ResetPasswordRequestPageContainer = (state: AppState, middleware: AppMiddleware, toast: Toast) => {
  const resetPasswordRequestPage = useResetPasswordRequestPage(state, middleware, toast);

  if (resetPasswordRequestPage.type === 'render') {
    return <ResetPasswordPage onResetPassword={resetPasswordRequestPage.data.onResetPassword} />;
  }

  middleware.redirect(resetPasswordRequestPage.url);
};
