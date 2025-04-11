import {AppState} from '../../types/common';
import {PageResult} from '../types';
import {OrderPageResultData} from './types';

export const useOrderPage = (state: AppState): PageResult<OrderPageResultData> => {
  const order = state?.order;

  return {
    type: 'render',
    data: {
      order,
      isLoading: state.isLoading,
      attributes: state.attributes || [],
      categories: state.homeCategories || [],
    },
  };
};
