import './styles.css';

import {Typography} from '@basaldev/blocks-frontend-framework';
import {SignInBlock} from '@nodeblocks/frontend-signin-block';
import React from 'react';

import {routes} from '../../routes';
import {LoadingIcon} from '../../ui-kit/LoadingIcon';

export type LoginPageProps = {
  isLoading: boolean;
  onLogin: (email: string, password: string) => Promise<void>;
  data: {
    email: string;
    password: string;
  };
  errors: {
    email: string;
    password: string;
  };
  isSubmitDisabled: boolean;
  onInputChange: (value: string, name?: string) => void;
};
type LoginFormData = {
  email: string;
  password: string;
};

export function SigninPage({onLogin, isLoading, data, errors, isSubmitDisabled, onInputChange}: LoginPageProps) {
  const handleLoginSubmit = async (data: LoginFormData) => {
    const {email, password} = data;
    await onLogin(email, password);
  };

  return (
    <SignInBlock
      onSignIn={handleLoginSubmit}
      className="sign-in-block"
      showResetPassword={true}
      showSignUp={false}
      showTitle={true}
      fieldOptions={{
        SignInTitle: {
          content: 'ログイン',
        },
        EmailField: {
          label: 'メールアドレス',
          placeholder: 'メールアドレスを入力',
          onChange: onInputChange,
          // @ts-expect-error todo: fix backend types
          value: data.email,
          errorText: errors.email,
        },
        ResetPassword: {
          content: (
            <a href={routes.resetPasswordRequest}>
              <Typography type="paragraph" color="link" size="S">
                パスワードを忘れた方
              </Typography>
            </a>
          ),
        },
        PasswordField: {
          label: 'パスワード',
          placeholder: 'パスワードを入力',
          errorText: errors.password,
          onChange: onInputChange,
          // @ts-expect-error todo: fix backend types
          value: data.password,
        },
        LoginButton: {
          disable: isLoading || isSubmitDisabled,
          children: <React.Fragment>{isLoading && <LoadingIcon />} ログイン</React.Fragment>,
        },
      }}
    />
  );
}
