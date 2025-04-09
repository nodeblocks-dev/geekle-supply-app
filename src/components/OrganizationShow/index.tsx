import './styles.css';

import {type api} from '@basaldev/blocks-frontend-sdk';
import {ViewOrganization} from '@nodeblocks/frontend-view-organization-block';

import {organizationDemandUrl} from '../../routes';
import {OrganizationCustomFields} from '../../types/organization';
import {AsideBar} from '../../ui-kit/AsideBar';
import {HeaderBlock, OrganizationLogoBlock, OrganizationNameBlock} from './blocks';

export type OrganizationShowPageProps = {
  organizationProductsCount: number;
  organization: api.OrganizationResponse<OrganizationCustomFields>;
  onRedirect: (url: string) => void;
  isMenuOpen: boolean;
  onMenuOpen: (isOpen: boolean) => void;
  info: {
    key: string;
    value: string;
  }[];
  onEditOrganization: () => void;
};

export const OrganizationShowPage = ({
  organization,
  isMenuOpen,
  onMenuOpen,
  info,
  onEditOrganization,
}: OrganizationShowPageProps) => {
  const onViewOrganization = () => {
    if (!organization.id) return;
    window.open(organizationDemandUrl(organization.id), '_blank');
  };

  const headerBlock = <HeaderBlock onViewOrganization={onViewOrganization} onEditOrganization={onEditOrganization} />;

  return (
    <div className="view-organization-wrapper">
      <AsideBar isMenuOpen={isMenuOpen} onMenuOpen={onMenuOpen} />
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
                name: <OrganizationNameBlock name={organization.name} iconUri={organization.logoImageUri} />,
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
