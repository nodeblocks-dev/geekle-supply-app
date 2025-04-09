import {AppMiddleware, AppState, Toast} from '../../types/common';
import {PageResult} from '../types';
import {SettingsPaymentPageResultData} from './types';

export const useSettingsPaymentPage = (
  state: AppState,
  middleware: AppMiddleware,
  toast: Toast,
): PageResult<SettingsPaymentPageResultData> => {
  const user = state.loggedInUser;
  if (!user) {
    return {
      type: 'render',
      data: {
        isLoading: true,
      },
    };
  }

  return {
    type: 'render',
    data: {
      isLoading: false,
      user,
    },
  };
};
