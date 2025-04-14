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
  payment: '/settings/payment',
  logout: '/logout',
  settingsVerifyChangeEmailSuccess: '/settings/verify-change-email-success/:verifyChangeEmailToken',
  myOrganization: '/my-organization',
  jobApplications: '/job-applications',

  productById: (productId: string) => `/products/${productId}`,
  productUpdate: (productId: string) => `/products/${productId}/update`,
  organizationEdit: (organizationId: string) => `/organization/${organizationId}/edit`,
  applicationById: (applicationId: string) => `/job-applications/${applicationId}`,
  chatByTopicId: (topicId: string) => `/messages?topicId=${topicId}`,
} as const;

export const externalRoutes = {
  productById: (productId: string) => `${serviceEndpoints.additionalServices.demand}/positions/${productId}`,
  organizationDemandUrl: (id: string) => `${serviceEndpoints.additionalServices.demand}/organization/${id}`,
} as const;
