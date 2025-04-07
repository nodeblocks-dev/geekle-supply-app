import React from 'react';

import {ResetPasswordPage} from '../../components/ResetPassword';
import {AppMiddleware, AppState, Toast} from '../../types/common';
import {useResetPasswordRequestPage} from './hook';

export type ResetPasswordRequestPageContainerProps = {
  state: AppState;
  middleware: AppMiddleware;
  toast: Toast;
};

export const ResetPasswordRequestPageContainer: React.FC<ResetPasswordRequestPageContainerProps> = ({
  state,
  middleware,
  toast,
}) => {
  const resetPasswordRequestPage = useResetPasswordRequestPage(state, middleware, toast);

  if (resetPasswordRequestPage.type === 'render') {
    return <ResetPasswordPage onResetPassword={resetPasswordRequestPage.data.onResetPassword} />;
  }

  middleware.redirect(resetPasswordRequestPage.url);
  return null;
};
