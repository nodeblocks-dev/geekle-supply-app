import './styles.css';

import {ResetPassword} from '@nodeblocks/frontend-reset-password-block';

export type ResetPasswordPageProps = {
  onResetPassword: (email: string) => void;
};

type FormValues = {
  email: string;
};

export function ResetPasswordPage({onResetPassword}: ResetPasswordPageProps) {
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
        },
        ResetPasswordButton: {
          children: '送信',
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
