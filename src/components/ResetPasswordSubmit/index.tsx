import './styles.css';

import {ResetPassword} from '@nodeblocks/frontend-reset-password-block';

type FormValues = {
  password: string;
  confirmPassword: string;
};

export type ResetPasswordSubmitPageProps = {
  onSubmitResetPassword: (password: string, repeatPassword: string) => void;
};

export function ResetPasswordSubmitPage({onSubmitResetPassword}: ResetPasswordSubmitPageProps) {
  const handleSubmitResetPassword = (data: FormValues) => {
    onSubmitResetPassword(data.password, data.confirmPassword);
  };

  return (
    <ResetPassword<FormValues>
      className="reset-password-wrapper"
      viewType="confirm_password"
      onResetPassword={handleSubmitResetPassword}
      fieldOptions={{
        Title: {
          content: 'パスワードの再設定',
        },
        PasswordField: {
          label: '新しいパスワード',
          placeholder: '新しいパスワードを入力',
        },
        ConfirmPasswordField: {
          label: '新しいパスワードを再入力',
          placeholder: '新しいパスワードを再入力',
        },
        ResetPasswordButton: {
          children: '送信',
        },
      }}
      showGoto={false}
    ></ResetPassword>
  );
}
