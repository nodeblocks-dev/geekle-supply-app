import React from 'react';

import {ManageProduct} from '../../components/ManageProduct';
import {routes} from '../../routes';
import {AppMiddleware, AppState, Toast, UpdateState} from '../../types/common';
import {useProductCreatePage} from './hook';

export type ProductCreatePageContainerProps = {
  state: AppState;
  middleware: AppMiddleware;
  updateState: UpdateState;
  toast: Toast;
};

export const ProductCreatePageContainer: React.FC<ProductCreatePageContainerProps> = ({
  state,
  middleware,
  toast,
  updateState,
}) => {
  const createProductPage = useProductCreatePage(state, middleware, updateState, toast);

  if (createProductPage.type === 'render') {
    return (
      <ManageProduct
        categories={createProductPage.data.categories}
        attributes={createProductPage.data.attributes}
        onSubmit={createProductPage.data.onCreate}
        onUploadAttachment={createProductPage.data.onUploadAttachment}
        onDeleteAttachment={createProductPage.data.onDeleteAttachment}
        onRejectAttachment={createProductPage.data.onRejectAttachment}
      />
    );
  }
  middleware.redirect(routes.errorPage('notFound'));
  return null;
};
