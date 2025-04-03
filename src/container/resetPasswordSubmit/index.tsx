import {ResetPasswordSubmitPage} from '../../components/ResetPasswordSubmit';
import {AppMiddleware, AppState, Toast} from '../../types/common';
import {useResetPasswordSubmitPage} from './hook';

export const ResetPasswordSubmitPageContainer = (state: AppState, middleware: AppMiddleware, toast: Toast) => {
  const resetPasswordSubmitPage = useResetPasswordSubmitPage(state, middleware, toast);

  if (resetPasswordSubmitPage.type === 'render') {
    return <ResetPasswordSubmitPage onSubmitResetPassword={resetPasswordSubmitPage.data.onSubmitResetPassword} />;
  }

  middleware.redirect(resetPasswordSubmitPage.url);
};
