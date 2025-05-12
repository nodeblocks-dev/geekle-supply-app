import {Typography} from '@basaldev/blocks-frontend-framework';
import {TextFormField} from '@nodeblocks/frontend-signup-block';

export type EmailBlockProps = {
  email: string;
};

export const EmailBlock = ({email}: EmailBlockProps) => {
  return (
    <div className="signup-email-block">
      <Typography size="S" weight="bold" color="mid-emphasis">
        メールアドレス
      </Typography>
      <Typography size="M" color="mid-emphasis">
        {email}
      </Typography>
    </div>
  );
};

type NameFieldProps = {
  onNameChange: (value: string, name?: string) => void;
  value: string;
  nameError: string;
};

export const NameField = ({onNameChange, value, nameError}: NameFieldProps) => {
  return (
    <div className="signup-password-fields">
      <TextFormField
        value={value}
        name="name"
        label="氏名"
        isRequired
        placeholder="氏名を入力"
        inputType="text"
        labelWeight="bold"
        onChange={onNameChange}
        errorText={nameError}
      />
    </div>
  );
};

export type PasswordFieldProps = {
  password: string;
  repeatPassword: string;
  showPassword: boolean;
  showRepeatPassword: boolean;
  onShowPasswordClick: () => void;
  onShowRepeatPasswordClick: () => void;
  onPasswordChange: (value: string, name?: string) => void;
  onRepeatPasswordChange: (value: string, name?: string) => void;
  passwordError: string;
  repeatPasswordError: string;
};

export const PasswordField = ({
  showPassword,
  showRepeatPassword,
  onShowPasswordClick,
  onShowRepeatPasswordClick,
  onPasswordChange,
  onRepeatPasswordChange,
  password,
  repeatPassword,
  passwordError,
  repeatPasswordError,
}: PasswordFieldProps) => {
  return (
    <div className="signup-password-fields">
      <TextFormField
        name="password"
        label="パスワード"
        isRequired
        placeholder=""
        inputType="password"
        labelWeight="bold"
        showPassword={showPassword}
        onShowPasswordClick={onShowPasswordClick}
        onChange={onPasswordChange}
        value={password}
        errorText={passwordError}
      />
      <TextFormField
        name="repeatPassword"
        label="パスワード再入力"
        isRequired
        placeholder=""
        inputType="password"
        labelWeight="bold"
        showPassword={showRepeatPassword}
        onShowPasswordClick={onShowRepeatPasswordClick}
        onChange={onRepeatPasswordChange}
        value={repeatPassword}
        errorText={repeatPasswordError}
      />
    </div>
  );
};
