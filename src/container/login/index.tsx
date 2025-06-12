import React from 'react';

import {SigninPage} from '../../components/Signin';
import {AppMiddleware, AppState, Toast} from '../../types/common';
import {useLoginPage} from './hook';

export type LoginPageContainerProps = {
  state: AppState;
  middleware: AppMiddleware;
  toast: Toast;
};

export const LoginPageContainer: React.FC<LoginPageContainerProps> = ({state, middleware, toast}) => {
  const loginPage = useLoginPage(state, middleware, toast);

  if (loginPage.type === 'render') {
    const {isLoading, onLogin, data, errors, isSubmitDisabled, onInputChange, onInputBlur} = loginPage.data;

    return (
      <SigninPage
        data={data}
        errors={errors}
        isLoading={isLoading}
        onLogin={onLogin}
        onInputChange={onInputChange}
        isSubmitDisabled={isSubmitDisabled}
        onInputBlur={onInputBlur}
      />
    );
  }

  middleware.redirect(loginPage.url);
  return null;
};
