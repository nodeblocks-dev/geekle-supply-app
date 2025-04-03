import {InputText, Modal, Typography} from '@basaldev/blocks-frontend-framework';
import {useState} from 'react';

import {routes} from '../../routes';

export type ApplicationStatusModalProps = {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  label: string;
  onSubmit: (value: string) => void;
  defaultValue: string;
};

export const SettingsCommonFieldModal = ({
  isOpen,
  onClose,
  title,
  label,
  onSubmit,
  defaultValue,
}: ApplicationStatusModalProps) => {
  const [value, setValue] = useState('');

  const onChange = (value: string) => {
    setValue(value);
  };

  const handleSubmit = () => {
    onSubmit(value);
    onClose();
  };

  return (
    <Modal
      displayModal={isOpen}
      title={title}
      contentFill="fill0"
      headerAlign="left"
      contentAlign="left"
      actionItemsAlign="right"
      actionItems={[
        {
          actionItemType: 'modalButtonPair',
          layout: 'horizontal',
          actionItemsLayout: 'largeAlignRight',
          button2: {
            label: '閉じる',
            onClick: onClose,
            variant: 'outline',
            size: 'M',
            textWeight: 'normal',
          },
          button1: {
            label: '保存',
            onClick: handleSubmit,
            variant: 'solid',
            colorType: 'primary',
            isDisabled: !value || value === defaultValue,
            size: 'M',
            textWeight: 'normal',
          },
        },
      ]}
      size="L"
      content={<InputText label={label} onChange={onChange} defaultValue={defaultValue} />}
    />
  );
};

export type SettingsChangePasswordModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (oldPassword: string, newPassword: string, repeatPassword: string) => void;
};

type PasswordForm = {
  oldPassword: string;
  newPassword: string;
  repeatPassword: string;
};

export const SettingsChangePasswordModal = ({isOpen, onClose, onSubmit}: SettingsChangePasswordModalProps) => {
  const [value, setValue] = useState<PasswordForm>({
    oldPassword: '',
    newPassword: '',
    repeatPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showRepeatPassword, setShowRepeatPassword] = useState(false);

  const handleShowOldPassword = () => {
    setShowPassword(!showPassword);
  };

  const handleShowNewPassword = () => {
    setShowNewPassword(!showNewPassword);
  };

  const handleShowRepeatPassword = () => {
    setShowRepeatPassword(!showRepeatPassword);
  };

  const onChange = (name: string) => (value: string) => {
    setValue(prev => ({...prev, [name]: value}));
  };

  const handleSubmit = () => {
    onSubmit(value.oldPassword, value.newPassword, value.repeatPassword);
    onClose();
  };
  const onModalClose = () => {
    setShowPassword(false);
    setShowNewPassword(false);
    setShowRepeatPassword(false);
    onClose();
  };

  return (
    <Modal
      displayModal={isOpen}
      title="パスワードを変更"
      contentFill="fill0"
      headerAlign="left"
      contentAlign="left"
      actionItemsAlign="right"
      actionItems={[
        {
          actionItemType: 'modalButtonPair',
          layout: 'horizontal',
          actionItemsLayout: 'largeAlignRight',
          button2: {
            label: '閉じる',
            onClick: onModalClose,
            variant: 'outline',
            size: 'M',
            textWeight: 'normal',
          },
          button1: {
            label: '保存',
            onClick: handleSubmit,
            variant: 'solid',
            colorType: 'primary',
            isDisabled: !value,
            size: 'M',
            textWeight: 'normal',
          },
        },
      ]}
      size="L"
      content={
        <div className="settings-change-password-modal">
          <div>
            <InputText
              label="現在のパスワード"
              onChange={onChange('oldPassword')}
              showPassword={showPassword}
              onShowPasswordClick={handleShowOldPassword}
              inputType="password"
            />
            <a href={routes.resetPasswordRequest}>
              <Typography color="link">パスワードを忘れた方</Typography>
            </a>
          </div>

          <InputText
            label="新しいパスワード"
            onChange={onChange('newPassword')}
            showPassword={showNewPassword}
            onShowPasswordClick={handleShowNewPassword}
            inputType="password"
          />
          <InputText
            label="新しいパスワードを再入力"
            onChange={onChange('repeatPassword')}
            showPassword={showRepeatPassword}
            onShowPasswordClick={handleShowRepeatPassword}
            inputType="password"
          />
        </div>
      }
    />
  );
};
