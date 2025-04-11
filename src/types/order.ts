import {api} from '@basaldev/blocks-frontend-sdk';

import {OrganizationCustomFields} from './organization';
import {ProductCustomFields} from './product';
import {UserCustomFields} from './user';

export type OrderCustomFields = {
  demand_user_info: UserCustomFields;
};

export type CustomOrder = Omit<api.Order<OrderCustomFields, UserCustomFields, ProductCustomFields>, 'organization'> & {
  organization: api.OrganizationResponse<OrganizationCustomFields>;
};

export type OrdersListTabs = 'accepted' | 'canceled' | 'pending' | 'processing';

export enum OrderStatus {
  PENDING = 'PENDING',
  ACCEPTED = 'ACCEPTED',
  CLOSED = 'CLOSED',
  PROCESSING = 'PROCESSING',
  CANCELED = 'CANCELED',
}

export type OrderAction = (id: string, organizationId: string, userName: string) => void;
