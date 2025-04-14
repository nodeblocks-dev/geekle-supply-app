import {Attribute, Category} from '../../types/common';
import {CustomOrder} from '../../types/order';

export type OrderPageResultData = {
  attributes: Attribute[];
  categories: Category[];
  isLoading: boolean;
  order?: CustomOrder;
};
