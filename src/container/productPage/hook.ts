import {externalRoutes} from '../../routes';
import {AppState} from '../../types/common';
import {PageResult} from '../types';
import {ProductPageResultData} from './types';

export const useProductPage = (state: AppState): PageResult<ProductPageResultData> => {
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
    },
  };
};
