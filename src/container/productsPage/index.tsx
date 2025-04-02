import {ProductsList} from '../../components/ProductList';
import {AppMiddleware, AppState} from '../../types/common';
import {Routes} from '../../types/common';
import {useProductsPage} from './hook';

export const ProductsPageContainer = (state: AppState, middleware: AppMiddleware, routes: Routes) => {
  const {
    data: {
      isLoading,
      products,
      isMenuOpen,
      onMenuOpen,
      tab,
      onTabChange,
      onRowClick,
      pagination,
      onProductUnarchive,
      onProductPrivate,
      onProductPublic,
      onProductArchive,
    },
  } = useProductsPage(state, middleware, routes);

  return (
    <ProductsList
      isLoading={isLoading}
      products={products}
      isMenuOpen={isMenuOpen}
      onMenuOpen={onMenuOpen}
      tab={tab}
      onTabChange={onTabChange}
      onRowClick={onRowClick}
      pagination={pagination}
      onProductUnarchive={onProductUnarchive}
      onProductPrivate={onProductPrivate}
      onProductPublic={onProductPublic}
      onProductArchive={onProductArchive}
    />
  );
};
