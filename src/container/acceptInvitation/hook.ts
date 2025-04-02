import {toast} from 'react-toastify';

import {errorMessages, successMessages} from '../../constants';
import {AppMiddleware, AppState, UpdateState} from '../../types/common';
import {Routes} from '../../types/common';
import {getErrorMessage} from '../../utils/common';
import {PageResult} from '../types';
import {AcceptInvitationPageResultData} from './types';

export const useAcceptInvitationPage = (
  state: AppState,
  middleware: AppMiddleware,
  routes: Routes,
  updateState: UpdateState,
): PageResult<AcceptInvitationPageResultData> => {
  const path = window.location.pathname?.split('/');
  const token = path[path.length - 1];
  const invitationId = path[path.length - 2];

  const searchParams = new URLSearchParams(window.location.search);
  const email = searchParams.get('email') || '';

  if (!token || !invitationId) {
    return {
      type: 'redirect',
      url: routes.notFound,
    };
  }

  const onAcceptInvitation = async (name: string, password: string, repeatPassword: string) => {
    if (!name || !password || !repeatPassword) {
      updateState('hasError', true);
      updateState('errors', [
        ...state.errors,
        {
          code: 'ALL_FIELDS_REQUIRED',
          message: errorMessages.ALL_FIELDS_REQUIRED,
        },
      ]);
      return;
    }
    if (password !== repeatPassword) {
      updateState('hasError', true);
      updateState('errors', [
        ...state.errors,
        {
          code: 'PASSWORD_NOT_MATCH',
          message: errorMessages.PASSWORD_NOT_MATCH,
        },
      ]);
      return;
    }
    const res = await middleware.onAcceptInvitation({
      invitationId: invitationId,
      name: name,
      password: password,
      token: token,
      typeId: '010',
    });
    if (res) {
      await middleware.onActionLogin({
        email: email,
        password: password,
      });
      toast.success(successMessages.ACCOUNT_CREATED);
      middleware.redirect(routes.home);
    } else {
      toast.error(getErrorMessage(state.errors));
    }
  };

  return {
    type: 'render',
    data: {
      onAcceptInvitation,
      email,
    },
  };
};
