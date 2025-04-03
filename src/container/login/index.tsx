import {SigninPage} from '../../components/Signin';
import {AppMiddleware, AppState} from '../../types/common';
import {useLoginPage} from './hook';

export const LoginPageContainer = (state: AppState, middleware: AppMiddleware) => {
  const loginPage = useLoginPage(state, middleware);

  if (loginPage.type === 'render') {
    return (
      <SigninPage error={loginPage.data.error} isLoading={loginPage.data.isLoading} onLogin={loginPage.data.onLogin} />
    );
  }

  middleware.redirect(loginPage.url);
};
