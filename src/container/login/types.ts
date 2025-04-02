export type LoginPageResultData = {
  error?: string;
  isLoading: boolean;
  onLogin: (email: string, password: string) => Promise<void>;
};
