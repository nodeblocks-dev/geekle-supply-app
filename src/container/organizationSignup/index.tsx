import {OrganizationSignupPage} from '../../components/OrganizationSignup';
import {AppMiddleware, AppState, Toast} from '../../types/common';
import {Routes} from '../../types/common';
import {useOrganizationSignupPage} from './hook';

export const OrganizationSignupPageContainer = (
  state: AppState,
  middleware: AppMiddleware,
  routes: Routes,
  toast: Toast,
) => {
  const organizationSignupPage = useOrganizationSignupPage(state, middleware, routes, toast);

  if (organizationSignupPage.type === 'render') {
    return <OrganizationSignupPage onCreate={organizationSignupPage.data.onCreate} />;
  }

  middleware.redirect(organizationSignupPage.url);
};
