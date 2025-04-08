import {externalRoutes, routes} from '../../routes';
import {AppMiddleware, AppState} from '../../types/common';
import {PageResult} from '../types';
import {ProductPageResultData} from './types';

export const useProductPage = (state: AppState, middleware: AppMiddleware): PageResult<ProductPageResultData> => {
  return {
    type: 'render',
    data: {
      product: state?.product,
      onRedirectToProductPage: () => {
        if (!state?.product?.id) {
          return;
        }
        window.open(externalRoutes.productById(state?.product?.id), '_blank');
      },
      onRedirectToProductUpdatePage: () => {
        if (!state?.product?.id) {
          return;
        }
        middleware.redirect(routes.productUpdate(state?.product?.id));
      },
    },
  };
};
