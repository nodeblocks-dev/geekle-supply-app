import {ResetPasswordSubmitPage} from '../../components/ResetPasswordSubmit';
import {AppMiddleware, AppState} from '../../types/common';
import {Routes} from '../../types/common';
import {useResetPasswordSubmitPage} from './hook';

export const ResetPasswordSubmitPageContainer = (state: AppState, middleware: AppMiddleware, routes: Routes) => {
  const resetPasswordSubmitPage = useResetPasswordSubmitPage(state, middleware, routes);

  if (resetPasswordSubmitPage.type === 'render') {
    return <ResetPasswordSubmitPage onSubmitResetPassword={resetPasswordSubmitPage.data.onSubmitResetPassword} />;
  }

  middleware.redirect(resetPasswordSubmitPage.url);
};
