import {routes} from '../../routes';
import {AppMiddleware} from '../../types/common';
import {PageResult} from '../types';
import {ResetPasswordSuccessPageResultData} from './types';

export const useResetPasswordSuccessPage = (
  middleware: AppMiddleware,
): PageResult<ResetPasswordSuccessPageResultData> => {
  return {
    type: 'render',
    data: {
      onRedirect: () => {
        middleware.redirect(routes.applications);
      },
    },
  };
};
