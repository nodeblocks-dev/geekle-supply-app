import React from 'react';

import {ManageProduct} from '../../components/ManageProduct';
import {routes} from '../../routes';
import {AppMiddleware, AppState, Toast, UpdateState} from '../../types/common';
import {LoadingScreen} from '../../ui-kit/LoadingScreen';
import {useProductUpdatePage} from './hook';

export type ProductUpdatePageContainerProps = {
  state: AppState;
  middleware: AppMiddleware;
  toast: Toast;
  updateState: UpdateState;
};

export const ProductUpdatePageContainer: React.FC<ProductUpdatePageContainerProps> = ({
  state,
  middleware,
  toast,
  updateState,
}) => {
  const updateProductPage = useProductUpdatePage(state, middleware, updateState, toast);

  if (updateProductPage.type === 'render' && !updateProductPage.data.product) {
    return <LoadingScreen />;
  }

  if (updateProductPage.type === 'render') {
    return (
      <ManageProduct
        product={updateProductPage.data.product}
        categories={updateProductPage.data.categories}
        attributes={updateProductPage.data.attributes}
        onSubmit={updateProductPage.data.onUpdate}
        onUploadAttachment={updateProductPage.data.onUploadAttachment}
        onDeleteAttachment={updateProductPage.data.onDeleteAttachment}
        onRejectAttachment={updateProductPage.data.onRejectAttachment}
      />
    );
  }
  middleware.redirect(routes.errorPage('notFound'));

  return null;
};
