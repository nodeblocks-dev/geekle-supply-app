import './styles.css';

import SignUpBlock from '@nodeblocks/frontend-signup-block';

import {EmailBlock, NameField, PasswordField} from './blocks';

export type AcceptInvitationPageProps = {
  email?: string;
  onAcceptInvitation: (name: string, password: string, repeatPassword: string) => Promise<void>;
  error: string;
  showPassword: boolean;
  showRepeatPassword: boolean;
  onShowPasswordClick: () => void;
  onShowRepeatPasswordClick: () => void;
  isSubmitDisabled: boolean;
  onInputChange: (value: string, name?: string) => void;
  data: {
    name: string;
    password: string;
    repeatPassword: string;
  };
  errors: {
    name: string;
    password: string;
    repeatPassword: string;
  };
};

type SignupFormData = {
  name: string;
  password: string;
  repeatPassword: string;
};

export const AcceptInvitationPage = ({
  email = '-',
  onAcceptInvitation,
  error,
  showPassword,
  showRepeatPassword,
  onShowPasswordClick,
  onShowRepeatPasswordClick,
  isSubmitDisabled,
  onInputChange,
  data,
  errors,
}: AcceptInvitationPageProps) => {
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
        CustomPasswordField: {
          password: data.password,
          repeatPassword: data.repeatPassword,
          error: error,
          showPassword: showPassword,
          showRepeatPassword: showRepeatPassword,
          onShowPasswordClick: onShowPasswordClick,
          onShowRepeatPasswordClick: onShowRepeatPasswordClick,
          onPasswordChange: onInputChange,
          onRepeatPasswordChange: onInputChange,
          passwordError: errors.password,
          repeatPasswordError: errors.repeatPassword,
        },
        SignUpTitle: {
          content: 'アカウント作成',
        },
        RegisterButton: {
          children: 'アカウント作成',
          disable: isSubmitDisabled,
        },
        CustomEmailField: {
          email: email,
        },
        CustomNameField: {
          onNameChange: onInputChange,
          value: data.name,
          nameError: errors.name,
        },
      }}
      fieldOrder={['CustomEmailField', 'CustomNameField', 'CustomPasswordField']}
    >
      {({defaultBlocks, fieldOrder}) => {
        return {
          blocks: {
            ...defaultBlocks,
            CustomEmailField: EmailBlock,
            CustomNameField: NameField,
            CustomPasswordField: PasswordField,
          },
          fieldOrder: fieldOrder,
        };
      }}
    </SignUpBlock>
  );
};
