import './styles.css';

import {Button, Typography} from '@basaldev/blocks-frontend-framework';
import {Settings} from '@nodeblocks/frontend-settings-block';
import React, {useState} from 'react';

import {CustomUser} from '../../types/user';
import {SettingsChangePasswordModal, SettingsCommonFieldModal} from './blocks';

type SettingsPageProps = {
  user: CustomUser;
  onNameChange: (name: string) => void;
  onEmailChange: (email: string) => void;
  onPhoneChange: (phone: string) => void;
  onPasswordChange: (password: string, newPassword: string, repeatPassword: string) => void;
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
}: SettingsPageProps) => {
  const [isModalOpen, setIsModalOpen] = useState<ModalType | undefined>(undefined);
  const [defaultModalValue, setDefaultModalValue] = useState<string>('');

  const onSubmitCommonField = (value: string) => {
    if (isModalOpen === 'name') {
      onNameChange(value);
    } else if (isModalOpen === 'email') {
      onEmailChange(value);
    } else if (isModalOpen === 'phone') {
      onPhoneChange(value);
    }
  };

  const onCloseModal = () => {
    setIsModalOpen(undefined);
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
            onClick: () => {
              setDefaultModalValue(user.name);
              setIsModalOpen('name');
            },
          },
          {
            icon: 'abc',
            title: 'メールアドレス',
            onClick: () => {
              setDefaultModalValue(user.email || '');
              setIsModalOpen('email');
            },
          },
          {
            icon: 'abc',
            title: '電話番号',
            onClick: () => {
              setDefaultModalValue(user.phoneNumber || '');
              setIsModalOpen('phone');
            },
          },
          {
            icon: 'abc',
            title: 'パスワード',
            onClick: () => setIsModalOpen('password'),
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
      <SettingsCommonFieldModal
        isOpen={!!isModalOpen && isModalOpen !== 'password'}
        onClose={onCloseModal}
        title={modalTexts.title[isModalOpen as keyof typeof modalTexts.title]}
        label={modalTexts.label[isModalOpen as keyof typeof modalTexts.label]}
        onSubmit={onSubmitCommonField}
        defaultValue={defaultModalValue}
      />
      <SettingsChangePasswordModal
        isOpen={!!isModalOpen && isModalOpen === 'password'}
        onClose={onCloseModal}
        onSubmit={onPasswordChange}
      />
    </React.Fragment>
  );
};
