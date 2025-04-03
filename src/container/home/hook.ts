import {routes} from '../../routes';
import {AppMiddleware} from '../../types/common';
import {PageResult} from '../types';
import {HomePageResultData} from './types';

export const useHomePage = (middleware: AppMiddleware): PageResult<HomePageResultData> => {
  const isLoggedIn = middleware.isLoggedIn();

  if (isLoggedIn) {
    return {
      type: 'redirect',
      url: routes.products,
    };
  }
  return {
    type: 'render',
    data: {
      onRedirect: () => middleware.redirect(routes.signUp),
    },
  };
};
