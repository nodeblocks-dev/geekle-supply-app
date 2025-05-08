import React from 'react';

import {ResetPasswordPage} from '../../components/ResetPassword';
import {AppMiddleware, Toast} from '../../types/common';
import {useResetPasswordRequestPage} from './hook';

export type ResetPasswordRequestPageContainerProps = {
  middleware: AppMiddleware;
  toast: Toast;
};

export const ResetPasswordRequestPageContainer: React.FC<ResetPasswordRequestPageContainerProps> = ({
  middleware,
  toast,
}) => {
  const resetPasswordRequestPage = useResetPasswordRequestPage(middleware, toast);

  if (resetPasswordRequestPage.type === 'render') {
    return <ResetPasswordPage onResetPassword={resetPasswordRequestPage.data.onResetPassword} />;
  }

  middleware.redirect(resetPasswordRequestPage.url);
  return null;
};
