import {CustomUser} from '../../types/user';

export type SettingsPageResultData =
  | {
      isLoading: false;
      user: CustomUser;
      onNameChange: (name: string) => Promise<void>;
      onEmailChange: (email: string) => Promise<void>;
      onPhoneChange: (phone: string) => Promise<void>;
      onPasswordChange: (password: string, newPassword: string, repeatPassword: string) => Promise<void>;
    }
  | {
      isLoading: true;
    };
