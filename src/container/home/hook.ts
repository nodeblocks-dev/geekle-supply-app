import {AppMiddleware} from '../../types/common';
import {Routes} from '../../types/common';
import {PageResult} from '../types';
import {HomePageResultData} from './types';

export const useHomePage = (middleware: AppMiddleware, routes: Routes): PageResult<HomePageResultData> => {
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
