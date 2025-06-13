import './styles.css';

import {Button, Typography} from '@basaldev/blocks-frontend-framework';
import {Settings} from '@nodeblocks/frontend-settings-block';
import React, {FocusEventHandler} from 'react';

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
  showPassword: {
    password: boolean;
    newPassword: boolean;
    repeatPassword: boolean;
  };
  onShowPassword: (type: 'password' | 'newPassword' | 'repeatPassword') => void;
  onInputBlur: FocusEventHandler<HTMLInputElement>;
};

export type ModalType = 'name' | 'password' | 'email' | 'phone';

const modalTexts = {
  title: {
    name: '氏名を編集',
    password: 'パスワードを編集',
    email: 'メールアドレスを編集',
    phone: '電話番号を編集',
  },
  label: {
    name: '氏名',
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
  onShowPassword,
  onInputBlur,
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
    氏名: user.name,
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
            title: '氏名',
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
            isPhone={isModalOpen === 'phone'}
            onClose={handleCloseModal}
            title={modalTexts.title[isModalOpen as keyof typeof modalTexts.title]}
            label={modalTexts.label[isModalOpen as keyof typeof modalTexts.label]}
            onSubmit={onSubmitCommonField}
            defaultValue={defaultModalValue}
            onInputChange={onInputChange(isModalOpen)}
            error={errors[isModalOpen]}
            value={data[isModalOpen]}
            onInputBlur={onInputBlur}
            name={isModalOpen}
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
            onShowPassword={onShowPassword}
          />
        </React.Fragment>
      )}
    </React.Fragment>
  );
};
