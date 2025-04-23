import React from 'react';

import {OrganizationSignupPage} from '../../components/OrganizationSignup';
import {AppMiddleware, Toast} from '../../types/common';
import {useOrganizationSignupPage} from './hook';

export type OrganizationSignupPageContainerProps = {
  middleware: AppMiddleware;
  toast: Toast;
};

export const OrganizationSignupPageContainer: React.FC<OrganizationSignupPageContainerProps> = ({
  middleware,
  toast,
}) => {
  const organizationSignupPage = useOrganizationSignupPage(middleware, toast);

  if (organizationSignupPage.type === 'render') {
    return (
      <OrganizationSignupPage
        onCreate={organizationSignupPage.data.onCreate}
        isSubmitDisabled={organizationSignupPage.data.isSubmitDisabled}
      />
    );
  }

  middleware.redirect(organizationSignupPage.url);
  return null;
};
