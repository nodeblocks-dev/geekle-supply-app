import React from 'react';

import {SigninPage} from '../../components/Signin';
import {AppMiddleware, AppState} from '../../types/common';
import {useLoginPage} from './hook';

export type LoginPageContainerProps = {
  state: AppState;
  middleware: AppMiddleware;
};

export const LoginPageContainer: React.FC<LoginPageContainerProps> = ({state, middleware}) => {
  const loginPage = useLoginPage(state, middleware);

  if (loginPage.type === 'render') {
    return (
      <SigninPage error={loginPage.data.error} isLoading={loginPage.data.isLoading} onLogin={loginPage.data.onLogin} />
    );
  }

  middleware.redirect(loginPage.url);
  return null;
};
