import {CustomOrganization} from '../../types/organization';

export type OrganizationShowResultData = {
  organizationProductsCount: number;
  onRedirect: (url: string) => void;
  isMenuOpen: boolean;
  onMenuOpen: (isOpen: boolean) => void;
  onEditOrganization: () => void;
  info: {
    key: string;
    value: string;
  }[];
  organization?: CustomOrganization;
};
