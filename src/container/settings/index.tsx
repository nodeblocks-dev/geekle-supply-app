import {SettingsPage} from '../../components/Settings';
import {AppMiddleware, AppState, Toast} from '../../types/common';
import {LoadingScreen} from '../../ui-kit/LoadingScreen';
import {useSettingsPage} from './hook';

export const SettingsPageContainer = (state: AppState, middleware: AppMiddleware, toast: Toast) => {
  const settingsPage = useSettingsPage(state, middleware, toast);

  if (settingsPage.type === 'render' && settingsPage.data.isLoading) {
    return <LoadingScreen />;
  }

  if (settingsPage.type === 'render' && !settingsPage.data.isLoading) {
    return (
      <SettingsPage
        onEmailChange={settingsPage.data.onEmailChange}
        onNameChange={settingsPage.data.onNameChange}
        onPhoneChange={settingsPage.data.onPhoneChange}
        onPasswordChange={settingsPage.data.onPasswordChange}
        user={settingsPage.data.user}
      />
    );
  }
  if (settingsPage.type === 'redirect') {
    middleware.redirect(settingsPage.url);
  }
};
