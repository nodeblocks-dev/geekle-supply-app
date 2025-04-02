import {AcceptInvitationPage} from '../../components/AcceptInvitation';
import {AppMiddleware, AppState, Toast, UpdateState} from '../../types/common';
import {Routes} from '../../types/common';
import {getErrorMessage} from '../../utils/common';
import {useAcceptInvitationPage} from './hook';

export const AcceptInvitationPageContainer = (
  state: AppState,
  middleware: AppMiddleware,
  routes: Routes,
  updateState: UpdateState,
  toast: Toast,
) => {
  const acceptInvitationPage = useAcceptInvitationPage(state, middleware, routes, updateState);

  if (acceptInvitationPage.type === 'render') {
    return (
      <AcceptInvitationPage
        email={acceptInvitationPage.data.email}
        onAcceptInvitation={acceptInvitationPage.data.onAcceptInvitation}
        error={getErrorMessage(state.errors)}
      />
    );
  }
  toast.error(getErrorMessage(state.errors));
  middleware.redirect(routes.notFound);
};
