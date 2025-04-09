import {OrganizationEditPage} from '../../components/OrganizationEdit';
import {AppMiddleware, AppState, Toast} from '../../types/common';
import {LoadingScreen} from '../../ui-kit/LoadingScreen';
import {useOrganizationUpdatePage} from './hook';

export const OrganizationEditPageContainer = (state: AppState, middleware: AppMiddleware, toast: Toast) => {
  const organizationUpdatePage = useOrganizationUpdatePage(state, middleware, toast);

  if (organizationUpdatePage.type === 'render') {
    if (!organizationUpdatePage.data.organization.id) {
      return <LoadingScreen />;
    }

    return <OrganizationEditPage {...organizationUpdatePage.data} />;
  }

  middleware.redirect(organizationUpdatePage.url);
};
