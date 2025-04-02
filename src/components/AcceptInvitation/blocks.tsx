import {Typography} from '@basaldev/blocks-frontend-framework';
import {TextFormField} from '@nodeblocks/frontend-signup-block';
import {useState} from 'react';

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

export const NameField = () => {
  return (
    <div className="signup-password-fields">
      <TextFormField name="name" label="氏名" isRequired placeholder="氏名を入力" inputType="text" labelWeight="bold" />
    </div>
  );
};

export type PasswordFieldProps = {
  error: string;
};

export const PasswordField = ({error}: PasswordFieldProps) => {
  const [showPassword, setShowPassword] = useState(false);

  const handleShowPasswordClick = () => {
    setShowPassword(prev => !prev);
  };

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
        onShowPasswordClick={handleShowPasswordClick}
      />
      <TextFormField
        name="repeatPassword"
        label="パスワード再入力"
        isRequired
        placeholder=""
        inputType="password"
        labelWeight="bold"
        showPassword={showPassword}
        onShowPasswordClick={handleShowPasswordClick}
      />
      {error && (
        <Typography size="S" color="error">
          {error}
        </Typography>
      )}
    </div>
  );
};
