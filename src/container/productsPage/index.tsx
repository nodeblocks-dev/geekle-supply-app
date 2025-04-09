import React from 'react';

import {ProductsList} from '../../components/ProductList';
import {useManageProductStatus} from '../../hooks/product';
import {AppMiddleware, AppState, Toast, UpdateState} from '../../types/common';
import {ManagePublishModal} from '../../ui-kit/ManagePublishModal';
import {useProductsPage} from './hook';

// Convert to a proper React component with props
type ProductsPageContainerProps = {
  state: AppState;
  middleware: AppMiddleware;
  updateState: UpdateState;
  toast: Toast;
};

export const ProductsPageContainer: React.FC<ProductsPageContainerProps> = ({
  state,
  middleware,
  updateState,
  toast,
}) => {
  const {onProductUnarchive, onProductPrivate, onProductPublic, onProductArchive, onSubmitModal, onCloseModal, modal} =
    useManageProductStatus(state, middleware, updateState, toast);

  const {
    data: {isLoading, products, isMenuOpen, onMenuOpen, tab, onTabChange, onRowClick, pagination},
  } = useProductsPage(state, middleware);

  const product =
    state.product?.id === modal?.id ? state.product : state.products?.find(product => product.id === modal?.id);

  return (
    <React.Fragment>
      {modal && product && (
        <ManagePublishModal product={product} status={modal.type} onClose={onCloseModal} onSubmit={onSubmitModal} />
      )}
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
    </React.Fragment>
  );
};
