export type AcceptInvitationPageResultData = {
  email: string;
  error?: string;
  onAcceptInvitation: (name: string, password: string, repeatPassword: string) => Promise<void>;
};
