import {ResetPasswordPage} from '../../components/ResetPassword';
import {AppMiddleware, AppState} from '../../types/common';
import {Routes} from '../../types/common';
import {useResetPasswordRequestPage} from './hook';

export const ResetPasswordRequestPageContainer = (state: AppState, middleware: AppMiddleware, routes: Routes) => {
  const resetPasswordRequestPage = useResetPasswordRequestPage(state, middleware, routes);

  if (resetPasswordRequestPage.type === 'render') {
    return <ResetPasswordPage onResetPassword={resetPasswordRequestPage.data.onResetPassword} />;
  }

  middleware.redirect(resetPasswordRequestPage.url);
};
