import {api} from '@basaldev/blocks-frontend-sdk';
import {Middleware, State} from '@nodeblocks/matching-app-domain/dist/types';

import {CustomOrder} from './order';
import {OrganizationCustomFields} from './organization';
import {ProductCustomFields} from './product';
import {UserCustomFields} from './user';

export type Category = api.CategoryResponse;
export type Attribute = api.AttributeResponse;
export type Topic = api.TopicResponse;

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
  CustomOrder,
  OrganizationCustomFields,
  ProductCustomFields,
  unknown,
  UserCustomFields
>;

export type Toast = {
  success: (message: string) => void;
  error: (message: string) => void;
};

export type AppState = State<CustomOrder, OrganizationCustomFields, ProductCustomFields, unknown, UserCustomFields>;

export type UpdateState = (
  property: keyof State<CustomOrder, OrganizationCustomFields, ProductCustomFields, unknown, UserCustomFields>,
  value: State<CustomOrder, OrganizationCustomFields, ProductCustomFields, unknown, UserCustomFields>[typeof property],
) => void;
