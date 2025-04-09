import React from 'react';

import {ResetPasswordSuccessPage} from '../../components/ResetPasswordSuccess';
import {AppMiddleware} from '../../types/common';
import {useResetPasswordSuccessPage} from './hook';

export type ResetPasswordSuccessPageContainerProps = {
  middleware: AppMiddleware;
};

export const ResetPasswordSuccessPageContainer: React.FC<ResetPasswordSuccessPageContainerProps> = ({middleware}) => {
  const resetPasswordSuccessPage = useResetPasswordSuccessPage(middleware);

  if (resetPasswordSuccessPage.type === 'render') {
    return <ResetPasswordSuccessPage onRedirect={resetPasswordSuccessPage.data.onRedirect} />;
  }

  middleware.redirect(resetPasswordSuccessPage.url);
  return null;
};
