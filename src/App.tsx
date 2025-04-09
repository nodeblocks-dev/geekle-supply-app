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
import {OrganizationEditPageContainer} from './container/organizationEdit';
import {OrganizationShowPageContainer} from './container/organizationShow';
import {OrganizationUpdatePageContainer} from './container/organizationUpdate';
import {ProductCreatePageContainer} from './container/productCreate';
import {ProductsPageContainer} from './container/productsPage';
import {VerifyEmailSuccessPageContainer} from './container/verifyEmailSuccess';
import {routes} from './routes';
import {AppState} from './types/common';
import type {OrganizationCustomFields} from './types/organization';
import {type ProductCustomFields} from './types/product';
import {UserCustomFields} from './types/user';
import {Footer} from './ui-kit/Footer';
import {LoadingScreen} from './ui-kit/LoadingScreen';
import {NavBar} from './ui-kit/NavBar';
import cx from './utils/cx';

const invertNavBar = [
  'home',
  'supply_product_create',
  'supply_product',
  'user_settings',
  'organization_update',
  'organization_show_supply',
] as const;

type InvertNavBarReturn = Partial<Record<(typeof invertNavBar)[number], {title: string; onClick: () => void}>>;

const invertBackButtonData = (onRedirect: (path: string) => void, state: AppState): InvertNavBarReturn => {
  return {
    supply_product_create: {
      title: '新規求人を作成',
      onClick: () => onRedirect(routes.products),
    },
    supply_product: {
      title: state.product?.name || '',
      onClick: () => onRedirect(routes.products),
    },
    user_settings: {
      title: 'アカウント設定',
      onClick: () => onRedirect(routes.home),
    },
    organization_update: {
      title: '会社情報を編集',
      onClick: () => onRedirect(routes.home),
    },
  };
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
            Page = HomePageContainer(middleware);
            break;
          }
          case 'login': {
            Page = LoginPageContainer(state, middleware);
            break;
          }
          case 'organization_signup': {
            Page = OrganizationSignupPageContainer(middleware, toast);
            break;
          }
          case 'organization_signup_complete': {
            Page = OrganizationSignupCompletePageContainer();
            break;
          }
          case 'reset_password_request': {
            Page = ResetPasswordRequestPageContainer(state, middleware, toast);
            break;
          }
          case 'reset_password_submit': {
            Page = ResetPasswordSubmitPageContainer(state, middleware, toast);
            break;
          }
          case 'reset_password_success': {
            Page = ResetPasswordSuccessPageContainer(middleware);
            break;
          }
          case 'accept_invitation': {
            Page = AcceptInvitationPageContainer(state, middleware, updateState, toast);
            break;
          }
          case 'organization_registration': {
            Page = OrganizationUpdatePageContainer(state, middleware, toast);
            break;
          }
          case 'organization_update': {
            Page = OrganizationEditPageContainer(state, middleware, toast);
            break;
          }
          case 'organization_show_supply': {
            Page = OrganizationShowPageContainer(state, middleware);
            break;
          }
          case 'user_settings': {
            Page = SettingsPageContainer(state, middleware, toast);
            break;
          }
          case 'supply_products_list': {
            Page = ProductsPageContainer(state, middleware);
            break;
          }
          case 'supply_product_create': {
            Page = ProductCreatePageContainer(state, middleware, toast);
            break;
          }
          case 'verify_email_success': {
            Page = VerifyEmailSuccessPageContainer(toast);
            break;
          }
          default:
            Page = <ErrorPage />;
            break;
        }

        const isLoggedIn = middleware.isLoggedIn();
        const invertData = invertBackButtonData(middleware.redirect, state)[
          state.currentPage as (typeof invertNavBar)[number]
        ];
        const backButton =
          invertNavBar.includes(state.currentPage as (typeof invertNavBar)[number]) && invertData
            ? {
                ...invertData,
              }
            : undefined;

        const onLogout = async () => {
          await middleware.onActionLogout();
          middleware.onSuccessLogout(routes.login);
        };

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
              onLogout={onLogout}
            />
            <main
              className={cx(
                'main-container',
                invertNavBar.includes(state.currentPage as (typeof invertNavBar)[number])
                  ? 'main-container-invert'
                  : 'main-container-default',
              )}
            >
              {state.isLoading || (state.currentPage === 'launch_screen' && <LoadingScreen />)}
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
