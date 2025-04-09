import {api} from '@basaldev/blocks-frontend-sdk';

import {OrganizationCustomFields} from './organization';
import {ProductCustomFields} from './product';
import {UserCustomFields} from './user';

export type CustomOrder = Omit<api.Order<unknown, UserCustomFields, ProductCustomFields>, 'organization'> & {
  organization: api.OrganizationResponse<OrganizationCustomFields>;
};

export type OrdersListTabs = 'accepted' | 'closed' | 'pending' | 'processing';
