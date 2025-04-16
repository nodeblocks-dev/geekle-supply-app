import {AppState} from '../../types/common';
import {ResultRender} from '../types';
import {OrderPageResultData} from './types';

export const useOrderPage = (state: AppState): ResultRender<OrderPageResultData> => {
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
