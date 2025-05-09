import React from 'react';

import {OrganizationUpdatePage} from '../../components/OrganizationUpdate';
import {AppMiddleware, AppState, Toast} from '../../types/common';
import {useOrganizationUpdatePage} from './hook';

export type OrganizationUpdatePageContainerProps = {
  state: AppState;
  middleware: AppMiddleware;
  toast: Toast;
};

export const OrganizationUpdatePageContainer: React.FC<OrganizationUpdatePageContainerProps> = ({
  state,
  middleware,
  toast,
}) => {
  const organizationUpdatePage = useOrganizationUpdatePage(state, middleware, toast);

  if (organizationUpdatePage.type === 'render') {
    const {onUpdate, onRedirect, companyName} = organizationUpdatePage.data;
    return <OrganizationUpdatePage onUpdate={onUpdate} onRedirect={onRedirect} companyName={companyName} />;
  }

  middleware.redirect(organizationUpdatePage.url);
  return null;
};
