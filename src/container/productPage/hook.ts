import {AppMiddleware, AppState, Toast} from '../../types/common';
import {PageResult} from '../types';
import {ProductPageResultData} from './types';

export const useProductPage = (
  state: AppState,
  middleware: AppMiddleware,
  toast: Toast,
): PageResult<ProductPageResultData> => {
  return {
    type: 'render',
    data: {
      product: state?.product,
    },
  };
};
