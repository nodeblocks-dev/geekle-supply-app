import React, {useEffect} from 'react';

import {ProductsList} from '../../components/ProductList';
import {successMessages} from '../../constants';
import {useManageProductStatus} from '../../hooks/product';
import {AppMiddleware, AppState, Toast, UpdateState} from '../../types/common';
import {ManagePublishModal} from '../../ui-kit/ManagePublishModal';
import {useProductsPage} from './hook';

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
  const searchParams = new URLSearchParams(window.location.search);
  const isPaid = !!searchParams.get('paid');

  //check if the payment is complete, this url is used for the stripe payment callback
  useEffect(() => {
    if (isPaid) {
      toast.success(successMessages.PAYMENT_COMPLETE);
    }
  }, [isPaid, toast]);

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
