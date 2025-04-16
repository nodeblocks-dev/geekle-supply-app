import React from 'react';

import {ProductPage} from '../../components/ProductPage';
import {useManageProductStatus} from '../../hooks/product';
import {routes} from '../../routes';
import {AppMiddleware, AppState, Toast, UpdateState} from '../../types/common';
import {LoadingScreen} from '../../ui-kit/LoadingScreen';
import {ManagePublishModal} from '../../ui-kit/ManagePublishModal';
import {useProductPage} from './hook';

export type ProductPageContainerProps = {
  state: AppState;
  middleware: AppMiddleware;
  updateState: UpdateState;
  toast: Toast;
};

export const ProductPageContainer: React.FC<ProductPageContainerProps> = ({state, middleware, updateState, toast}) => {
  const productPage = useProductPage(state, middleware);

  const {
    onProductUnarchive,
    onProductPrivate,
    onProductPublic,
    onProductArchive,
    onProductSchedule,
    onSubmitModal,
    onCloseModal,
    modal,
  } = useManageProductStatus(state, middleware, updateState, toast);

  if (productPage.type === 'render') {
    if (!productPage.data.product?.id) {
      return <LoadingScreen />;
    }

    const product =
      state.product?.id === modal?.id ? state.product : state.products?.find(product => product.id === modal?.id);

    return (
      <React.Fragment>
        {modal && product && (
          <ManagePublishModal product={product} status={modal.type} onClose={onCloseModal} onSubmit={onSubmitModal} />
        )}
        <ProductPage
          product={productPage.data.product}
          onRedirectToProductPage={productPage.data.onRedirectToProductPage}
          onRedirectToProductUpdatePage={productPage.data.onRedirectToProductUpdatePage}
          onProductUnarchive={onProductUnarchive}
          onProductPrivate={onProductPrivate}
          onProductPublic={onProductPublic}
          onProductArchive={onProductArchive}
          onProductSchedule={onProductSchedule}
        />
      </React.Fragment>
    );
  }
  middleware.redirect(routes.errorPage('notFound'));
  return null;
};
