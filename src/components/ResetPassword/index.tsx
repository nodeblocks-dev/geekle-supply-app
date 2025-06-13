import './styles.css';

import {ResetPassword} from '@nodeblocks/frontend-reset-password-block';
import {FocusEventHandler} from 'react';

export type ResetPasswordPageProps = {
  onResetPassword: (email: string) => void;
  onInputChange: (value: string, name?: string) => void;
  data: {
    email: string;
  };
  errors: {
    email: string;
  };
  isSubmitDisabled: boolean;
  onInputBlur: FocusEventHandler<HTMLInputElement>;
};

type FormValues = {
  email: string;
};

export function ResetPasswordPage({
  onInputChange,
  onResetPassword,
  data,
  errors,
  isSubmitDisabled,
  onInputBlur,
}: ResetPasswordPageProps) {
  const handleResetPassword = (data: {email: string}) => {
    onResetPassword(data.email);
  };

  return (
    <ResetPassword<FormValues>
      className="reset-password-wrapper"
      viewType="request"
      showDescription
      onResetPassword={handleResetPassword}
      fieldOptions={{
        Title: {
          content: 'パスワードの再設定',
        },
        EmailField: {
          label: 'メールアドレス',
          placeholder: 'メールアドレスを入力してください',
          onChange: onInputChange,
          errorText: errors.email,
          value: data.email,
          onBlur: onInputBlur,
        },
        ResetPasswordButton: {
          children: '送信',
          disable: isSubmitDisabled,
        },
        Description: {
          className: 'reset-password-description',
          size: 'S',
          content: 'パスワード再設定のメールを送信します。\nご登録のメールアドレスを入力してください。',
        },
      }}
      showGoto={false}
    ></ResetPassword>
  );
}
