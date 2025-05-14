import {Attribute} from '../../types/common';
import {CustomOrder} from '../../types/order';

export type OrderPageResultData = {
  attributes: Attribute[];
  isLoading: boolean;
  order?: CustomOrder;
};
