import {Pagination} from '../../types/common';
import {CustomProduct} from '../../types/product';
import {PublicationStatus} from '../../types/product';

export type OrganizationApplicationsListResultData = {
  isLoading: boolean;
  products: CustomProduct[];
  isMenuOpen: boolean;
  onMenuOpen: (isOpen: boolean) => void;
  tab: PublicationStatus;
  onTabChange: (tab: string) => void;
  onRowClick: (id: string) => void;
  pagination: Pagination;
  onProductUnarchive: (id: string) => Promise<void>;
  onProductPrivate: (id: string) => Promise<void>;
  onProductPublic: (id: string) => Promise<void>;
  onProductArchive: (id: string) => Promise<void>;
};
