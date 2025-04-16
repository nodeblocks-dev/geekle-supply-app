import React from 'react';

import {AcceptInvitationPage} from '../../components/AcceptInvitation';
import {routes} from '../../routes';
import {AppMiddleware, AppState, Toast, UpdateState} from '../../types/common';
import {getErrorMessage} from '../../utils/common';
import {useAcceptInvitationPage} from './hook';

export type AcceptInvitationPageContainerProps = {
  state: AppState;
  middleware: AppMiddleware;
  updateState: UpdateState;
  toast: Toast;
};

export const AcceptInvitationPageContainer: React.FC<AcceptInvitationPageContainerProps> = ({
  state,
  middleware,
  updateState,
  toast,
}) => {
  const acceptInvitationPage = useAcceptInvitationPage(state, middleware, updateState, toast);

  if (acceptInvitationPage.type === 'render') {
    return (
      <AcceptInvitationPage
        email={acceptInvitationPage.data.email}
        onAcceptInvitation={acceptInvitationPage.data.onAcceptInvitation}
        error={getErrorMessage(state.errors)}
      />
    );
  }
  toast.error(getErrorMessage(state.errors));
   middleware.redirect(routes.errorPage('notFound'));

  return null;
};
