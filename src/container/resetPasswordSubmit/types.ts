export type ResetPasswordSubmitPageResultData = {
  onSubmitResetPassword: (password: string, repeatPassword: string) => Promise<void>;
};
