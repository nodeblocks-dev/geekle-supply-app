import './styles.css';

import {type api} from '@basaldev/blocks-frontend-sdk';
import {ViewOrganization} from '@nodeblocks/frontend-view-organization-block';

import {NoIconUrl} from '../../constants';
import {externalRoutes, routes} from '../../routes';
import {OrganizationCustomFields} from '../../types/organization';
import {AsideBar} from '../../ui-kit/AsideBar';
import {formatDateWithKangi} from '../../utils/dateFormatter';
import {formatCapitalRange} from '../../utils/textFormatter';
import {HeaderBlock, OrganizationLogoBlock, OrganizationNameBlock} from './blocks';

export type OrganizationShowPageProps = {
  organizationProductsCount: number;
  organization: api.OrganizationResponse<OrganizationCustomFields>;
  onRedirect: (url: string) => void;
  isMenuOpen: boolean;
  onMenuOpen: (isOpen: boolean) => void;
  onEditOrganization: () => void;
};

export const OrganizationShowPage = ({
  organization,
  isMenuOpen,
  onMenuOpen,
  onEditOrganization,
}: OrganizationShowPageProps) => {
  const onViewOrganization = () => {
    if (!organization.id) return;
    window.open(externalRoutes.organizationDemandUrl(organization.id), '_blank');
  };

  const headerBlock = <HeaderBlock onViewOrganization={onViewOrganization} onEditOrganization={onEditOrganization} />;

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
      value: organization.description || '-',
    },
    {
      key: '事業内容',
      value: organization.customFields?.organization_summary || '-',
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

  return (
    <div className="view-organization-wrapper">
      <AsideBar isMenuOpen={isMenuOpen} onMenuOpen={onMenuOpen} currentPath={routes.myOrganization} />
      <div className="view-organization-page-container">
        <ViewOrganization
          gap="6XS"
          blockOrder={['header', 'logo', 'name', 'corporateInformation']}
          defaultTagIcon={'hide_source'}
        >
          {({defaultBlocks, blockOrder}) => {
            //todo: fix type
            // eslint-disable-next-line @typescript-eslint/ban-ts-comment
            //@ts-ignore
            const defaultInfoBlock = defaultBlocks.corporateInformation;
            const corporateInformation = defaultInfoBlock
              ? {
                  ...defaultInfoBlock,
                  props: {
                    ...defaultInfoBlock.props,
                    data: info,
                    icon: '',
                    label: '',
                  },
                }
              : {};

            return {
              blocks: {
                ...defaultBlocks,
                header: headerBlock,
                logo: <OrganizationLogoBlock logoUri={organization.logoImageUri} />,
                name: (
                  <OrganizationNameBlock name={organization.name} iconUri={organization.iconImageUri || NoIconUrl} />
                ),
                corporateInformation,
              },
              blockOrder,
            };
          }}
        </ViewOrganization>
      </div>
    </div>
  );
};
