import {FocusEventHandler} from 'react';

import {ModalType} from '../../components/Settings';
import {CustomUser} from '../../types/user';

export type SettingsPageResultData =
  | {
      isLoading: false;
      user: CustomUser;
      onNameChange: (name: string) => Promise<void>;
      onEmailChange: (email: string) => Promise<void>;
      onPhoneChange: (phone: string) => Promise<void>;
      onPasswordChange: (password: string, newPassword: string, repeatPassword: string) => Promise<void>;
      data: UserSettingFields;
      errors: Record<UserSettingField, string>;
      onInputChange: (name: UserSettingField) => (value: string) => void;
      isModalOpen: ModalType | undefined;
      handleCloseModal: () => void;
      handleOpenModal: (modalType: ModalType) => void;
      defaultModalValue: string;
      showPassword: {
        password: boolean;
        newPassword: boolean;
        repeatPassword: boolean;
      };
      onShowPassword: (type: 'password' | 'newPassword' | 'repeatPassword') => void;
      onInputBlur: FocusEventHandler<HTMLInputElement>;
    }
  | {
      isLoading: true;
    };

export type UserSettingFields = {
  name: string;
  email: string;
  phone: string;
  password: string;
  newPassword: string;
  repeatPassword: string;
};

export type UserSettingField = keyof UserSettingFields;
