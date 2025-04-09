import {OrganizationShowPage} from '../../components/OrganizationShow';
import {AppMiddleware, AppState} from '../../types/common';
import {LoadingScreen} from '../../ui-kit/LoadingScreen';
import {useOrganizationShowPage} from './hook';

export const OrganizationShowPageContainer = (state: AppState, middleware: AppMiddleware) => {
  const {
    data: {organization, organizationProductsCount, onRedirect, isMenuOpen, onMenuOpen, info, onEditOrganization},
  } = useOrganizationShowPage(state, middleware);

  if (!organization) {
    return <LoadingScreen />;
  }

  return (
    <OrganizationShowPage
      organizationProductsCount={organizationProductsCount}
      organization={organization}
      info={info}
      onRedirect={onRedirect}
      isMenuOpen={isMenuOpen}
      onMenuOpen={onMenuOpen}
      onEditOrganization={onEditOrganization}
    />
  );
};
