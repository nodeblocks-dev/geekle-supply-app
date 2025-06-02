import React from 'react';

import {ManageProduct} from '../../components/ManageProduct';
import {routes} from '../../routes';
import {AppMiddleware, AppState, Toast, UpdateState} from '../../types/common';
import {LoadingScreen} from '../../ui-kit/LoadingScreen';
import {useManageProductPage} from './hook';

export type ProductManagePageContainerProps = {
  state: AppState;
  middleware: AppMiddleware;
  updateState: UpdateState;
  toast: Toast;
  isUpdate?: boolean;
};

export const ProductManagePageContainer: React.FC<ProductManagePageContainerProps> = ({
  state,
  middleware,
  toast,
  updateState,
  isUpdate,
}) => {
  const createProductPage = useManageProductPage(state, middleware, updateState, toast, isUpdate);

  if (isUpdate && !createProductPage.data.configData?.id) {
    return <LoadingScreen />;
  }

  if (createProductPage.type === 'render') {
    return <ManageProduct {...createProductPage.data} />;
  }
  middleware.redirect(routes.errorPage('notFound'));
  return null;
};
