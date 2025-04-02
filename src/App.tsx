import {MatchingAppDomain} from '@nodeblocks/matching-app-domain';
import React from 'react';
import {toast, ToastContainer} from 'react-toastify';

import {ErrorPage} from './components/Error';
import {pageSize} from './constants';
import {serviceEndpoints} from './constants/env';
import {
  AcceptInvitationPageContainer,
  HomePageContainer,
  LoginPageContainer,
  OrganizationSignupCompletePageContainer,
  OrganizationSignupPageContainer,
  ResetPasswordRequestPageContainer,
  ResetPasswordSubmitPageContainer,
  ResetPasswordSuccessPageContainer,
  SettingsPageContainer,
} from './container';
import {OrganizationUpdatePageContainer} from './container/organizationUpdate';
import {ProductsPageContainer} from './container/productsPage';
import {routes} from './routes';
import type {OrganizationCustomFields} from './types/organization';
import {type ProductCustomFields} from './types/product';
import {UserCustomFields} from './types/user';
import {Footer} from './ui-kit/Footer';
import {LoadingScreen} from './ui-kit/LoadingScreen';
import {NavBar} from './ui-kit/NavBar';
import cx from './utils/cx';

const invertNavBar = ['home'] as const;

type InvertNavBarReturn = Partial<Record<(typeof invertNavBar)[number], {title: string; onClick: () => void}>>;

const invertBackButtonData = (onRedirect: (path: string) => void): InvertNavBarReturn => {
  console.log('onRedirect', onRedirect);
  return {};
};

const hideNavLinksPaths = [
  'login',
  'organization_signup',
  'organization_signup_complete',
  'reset_password_submit',
  'reset_password_success',
  'reset_password_request',
];

function App() {
  return (
    <MatchingAppDomain<unknown, OrganizationCustomFields, ProductCustomFields, unknown, UserCustomFields>
      applicationType={['supply']}
      serviceEndpoints={serviceEndpoints.domain}
      logoutRedirectUrl={routes.login}
      notLoggedInRedirect={routes.login}
      loggedInRedirectUrl={routes.products}
      sessionType="local_storage"
      pageSize={pageSize}
    >
      {({state, middleware, updateState}) => {
        if (import.meta.env.DEV) {
          console?.log?.('state', state);
          console?.log?.('middleware', middleware);
        }

        let Page = null;

        switch (state.currentPage) {
          case 'home': {
            Page = HomePageContainer(middleware, routes);
            break;
          }
          case 'login': {
            Page = LoginPageContainer(state, middleware, routes);
            break;
          }
          case 'organization_signup': {
            Page = OrganizationSignupPageContainer(state, middleware, routes, toast);
            break;
          }
          case 'organization_signup_complete': {
            Page = OrganizationSignupCompletePageContainer();
            break;
          }
          case 'reset_password_request': {
            Page = ResetPasswordRequestPageContainer(state, middleware, routes);
            break;
          }
          case 'reset_password_submit': {
            Page = ResetPasswordSubmitPageContainer(state, middleware, routes);
            break;
          }
          case 'reset_password_success': {
            Page = ResetPasswordSuccessPageContainer(middleware, routes);
            break;
          }
          case 'accept_invitation': {
            Page = AcceptInvitationPageContainer(state, middleware, routes, updateState, toast);
            break;
          }
          case 'organization_registration': {
            Page = OrganizationUpdatePageContainer(state, middleware, toast, routes);
            break;
          }
          case 'user_settings': {
            Page = SettingsPageContainer(state, middleware);
            break;
          }
          case 'supply_products_list': {
            Page = ProductsPageContainer(state, middleware, routes);
            break;
          }
          default:
            Page = <ErrorPage />;
            break;
        }

        const isLoggedIn = middleware.isLoggedIn();
        const invertData = invertBackButtonData(middleware.redirect)[
          state.currentPage as (typeof invertNavBar)[number]
        ];
        const backButton =
          invertNavBar.includes(state.currentPage as (typeof invertNavBar)[number]) && invertData
            ? {
                ...invertData,
              }
            : undefined;

        return (
          <React.Fragment>
            <ToastContainer
              position="top-center"
              autoClose={3000}
              hideProgressBar
              newestOnTop={false}
              closeOnClick={true}
              closeButton={false}
              rtl={false}
              pauseOnFocusLoss
              draggable={false}
              pauseOnHover
              icon={false}
              limit={3}
              toastClassName="toast-container"
            />
            <NavBar
              isLoggedIn={isLoggedIn}
              backButton={backButton}
              onRedirect={middleware.redirect}
              isHideLinks={hideNavLinksPaths.includes(state.currentPage)}
              email={state.loggedInUser?.email || ''}
              name={state.loggedInUser?.name || ''}
              onLogout={middleware.onActionLogout}
            />
            <main
              className={cx(
                'main-container',
                invertNavBar.includes(state.currentPage as (typeof invertNavBar)[number])
                  ? 'main-container-invert'
                  : 'main-container-default',
              )}
            >
              {state.isLoading && <LoadingScreen />}
              {Page}
            </main>
            <Footer />
          </React.Fragment>
        );
      }}
    </MatchingAppDomain>
  );
}

export default App;
