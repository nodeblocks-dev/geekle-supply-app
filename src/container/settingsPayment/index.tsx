import React from 'react';

import {AppMiddleware, AppState, Toast} from '../../types/common';
import {LoadingScreen} from '../../ui-kit/LoadingScreen';
import {useSettingsPaymentPage} from './hook';

export type SettingsPaymentPageContainerProps = {
  state: AppState;
  middleware: AppMiddleware;
  toast: Toast;
};

export const SettingsPaymentPageContainer: React.FC<SettingsPaymentPageContainerProps> = ({
  state,
  middleware,
  toast,
}) => {
  const settingsPage = useSettingsPaymentPage(state, middleware, toast);

  if (settingsPage.type === 'render') {
    if (settingsPage.data.isLoading) {
      return <LoadingScreen />;
    } else {
      return <div>pAYMENT</div>;
    }
  }

  middleware.redirect(settingsPage.url);
  return null;
};
