import {OrganizationSignupPage} from '../../components/OrganizationSignup';
import {AppMiddleware, Toast} from '../../types/common';
import {useOrganizationSignupPage} from './hook';

export const OrganizationSignupPageContainer = (middleware: AppMiddleware, toast: Toast) => {
  const organizationSignupPage = useOrganizationSignupPage(middleware, toast);

  if (organizationSignupPage.type === 'render') {
    return <OrganizationSignupPage onCreate={organizationSignupPage.data.onCreate} />;
  }

  middleware.redirect(organizationSignupPage.url);
};
