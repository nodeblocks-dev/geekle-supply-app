import {Pagination} from '../../types/common';
import {CustomOrder, OrdersListTabs} from '../../types/order';

export type OrdersPageResultData = {
  isLoading: boolean;
  isMenuOpen: boolean;
  applications: CustomOrder[];
  onMenuOpen: (isOpen: boolean) => void;
  tab: OrdersListTabs;
  onTabChange: (tab: string) => void;
  onRowClick: (id: string) => void;
  pagination: Pagination;
};
