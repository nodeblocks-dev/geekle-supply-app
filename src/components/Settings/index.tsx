import './styles.css';

import {Button, Typography} from '@basaldev/blocks-frontend-framework';
import {Settings} from '@nodeblocks/frontend-settings-block';
import React from 'react';

import {UserSettingField, UserSettingFields} from '../../container/settings/types';
import {CustomUser} from '../../types/user';
import {SettingsChangePasswordModal, SettingsCommonFieldModal} from './blocks';

type SettingsPageProps = {
  user: CustomUser;
  onNameChange: (name: string) => void;
  onEmailChange: (email: string) => void;
  onPhoneChange: (phone: string) => void;
  onPasswordChange: (password: string, newPassword: string, repeatPassword: string) => void;
  data: UserSettingFields;
  errors: Record<UserSettingField, string>;
  onInputChange: (name: UserSettingField) => (value: string) => void;
  isModalOpen: ModalType | undefined;
  handleCloseModal: () => void;
  handleOpenModal: (modalType: ModalType) => void;
  defaultModalValue: string;
  showPassword: boolean;
  setShowPassword: (showPassword: boolean) => void;
  showNewPassword: boolean;
  setShowNewPassword: (showNewPassword: boolean) => void;
  showRepeatPassword: boolean;
  setShowRepeatPassword: (showRepeatPassword: boolean) => void;
};

export type ModalType = 'name' | 'password' | 'email' | 'phone';

const modalTexts = {
  title: {
    name: 'プロフィール名を編集',
    password: 'パスワードを編集',
    email: 'メールアドレスを編集',
    phone: '電話番号を編集',
  },
  label: {
    name: 'プロフィール名',
    password: 'パスワード',
    email: 'メールアドレス',
    phone: '電話番号',
  },
};

export const SettingsPage = ({
  user,
  onNameChange,
  onEmailChange,
  onPhoneChange,
  onPasswordChange,
  data,
  errors,
  onInputChange,
  handleCloseModal,
  handleOpenModal,
  isModalOpen,
  defaultModalValue,
  showPassword,
  setShowPassword,
  showNewPassword,
  setShowNewPassword,
  showRepeatPassword,
  setShowRepeatPassword,
}: SettingsPageProps) => {
  const onSubmitCommonField = (value: string) => {
    if (isModalOpen === 'name') {
      onNameChange(value);
    } else if (isModalOpen === 'email') {
      onEmailChange(value);
    } else if (isModalOpen === 'phone') {
      onPhoneChange(value);
    }
  };

  const values = {
    プロフィール名: user.name,
    メールアドレス: user.email,
    電話番号: user.phoneNumber,
    パスワード: '・・・・・・・・・・',
  };

  return (
    <React.Fragment>
      <Settings
        items={[
          {
            icon: 'abc',
            title: 'プロフィール名',
            onClick: () => handleOpenModal('name'),
          },
          {
            icon: 'abc',
            title: 'メールアドレス',
            onClick: () => handleOpenModal('email'),
          },
          {
            icon: 'abc',
            title: '電話番号',
            onClick: () => handleOpenModal('phone'),
          },
          {
            icon: 'abc',
            title: 'パスワード',
            onClick: () => handleOpenModal('password'),
          },
        ]}
        title=""
      >
        {({defaultBlocks}) => {
          return {
            blocks: {
              ...defaultBlocks,
              SettingsRow: ({onClick, children}) => {
                return (
                  <div className="settings-row">
                    <Typography size="S" weight="bold">
                      {children}
                    </Typography>
                    <Typography size="S">{values[children as keyof typeof values]}</Typography>
                    <Button onClick={onClick}>編集</Button>
                  </div>
                );
              },
            },
          };
        }}
      </Settings>
      {!!isModalOpen && (
        <React.Fragment>
          <SettingsCommonFieldModal
            isOpen={!!isModalOpen && isModalOpen !== 'password'}
            onClose={handleCloseModal}
            title={modalTexts.title[isModalOpen as keyof typeof modalTexts.title]}
            label={modalTexts.label[isModalOpen as keyof typeof modalTexts.label]}
            onSubmit={onSubmitCommonField}
            defaultValue={defaultModalValue}
            onInputChange={onInputChange(isModalOpen)}
            error={errors[isModalOpen]}
            value={data[isModalOpen]}
          />
          <SettingsChangePasswordModal
            isOpen={!!isModalOpen && isModalOpen === 'password'}
            onClose={handleCloseModal}
            onSubmit={onPasswordChange}
            onInputChange={onInputChange}
            password={data.password}
            newPassword={data.newPassword}
            repeatPassword={data.repeatPassword}
            passwordError={errors.password}
            newPasswordError={errors.newPassword}
            repeatPasswordError={errors.repeatPassword}
            showPassword={showPassword}
            setShowPassword={setShowPassword}
            showNewPassword={showNewPassword}
            setShowNewPassword={setShowNewPassword}
            showRepeatPassword={showRepeatPassword}
            setShowRepeatPassword={setShowRepeatPassword}
          />
        </React.Fragment>
      )}
    </React.Fragment>
  );
};
