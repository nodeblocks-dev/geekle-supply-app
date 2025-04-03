import {ResetPasswordSuccessPage} from '../../components/ResetPasswordSuccess';
import {AppMiddleware} from '../../types/common';
import {useResetPasswordSuccessPage} from './hook';

export const ResetPasswordSuccessPageContainer = (middleware: AppMiddleware) => {
  const resetPasswordSuccessPage = useResetPasswordSuccessPage(middleware);

  if (resetPasswordSuccessPage.type === 'render') {
    return <ResetPasswordSuccessPage onRedirect={resetPasswordSuccessPage.data.onRedirect} />;
  }

  middleware.redirect(resetPasswordSuccessPage.url);
};
