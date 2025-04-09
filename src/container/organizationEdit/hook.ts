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
  if (state.currentPage === 'launch_screen') {
    return {
      type: 'render',
      data: {
        organization: {},
        onUpdate: async () => false,
        onUploadAttachment: async () => ({url: '', id: ''}),
        onDeleteAttachment: async () => false,
        onRedirect: () => middleware.redirect(routes.products),
      },
    };
  }
  if (!state.sessionState?.tenantId) {
    return {
      type: 'redirect',
      url: routes.products,
    };
  }
  if (!state.organization) {
    return {
      type: 'render',
      data: {
        organization: {},
        onUpdate: async () => false,
        onUploadAttachment: async () => ({url: '', id: ''}),
        onDeleteAttachment: async () => false,
        onRedirect: () => middleware.redirect(routes.products),
      },
    };
  }

  const onUpdate = async (data: CustomOrganization) => {
    if (!state.organization?.id) {
      toast.error(getErrorMessage(state.errors));
      return false;
    }
    const result = await middleware.onUpdateOrganization({
      orgId: state.organization.id,
      payload: data,
    });
    if (result.ok) return true;
    toast.error(getErrorMessage([result.error]));
    return false;
  };

  const onUploadAttachment = async (file: File[]) => {
    if (!state.sessionState?.tenantId) {
      return undefined;
    }
    const mainFile = file[0];
    const res = await middleware.onCreateProductAttachment(state.sessionState.tenantId, mainFile);
    if (!res.ok) {
      //todo: fix error output
      toast.error(getErrorMessage([res.error]));
      return undefined;
    }
    toast.success('success upload attachment');
    //todo: fix return type of the api
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    //@ts-ignore
    return {url: res.value.url, id: res?.value?.id};
  };

  const onDeleteAttachment = async (): Promise<boolean> => {
    if (!state.sessionState?.tenantId || !state.productAttachment?.id) {
      return false;
    }
    const res = await middleware.onDeleteProductAttachment(state.sessionState.tenantId, state.productAttachment.id);
    if (!res.ok) {
      toast.error(getErrorMessage([res.error]));
      return false;
    }
    return true;
  };

  const {
    id,
    name,
    iconImageUri,
    logoImageUri,
    postalCode,
    addressLine1: prefecture,
    addressLine2: city,
    addressLine3: townAddress,
    customFields,
    phoneNumber,
    size,
    url,
    description,
  } = state.organization;
  const {
    capital_range: capitalRange,
    industry,
    industry_category: industryCategory,
    representative_person_name: representativePersonName,
    organization_summary: organizationSummary,
    establishment_date: establishmentDate,
  } = customFields || {};

  return {
    type: 'render',
    data: {
      organization: {
        id,
        name,
        iconImageUri,
        logoImageUri,
        postalCode,
        prefecture,
        city,
        townAddress,
        phoneNumber,
        capitalRange,
        size,
        industry,
        industryCategory,
        url,
        description,
        organizationSummary,
        representativePersonName,
        establishmentDate: establishmentDate ? new Date(establishmentDate).toISOString().split('T')[0] : '',
      },
      onUpdate,
      onUploadAttachment,
      onDeleteAttachment,
      onRedirect: () => middleware.redirect(routes.products),
    },
  };
};
