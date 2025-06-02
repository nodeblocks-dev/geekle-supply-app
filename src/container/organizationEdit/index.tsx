import {OrganizationEditPage} from '../../components/OrganizationEdit';
import {AppMiddleware, AppState, Toast, UpdateState} from '../../types/common';
import {LoadingScreen} from '../../ui-kit/LoadingScreen';
import {useOrganizationUpdatePage} from './hook';

export type OrganizationEditPageContainerProps = {
  state: AppState;
  middleware: AppMiddleware;
  updateState: UpdateState;
  toast: Toast;
};

export const OrganizationEditPageContainer = ({
  state,
  middleware,
  toast,
  updateState,
}: OrganizationEditPageContainerProps) => {
  const organizationUpdatePage = useOrganizationUpdatePage(state, middleware, updateState, toast);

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
