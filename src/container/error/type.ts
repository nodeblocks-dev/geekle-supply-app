export type ErrorPageResultData = {
  status: 'blocked' | 'unexpected' | 'notFound';
  redirectUrl: string;
};
