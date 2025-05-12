export type ResetPasswordSubmitPageResultData = {
  onSubmitResetPassword: (password: string, repeatPassword: string) => Promise<void>;
  data: {
    password: string;
    confirmPassword: string;
  };
  errors: {
    password: string;
    confirmPassword: string;
  };
  isSubmitDisabled: boolean;
  onInputChange: (value: string, name?: string) => void;
};
