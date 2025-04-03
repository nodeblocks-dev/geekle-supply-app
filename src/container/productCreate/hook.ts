import {AppMiddleware, AppState, UpdateState} from '../../types/common';
import {CustomProduct} from '../../types/product';
import {PageResult} from '../types';
import {ProductCreatePageResultData} from './types';

export const useProductCreatePage = (
  state: AppState,
  middleware: AppMiddleware,
  updateState: UpdateState,
): PageResult<ProductCreatePageResultData> => {
  return {
    type: 'render',
    data: {
      onCreate: async (product: CustomProduct) => {
        console.log('onCreate', product);
      },
      categories: state?.categories || [],
    },
  };
};
