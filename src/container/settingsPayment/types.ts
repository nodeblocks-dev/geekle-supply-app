import {CustomUser} from '../../types/user';

export type SettingsPaymentPageResultData =
  | {
      isLoading: false;
      user: CustomUser;
    }
  | {
      isLoading: true;
    };
