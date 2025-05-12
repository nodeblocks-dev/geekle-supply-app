import React from 'react';

import {ResetPasswordSubmitPage} from '../../components/ResetPasswordSubmit';
import {AppMiddleware, AppState, Toast} from '../../types/common';
import {useResetPasswordSubmitPage} from './hook';

export type ResetPasswordSubmitPageContainerProps = {
  state: AppState;
  middleware: AppMiddleware;
  toast: Toast;
};

export const ResetPasswordSubmitPageContainer: React.FC<ResetPasswordSubmitPageContainerProps> = ({
  state,
  middleware,
  toast,
}) => {
  const resetPasswordSubmitPage = useResetPasswordSubmitPage(state, middleware, toast);

  if (resetPasswordSubmitPage.type === 'render') {
    const {onSubmitResetPassword, data, errors, isSubmitDisabled, onInputChange} = resetPasswordSubmitPage.data;
    return (
      <ResetPasswordSubmitPage
        onSubmitResetPassword={onSubmitResetPassword}
        data={data}
        errors={errors}
        isSubmitDisabled={isSubmitDisabled}
        onInputChange={onInputChange}
      />
    );
  }

  middleware.redirect(resetPasswordSubmitPage.url);
  return null;
};
