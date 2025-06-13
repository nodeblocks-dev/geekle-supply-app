import React from 'react';

import {SettingsPage} from '../../components/Settings';
import {AppMiddleware, AppState, Toast} from '../../types/common';
import {LoadingScreen} from '../../ui-kit/LoadingScreen';
import {useSettingsPage} from './hook';

export type SettingsPageContainerProps = {
  state: AppState;
  middleware: AppMiddleware;
  toast: Toast;
};

export const SettingsPageContainer: React.FC<SettingsPageContainerProps> = ({state, middleware, toast}) => {
  const settingsPage = useSettingsPage(state, middleware, toast);

  if (settingsPage.type === 'render') {
    if (settingsPage.data.isLoading) {
      return <LoadingScreen />;
    } else {
      return (
        <SettingsPage
          onEmailChange={settingsPage.data.onEmailChange}
          onNameChange={settingsPage.data.onNameChange}
          onPhoneChange={settingsPage.data.onPhoneChange}
          onPasswordChange={settingsPage.data.onPasswordChange}
          user={settingsPage.data.user}
          data={settingsPage.data.data}
          errors={settingsPage.data.errors}
          onInputChange={settingsPage.data.onInputChange}
          isModalOpen={settingsPage.data.isModalOpen}
          handleCloseModal={settingsPage.data.handleCloseModal}
          handleOpenModal={settingsPage.data.handleOpenModal}
          defaultModalValue={settingsPage.data.defaultModalValue}
          showPassword={settingsPage.data.showPassword}
          onShowPassword={settingsPage.data.onShowPassword}
          onInputBlur={settingsPage.data.onInputBlur}
        />
      );
    }
  }

  middleware.redirect(settingsPage.url);
  return null;
};
