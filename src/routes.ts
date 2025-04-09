import {serviceEndpoints} from './constants/env';

export const routes = {
  home: '/home',
  login: '/login',
  signUp: '/organization/sign-up',
  signUpComplete: '/organization/sign-up-complete',
  signUpOrganization: '/organization/registration',
  resetPasswordRequest: '/reset-password-request',
  resetPasswordSuccess: '/reset-password-success',
  applications: '/job-applications',
  products: '/products',
  productCreate: '/products/create',
  organizations: '/organizations',
  users: '/users',
  notFound: '/not-found',
  members: '/members',
  settings: '/settings',
  logout: '/logout',
  settingsVerifyChangeEmailSuccess: '/settings/verify-change-email-success/:verifyChangeEmailToken',
  myOrganization: '/my-organization',

  productById: (productId: string) => `/products/${productId}`,
  productUpdate: (productId: string) => `/products/${productId}/update`,
  organizationEdit: (organizationId: string) => `/organization/${organizationId}/edit`,
} as const;

export function organizationDemandUrl(id: string) {
  return `${serviceEndpoints.additionalServices.demand}/organization/${id}`;
}
export const externalRoutes = {
  productById: (productId: string) => `${serviceEndpoints.additionalServices.demand}/positions/${productId}`,
} as const;
