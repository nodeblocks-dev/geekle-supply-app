import {OrganizationEditPage} from '../../components/OrganizationEdit';
import {AppMiddleware, AppState, Toast} from '../../types/common';
import {LoadingScreen} from '../../ui-kit/LoadingScreen';
import {useOrganizationUpdatePage} from './hook';

export type OrganizationEditPageContainerProps = {
  state: AppState;
  middleware: AppMiddleware;
  toast: Toast;
};

export const OrganizationEditPageContainer = ({state, middleware, toast}: OrganizationEditPageContainerProps) => {
  const organizationUpdatePage = useOrganizationUpdatePage(state, middleware, toast);

  if (organizationUpdatePage.type === 'render') {
    const organization = organizationUpdatePage.data.organization;
    if (!organization?.id) {
      return <LoadingScreen />;
    }

    return (
      <OrganizationEditPage
        organization={organization}
        onRedirect={organizationUpdatePage.data.onRedirect}
        onUpdate={organizationUpdatePage.data.onUpdate}
        onCreateFile={organizationUpdatePage.data.onCreateFile}
      />
    );
  }

  middleware.redirect(organizationUpdatePage.url);
};
