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
    const {
      email,
      onAcceptInvitation,
      showPassword,
      showRepeatPassword,
      onShowPasswordClick,
      onShowRepeatPasswordClick,
      isSubmitDisabled,
      onInputChange,
      data,
      errors,
    } = acceptInvitationPage.data;
    return (
      <AcceptInvitationPage
        email={email}
        onAcceptInvitation={onAcceptInvitation}
        error={getErrorMessage(state.errors)}
        showPassword={showPassword}
        showRepeatPassword={showRepeatPassword}
        onShowPasswordClick={onShowPasswordClick}
        onShowRepeatPasswordClick={onShowRepeatPasswordClick}
        isSubmitDisabled={isSubmitDisabled}
        onInputChange={onInputChange}
        data={data}
        errors={errors}
      />
    );
  }
  toast.error(getErrorMessage(state.errors));
  middleware.redirect(routes.errorPage('notFound'));

  return null;
};
