import {routes} from '../../routes';
import {AppState} from '../../types/common';
import {ResultRender} from '../types';
import {ErrorPageResultData} from './type';

export const useErrorPage = (state: AppState): ResultRender<ErrorPageResultData> => {
  const search = new URLSearchParams(window.location.search);
  const isBlocked = search.get('blocked') === 'true';
  const isUnexpected = search.get('unexpected') === 'true';

  const redirectUrl = state.loggedInUser ? routes.home : routes.login;

  const status = isBlocked ? 'blocked' : isUnexpected ? 'unexpected' : 'notFound';

  return {
    type: 'render',
    data: {status, redirectUrl},
  };
};
