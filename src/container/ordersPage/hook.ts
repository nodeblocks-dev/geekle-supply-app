import {routes} from '../../routes';
import {AppMiddleware, AppState} from '../../types/common';
import {OrdersListTabs} from '../../types/order';
import {getTotalPages} from '../../utils/common';
import {ResultRender} from '../types';
import {OrdersPageResultData} from './types';

export const useOrdersPage = (state: AppState, middleware: AppMiddleware): ResultRender<OrdersPageResultData> => {
  const searchParams = new URLSearchParams(window.location.search);
  const page = searchParams.get('page') ? Number(searchParams.get('page')) : 1;
  const tab = (searchParams.get('tab') as OrdersListTabs) || 'pending';

  const onTabChange = (tab: string) => {
    middleware.redirect(`${routes.applications}?tab=${tab}`);
  };

  const onRowClick = (id: string) => {
    middleware.redirect(`${routes.applications}/${id}`);
  };

  return {
    type: 'render',
    data: {
      tab,
      onTabChange,
      onRowClick,
      isLoading: state.isLoading,
      applications: state.ordersList || [],
      isMenuOpen: state.isMenuOpen,
      onMenuOpen: middleware.onActionToggleMenu,
      pagination: {
        currentPage: page,
        totalPages: getTotalPages(state.pagination?.products?.total || 0, state.pageSize?.productsList || 0),
        onPageChange: (page: number) => {
          console.log('page', page);
          middleware.redirect(`${routes.applications}?page=${page}&tab=${tab}`);
        },
      },
    },
  };
};
