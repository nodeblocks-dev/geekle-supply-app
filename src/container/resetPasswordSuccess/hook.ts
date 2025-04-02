import {AppMiddleware} from '../../types/common';
import {Routes} from '../../types/common';
import {PageResult} from '../types';
import {ResetPasswordSuccessPageResultData} from './types';

export const useResetPasswordSuccessPage = (
  middleware: AppMiddleware,
  routes: Routes,
): PageResult<ResetPasswordSuccessPageResultData> => {
  return {
    type: 'render',
    data: {
      onRedirect: () => {
        middleware.redirect(routes.login);
      },
    },
  };
};
