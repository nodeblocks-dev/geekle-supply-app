import {Attribute, Category} from '../../types/common';
import {CustomOrder, OrderAction} from '../../types/order';

export type OrderPageResultData = {
  attributes: Attribute[];
  categories: Category[];
  onOrderProcess: OrderAction;
  onOrderAccept: OrderAction;
  onOrderReject: OrderAction;
  onOrderUnprocess: OrderAction;
  order?: CustomOrder;
};
