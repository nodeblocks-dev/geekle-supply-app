import {routes} from '../../routes';
import {AppMiddleware, AppState} from '../../types/common';
import {formatDateWithKangi} from '../../utils/dateFormatter';
import {formatCapitalRange} from '../../utils/textFormatter';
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
        info: [],
        organizationProductsCount: 0,
        onRedirect: () => {},
        isMenuOpen: false,
        onMenuOpen: () => {},
        onEditOrganization: () => {},
      },
    };
  }
  const info = [
    {
      key: '本社所在地',
      value: `${organization.addressLine3 || ''} ${organization.addressLine2 || ''} ${organization.addressLine1 || ''}`,
    },
    {
      key: '代表電話番号',
      value: organization.customFields?.application_user_info?.contact_phone_number || '-',
    },
    {
      key: '資本金',
      value: formatCapitalRange(organization.customFields?.capital_range) || '-',
    },
    {
      key: '従業員数',
      value: `${organization.size || '-'}`,
    },
    {
      key: '業種',
      value: organization.customFields?.industry || '-',
    },
    {
      key: 'ホームページ',
      value: organization.url || '-',
    },
    {
      key: '会社概要',
      value: organization.customFields?.organization_summary || '-',
    },
    {
      key: '事業内容',
      value: organization.description || '-',
    },
    {
      key: '設立',
      value: formatDateWithKangi(organization.customFields?.establishment_date) || '-',
    },
    {
      key: '代表者',
      value: organization.customFields?.representative_person_name || '-',
    },
  ];

  const onEditOrganization = () => {
    if (!state.sessionState?.tenantId) return;
    middleware.redirect(routes.organizationEdit(state.sessionState.tenantId));
  };

  return {
    type: 'render',
    data: {
      organization,
      info,
      onEditOrganization,
      organizationProductsCount: state.organizationProductsCount,
      onRedirect: middleware.redirect,
      isMenuOpen: state.isMenuOpen,
      onMenuOpen: middleware.onActionToggleMenu,
    },
  };
};
