import {ErrorPage as ErrorBasePage} from '../../components/Error';
import {AppState} from '../../types/common';
import {useErrorPage} from './hook';

export type ErrorPageProps = {
  state: AppState;
};

export const ErrorPage = ({state}: ErrorPageProps) => {
  const {
    data: {isBlocked, redirectUrl},
  } = useErrorPage(state);
  return <ErrorBasePage isBlocked={isBlocked} redirectUrl={redirectUrl} />;
};
