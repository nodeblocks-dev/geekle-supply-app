import './styles.css';

import {ResetPassword} from '@nodeblocks/frontend-reset-password-block';
import {useState} from 'react';

import {validateEmail} from '../../utils/validation';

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

  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');

  function onEmailChange(value: string) {
    const validationResult = validateEmail(value);

    const validationError = validationResult.isValid ? '' : validationResult.errorMessage || '';
    setEmailError(validationError);
    setEmail(value);
  }

  const isSubmitDisabled = emailError !== '' || email === '';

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
          onChange: onEmailChange,
          errorText: emailError,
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
