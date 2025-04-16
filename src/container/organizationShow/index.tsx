import {OrganizationShowPage} from '../../components/OrganizationShow';
import {AppMiddleware, AppState} from '../../types/common';
import {LoadingScreen} from '../../ui-kit/LoadingScreen';
import {useOrganizationShowPage} from './hook';

export type OrganizationShowPageContainerProps = {
  state: AppState;
  middleware: AppMiddleware;
};

export const OrganizationShowPageContainer = ({state, middleware}: OrganizationShowPageContainerProps) => {
  const {
    data: {organization, organizationProductsCount, onRedirect, isMenuOpen, onMenuOpen, onEditOrganization},
  } = useOrganizationShowPage(state, middleware);

  if (!organization) {
    return <LoadingScreen />;
  }

  return (
    <OrganizationShowPage
      organizationProductsCount={organizationProductsCount}
      organization={organization}
      onRedirect={onRedirect}
      isMenuOpen={isMenuOpen}
      onMenuOpen={onMenuOpen}
      onEditOrganization={onEditOrganization}
    />
  );
};
