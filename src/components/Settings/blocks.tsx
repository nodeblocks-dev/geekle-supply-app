import {InputText, Modal, Typography} from '@basaldev/blocks-frontend-framework';

import {UserSettingField} from '../../container/settings/types';
import {routes} from '../../routes';

export type ApplicationStatusModalProps = {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  label: string;
  onSubmit: (value: string) => void;
  defaultValue: string;
  onInputChange: (value: string) => void;
  error: string;
  value: string;
};

export const SettingsCommonFieldModal = ({
  isOpen,
  onClose,
  title,
  label,
  onSubmit,
  defaultValue,
  onInputChange,
  error,
  value,
}: ApplicationStatusModalProps) => {
  const handleSubmit = () => {
    onSubmit(value);
    onClose();
  };
  const isSubmitDisabled = !value || value === defaultValue || !!error;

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
            isDisabled: isSubmitDisabled,
            size: 'M',
            textWeight: 'normal',
          },
        },
      ]}
      size="L"
      content={<InputText label={label} onChange={onInputChange} value={value} errorText={error} />}
    />
  );
};

export type SettingsChangePasswordModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (oldPassword: string, newPassword: string, repeatPassword: string) => void;
  showPassword: boolean;
  setShowPassword: (showPassword: boolean) => void;
  showNewPassword: boolean;
  setShowNewPassword: (showNewPassword: boolean) => void;
  showRepeatPassword: boolean;
  setShowRepeatPassword: (showRepeatPassword: boolean) => void;
  onInputChange: (name: UserSettingField) => (value: string) => void;
  password: string;
  newPassword: string;
  repeatPassword: string;
  passwordError: string;
  newPasswordError: string;
  repeatPasswordError: string;
};

export const SettingsChangePasswordModal = ({
  isOpen,
  onClose,
  onSubmit,
  showPassword,
  setShowPassword,
  showNewPassword,
  setShowNewPassword,
  showRepeatPassword,
  setShowRepeatPassword,
  onInputChange,
  password,
  newPassword,
  repeatPassword,
  passwordError,
  newPasswordError,
  repeatPasswordError,
}: SettingsChangePasswordModalProps) => {
  const handleShowOldPassword = () => {
    setShowPassword(!showPassword);
  };

  const handleShowNewPassword = () => {
    setShowNewPassword(!showNewPassword);
  };

  const handleShowRepeatPassword = () => {
    setShowRepeatPassword(!showRepeatPassword);
  };

  const handleSubmit = () => {
    onSubmit(password, newPassword, repeatPassword);
    onClose();
  };

  const isSubmitDisabled = [
    !password,
    !newPassword,
    !repeatPassword,
    passwordError,
    newPasswordError,
    repeatPasswordError,
  ].some(Boolean);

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
            isDisabled: isSubmitDisabled,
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
              onChange={onInputChange('password')}
              showPassword={showPassword}
              onShowPasswordClick={handleShowOldPassword}
              inputType="password"
              value={password}
              errorText={passwordError}
            />
            <a href={routes.resetPasswordRequest}>
              <Typography color="link">パスワードを忘れた方</Typography>
            </a>
          </div>

          <InputText
            label="新しいパスワード"
            onChange={onInputChange('newPassword')}
            showPassword={showNewPassword}
            onShowPasswordClick={handleShowNewPassword}
            inputType="password"
            value={newPassword}
            errorText={newPasswordError}
          />
          <InputText
            label="新しいパスワードを再入力"
            onChange={onInputChange('repeatPassword')}
            showPassword={showRepeatPassword}
            onShowPasswordClick={handleShowRepeatPassword}
            inputType="password"
            value={repeatPassword}
            errorText={repeatPasswordError}
          />
        </div>
      }
    />
  );
};
