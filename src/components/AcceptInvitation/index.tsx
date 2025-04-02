import './styles.css';

import SignUpBlock from '@nodeblocks/frontend-signup-block';
import React from 'react';

import {EmailBlock, NameField, PasswordField} from './blocks';

export type AcceptInvitationPageProps = {
  email?: string;
  onAcceptInvitation: (name: string, password: string, repeatPassword: string) => Promise<void>;
  error: string;
};

type SignupFormData = {
  name: string;
  password: string;
  repeatPassword: string;
};

export const AcceptInvitationPage = ({email = '-', onAcceptInvitation, error}: AcceptInvitationPageProps) => {
  const handleSubmit = async (data: SignupFormData) => {
    const name = data.name;
    const password = data.password;
    const repeatPassword = data.repeatPassword;
    await onAcceptInvitation(name, password, repeatPassword);
  };

  return (
    <SignUpBlock
      className="sign-up-block"
      showTitle={true}
      showSignIn={false}
      onSignUp={handleSubmit}
      fieldOptions={{
        PasswordField: {
          label: 'パスワード',
          placeholder: '',
          name: 'password',
        },
        SignUpTitle: {
          content: 'アカウント作成',
        },
        RegisterButton: {
          children: 'アカウント作成',
        },
      }}
      fieldOrder={['EmailField', 'PasswordField']}
    >
      {({defaultBlocks, fieldOrder}) => {
        return {
          blocks: {
            ...defaultBlocks,
            EmailField: () => (
              <React.Fragment>
                <EmailBlock email={email} />
                <NameField />
              </React.Fragment>
            ),
            PasswordField: () => <PasswordField error={error} />,
          },
          fieldOrder: fieldOrder,
        };
      }}
    </SignUpBlock>
  );
};
