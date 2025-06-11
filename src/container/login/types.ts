export type LoginPageResultData = {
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
