import {Middleware, State} from '@nodeblocks/matching-app-domain/dist/types';

import {routes} from '../routes';
import {OrganizationCustomFields} from './organization';
import {ProductCustomFields} from './product';
import {UserCustomFields} from './user';

export type ErrorMessage = {
  code: string;
  message: string;
};

export type RouteKeys = keyof typeof routes;
export type Routes = Record<RouteKeys, string>;

export type Pagination = {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};
export type AppMiddleware = Middleware<
  unknown,
  OrganizationCustomFields,
  ProductCustomFields,
  unknown,
  UserCustomFields
>;

export type Toast = {
  success: (message: string) => void;
  error: (message: string) => void;
};

export type AppState = State<unknown, OrganizationCustomFields, ProductCustomFields, unknown, UserCustomFields>;

export type UpdateState = (
  property: keyof State<unknown, OrganizationCustomFields, ProductCustomFields, unknown, UserCustomFields>,
  value: State<unknown, OrganizationCustomFields, ProductCustomFields, unknown, UserCustomFields>[typeof property],
) => void;
