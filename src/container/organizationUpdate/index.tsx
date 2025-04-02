import {OrganizationUpdatePage} from '../../components/OrganizationUpdate';
import {AppMiddleware, AppState, Routes, Toast} from '../../types/common';
import {useOrganizationUpdatePage} from './hook';

export const OrganizationUpdatePageContainer = (
  state: AppState,
  middleware: AppMiddleware,
  toast: Toast,
  routes: Routes,
) => {
  const organizationUpdatePage = useOrganizationUpdatePage(state, middleware, toast, routes);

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
