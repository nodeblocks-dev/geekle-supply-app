import {api} from '@basaldev/blocks-frontend-sdk';
import {Middleware, State} from '@nodeblocks/matching-app-domain/dist/types';

import {OrderCustomFields} from './order';
import {OrganizationCustomFields} from './organization';
import {ProductCustomFields} from './product';
import {UserCustomFields} from './user';

export type TopicCustomFields = {
  order_id?: string;
  organization_id?: string;
};

export type Category = api.CategoryResponse;
export type Attribute = api.AttributeResponse;
export type Topic = api.TopicResponse<TopicCustomFields>;
export type Message = api.MessageResponse;

export type ErrorMessage = {
  code: string;
  message: string;
};

export type Pagination = {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};
export type AppMiddleware = Middleware<
  OrderCustomFields,
  OrganizationCustomFields,
  ProductCustomFields,
  TopicCustomFields,
  UserCustomFields
>;

export type Toast = {
  success: (message: string) => void;
  error: (message: string) => void;
};

export type AppState = State<
  OrderCustomFields,
  OrganizationCustomFields,
  ProductCustomFields,
  TopicCustomFields,
  UserCustomFields
>;

export type UpdateState = (
  property: keyof State<
    OrderCustomFields,
    OrganizationCustomFields,
    ProductCustomFields,
    TopicCustomFields,
    UserCustomFields
  >,
  value: State<
    OrderCustomFields,
    OrganizationCustomFields,
    ProductCustomFields,
    TopicCustomFields,
    UserCustomFields
  >[typeof property],
) => void;
