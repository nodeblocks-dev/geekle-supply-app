export type ResetPasswordRequestPageResultData = {
  onResetPassword: (email: string) => Promise<void>;
};
