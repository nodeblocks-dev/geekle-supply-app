import {OrganizationUpdatePage} from '../../components/OrganizationUpdate';
import {AppMiddleware, AppState, Toast} from '../../types/common';
import {useOrganizationUpdatePage} from './hook';

export const OrganizationUpdatePageContainer = (state: AppState, middleware: AppMiddleware, toast: Toast) => {
  const organizationUpdatePage = useOrganizationUpdatePage(state, middleware, toast);

  if (organizationUpdatePage.type === 'render') {
    return (
      <OrganizationUpdatePage
        onUpdate={organizationUpdatePage.data.onUpdate}
        onRedirect={organizationUpdatePage.data.onRedirect}
      />
    );
  }

  middleware.redirect(organizationUpdatePage.url);
};
