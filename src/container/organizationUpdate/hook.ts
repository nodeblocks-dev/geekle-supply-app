import {routes} from '../../routes';
import {AppMiddleware, AppState, Toast} from '../../types/common';
import {CustomOrganization} from '../../types/organization';
import {getErrorMessage} from '../../utils/common';
import {PageResult} from '../types';
import {OrganizationUpdatePageResultData} from './types';

export const useOrganizationUpdatePage = (
  state: AppState,
  middleware: AppMiddleware,
  toast: Toast,
): PageResult<OrganizationUpdatePageResultData> => {
  const onUpdate = async (data: CustomOrganization) => {
    if (!state.organization?.id) {
      toast.error(getErrorMessage(state.errors));
      return false;
    }
    const result = await middleware.onUpdateOrganization({
      orgId: state.organization.id,
      payload: {
        ...data,
        customFields: {
          ...data.customFields,
          company_registration_form_completed: true,
        },
      },
    });
    if (result.ok) return true;
    toast.error(getErrorMessage([result.error]));
    return false;
  };

  return {
    type: 'render',
    data: {
      onUpdate,
      onRedirect: () => middleware.redirect(routes.products),
      companyName: state.organization?.name || '',
    },
  };
};
