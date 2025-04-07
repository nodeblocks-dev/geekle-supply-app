import {Pagination} from '../../types/common';
import {CustomProduct} from '../../types/product';
import {PublicationStatusTabs} from '../../types/product';

export type OrganizationApplicationsListResultData = {
  isLoading: boolean;
  products: CustomProduct[];
  isMenuOpen: boolean;
  onMenuOpen: (isOpen: boolean) => void;
  tab: PublicationStatusTabs;
  onTabChange: (tab: string) => void;
  onRowClick: (id: string) => void;
  pagination: Pagination;
};
