import {routes} from '../../routes';
import {AppMiddleware, AppState} from '../../types/common';
import {getErrorMessage} from '../../utils/common';
import {PageResult} from '../types';
import {LoginPageResultData} from './types';

export const useLoginPage = (state: AppState, middleware: AppMiddleware): PageResult<LoginPageResultData> => {
  const onLogin = async (email: string, password: string) => {
    const res = await middleware.onActionLogin({email, password});
    if (res.ok) {
      if (state.intendedUrl) {
        middleware.onSuccessLogin(state.intendedUrl);
      } else {
        middleware.onSuccessLogin(routes.products);
      }
    }
  };

  return {
    type: 'render',
    data: {
      error: getErrorMessage(state.errors),
      isLoading: state.isLoading,
      onLogin,
    },
  };
};
