import {routes} from '../../routes';
import {AppMiddleware, AppState} from '../../types/common';
import {PublicationStatusTabs} from '../../types/product';
import {getTotalPages} from '../../utils/common';
import {ResultRender} from '../types';
import {OrganizationApplicationsListResultData} from './types';

export const useProductsPage = (
  state: AppState,
  middleware: AppMiddleware,
): ResultRender<OrganizationApplicationsListResultData> => {
  const searchParams = new URLSearchParams(window.location.search);
  const page = searchParams.get('page') ? Number(searchParams.get('page')) : 1;
  const tab = (searchParams.get('tab') as PublicationStatusTabs) || 'published';

  const onTabChange = (tab: string) => {
    middleware.redirect(`${routes.products}?tab=${tab}`);
  };

  const onRowClick = (id: string) => {
    middleware.redirect(`${routes.products}/${id}`);
  };

  return {
    type: 'render',
    data: {
      tab,
      onTabChange,
      onRowClick,
      isLoading: state.isLoading,
      products: state.products || [],
      isMenuOpen: state.isMenuOpen,
      onMenuOpen: middleware.onActionToggleMenu,
      pagination: {
        currentPage: page,
        totalPages: getTotalPages(state.pagination?.products?.total || 0, state.pageSize?.productsList || 0),
        onPageChange: (page: number) => middleware.redirect(`${routes.products}?page=${page}&tab=${tab}`),
      },
    },
  };
};
