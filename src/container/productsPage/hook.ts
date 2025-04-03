import {routes} from '../../routes';
import {AppMiddleware, AppState} from '../../types/common';
import {PublicationStatus} from '../../types/product';
import {getTotalPages} from '../../utils/common';
import {ResultRender} from '../types';
import {OrganizationApplicationsListResultData} from './types';

export const useProductsPage = (
  state: AppState,
  middleware: AppMiddleware,
): ResultRender<OrganizationApplicationsListResultData> => {
  const searchParams = new URLSearchParams(window.location.search);
  const page = searchParams.get('page') ? Number(searchParams.get('page')) : 1;
  const tab = (searchParams.get('tab') as PublicationStatus) || 'published';

  const onTabChange = (tab: string) => {
    console.log('onTabChange ->>>>>>>>', tab);
    middleware.redirect(`${routes.products}?tab=${tab}`);
  };

  const onRowClick = (id: string) => {
    middleware.redirect(`${routes.products}/${id}`);
  };

  const onProductUnarchive = async (id: string) => {
    await middleware.onUpdateProduct(id, {
      publication: {
        status: 'ACTIVE',
      },
    });
  };
  const onProductPrivate = async (id: string) => {
    await middleware.onUpdateProduct(id, {
      publication: {
        status: 'DRAFT',
      },
    });
  };
  const onProductPublic = async (id: string) => {
    await middleware.onUpdateProduct(id, {
      publication: {
        status: 'ACTIVE',
      },
    });
  };
  const onProductArchive = async (id: string) => {
    await middleware.onUpdateProduct(id, {
      publication: {
        status: 'ARCHIVED',
      },
    });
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
      onProductUnarchive,
      onProductPrivate,
      onProductPublic,
      onProductArchive,
      pagination: {
        currentPage: page,
        totalPages: getTotalPages(state.pagination?.products?.total || 0, state.pageSize?.productsList || 0),
        onPageChange: (page: number) => {
          console.log('onPageChange ->>>>>>>>', page);
          middleware.redirect(`${routes.products}?page=${page}&tab=${tab}`);
        },
      },
    },
  };
};
