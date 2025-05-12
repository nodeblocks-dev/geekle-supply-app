export type AcceptInvitationPageResultData = {
  email: string;
  error?: string;
  onAcceptInvitation: (name: string, password: string, repeatPassword: string) => Promise<void>;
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
