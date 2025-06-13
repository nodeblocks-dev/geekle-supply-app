import {FocusEventHandler} from 'react';

export type ResetPasswordRequestPageResultData = {
  onResetPassword: (email: string) => Promise<void>;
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
