import './styles.css';

import {Typography} from '@basaldev/blocks-frontend-framework';
import {SignIn as SignInBlock} from '@nodeblocks/frontend-signin-block';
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
  onInputBlur: (value: string, name: string) => void;
};
type LoginFormData = {
  email: string;
  password: string;
};

export function SigninPage({
  onLogin,
  isLoading,
  data,
  errors,
  isSubmitDisabled,
  onInputChange,
  onInputBlur,
}: LoginPageProps) {
  const handleLoginSubmit = async (data: LoginFormData) => {
    const {email, password} = data;
    await onLogin(email, password);
  };

  return (
    <SignInBlock onSubmit={handleLoginSubmit} onChange={() => {}} data={data} className="sign-in-block">
      {/* eslint-disable-next-line */}
      {({defaultBlocks: {gotoSignUp: _, ...defaultBlocks}, defaultBlockOrder}) => {
        return {
          blocks: {
            ...defaultBlocks,
            signInTitle: <SignInBlock.SignInTitle>ログイン</SignInBlock.SignInTitle>,
            emailField: (
              <SignInBlock.EmailField
                label="メールアドレス"
                placeholder="メールアドレスを入力"
                onChange={onInputChange}
                value={data.email}
                errorText={errors.email}
                onBlur={({target}) => {
                  onInputBlur(target.value, target.name);
                }}
              />
            ),
            resetPassword: (
              <SignInBlock.ResetPassword>
                <a href={routes.resetPasswordRequest}>
                  <Typography type="paragraph" color="link" size="S">
                    パスワードを忘れた方
                  </Typography>
                </a>
              </SignInBlock.ResetPassword>
            ),
            passwordField: (
              <SignInBlock.PasswordField
                label="パスワード"
                placeholder="パスワードを入力"
                onChange={onInputChange}
                value={data.password}
                errorText={errors.password}
              />
            ),
            signInButton: (
              <SignInBlock.SignInButton isDisabled={isLoading || isSubmitDisabled}>
                <React.Fragment>{isLoading && <LoadingIcon />} ログイン</React.Fragment>
              </SignInBlock.SignInButton>
            ),
          },
          blockOrder: defaultBlockOrder,
        };
      }}
    </SignInBlock>
  );
}
