import {routes} from '../../routes';
import {AppMiddleware, AppState} from '../../types/common';
import {ResultRender} from '../types';
import {OrganizationShowResultData} from './types';

export const useOrganizationShowPage = (
  state: AppState,
  middleware: AppMiddleware,
): ResultRender<OrganizationShowResultData> => {
  const organization = state.organization;
  if (!organization) {
    return {
      type: 'render',
      data: {
        organizationProductsCount: 0,
        onRedirect: () => {},
        isMenuOpen: false,
        onMenuOpen: () => {},
        onEditOrganization: () => {},
      },
    };
  }

  const onEditOrganization = () => {
    if (!state.sessionState?.tenantId) return;
    middleware.redirect(routes.organizationEdit(state.sessionState.tenantId));
  };

  return {
    type: 'render',
    data: {
      organization,
      onEditOrganization,
      organizationProductsCount: state.organizationProductsCount,
      onRedirect: middleware.redirect,
      isMenuOpen: state.isMenuOpen,
      onMenuOpen: middleware.onActionToggleMenu,
    },
  };
};
