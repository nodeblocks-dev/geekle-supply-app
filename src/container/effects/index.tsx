import {useEffect, useRef} from 'react';

import {successMessages} from '../../constants';
import {routes} from '../../routes';
import {AppMiddleware, AppState, UpdateState} from '../../types/common';
import {Toast} from '../../types/common';

type EffectsProps = {
  state: AppState;
  middleware: AppMiddleware;
  toast: Toast;
  updateState: UpdateState;
};

const ignoreErrorPaths = [
  'organization_signup',
  'login',
  'organization_signup_complete',
  'reset_password_request',
  'reset_password_submit',
  'reset_password_success',
  'accept_invitation',
  'user_settings',
];

export function Effects({toast, state, middleware, updateState}: EffectsProps) {
  const path = window?.location?.pathname || '';
  const success = toast.success;
  const errors = state.errors;

  const updateStateRef = useRef(updateState);

  useEffect(() => {
    if (path.includes('settings/verify-change-email-success')) {
      success(successMessages.VERIFY_EMAIL_SUCCESS);
    }
  }, [success, path]);

  useEffect(() => {
    if (errors.length > 0 && !ignoreErrorPaths.includes(state.currentPage)) {
      //todo: fix type error
      //@ts-expect-error bad response typing
      const notFoundError = errors.find(({error}) => error?.response?.data?.code?.toLowerCase() === 'not_found');
      if (notFoundError) {
        middleware.redirect(routes.errorPage('notFound'));
      }
      const unexpectedError = errors.find(({code}) => code?.toLowerCase() === 'api_error');
      if (unexpectedError) {
        middleware.redirect(routes.errorPage('unexpected'));
      }
    }
  }, [errors, middleware, state.currentPage]);

  useEffect(() => {
    updateStateRef.current('isMenuOpen', false);
  }, [state.currentPage]);

  return <></>;
}
