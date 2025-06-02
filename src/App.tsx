import {MatchingAppDomain} from '@nodeblocks/matching-app-domain';
import React from 'react';
import {toast, ToastContainer} from 'react-toastify';

import {pageSize, successMessages} from './constants';
import {serviceEndpoints} from './constants/env';
import {
  AcceptInvitationPageContainer,
  Effects,
  ErrorPage,
  HomePageContainer,
  LoginPageContainer,
  MessagesPageContainer,
  OrderPageContainer,
  OrdersPageContainer,
  OrganizationEditPageContainer,
  OrganizationShowPageContainer,
  OrganizationSignupCompletePageContainer,
  OrganizationSignupPageContainer,
  OrganizationUpdatePageContainer,
  PaymentPageContainer,
  ProductManagePageContainer,
  ProductPageContainer,
  ProductsPageContainer,
  ResetPasswordRequestPageContainer,
  ResetPasswordSubmitPageContainer,
  ResetPasswordSuccessPageContainer,
  SettingsPageContainer,
  VerifyEmailSuccessPageContainer,
} from './container';
import {routes} from './routes';
import {type AppMiddleware, type AppState, type TopicCustomFields, type UpdateState} from './types/common';
import {type OrderCustomFields} from './types/order';
import {type OrganizationCustomFields} from './types/organization';
import {type ProductCustomFields} from './types/product';
import {UserCustomFields} from './types/user';
import {Footer} from './ui-kit/Footer';
import {LoadingScreen} from './ui-kit/LoadingScreen';
import {NavBar} from './ui-kit/NavBar';
import {WarningModal} from './ui-kit/WarningModal';
import cx from './utils/cx';

const invertNavBar = [
  'home',
  'supply_product_create',
  'supply_product',
  'user_settings',
  'organization_update',
  'organization_show_supply',
  'supply_product_update',
  'user_settings',
  'order_by_id',
] as const;

const disableLogout = ['login'] as const;

const showFooter = ['home'] as const;

type InvertNavBarReturn = Partial<
  Record<
    (typeof invertNavBar)[number],
    {title: string; onClick: () => void; onModalClose?: () => void; onModalSubmit?: () => void}
  >
>;

type InvertBackButtonDataProps = {
  onRedirect: (path: string) => void;
  state: AppState;
  middleware: AppMiddleware;
  updateState: UpdateState;
};

const invertBackButtonData = ({
  onRedirect,
  state,
  middleware,
  updateState,
}: InvertBackButtonDataProps): InvertNavBarReturn => {
  //isFormChanged needed to prevent modal show when no data changed
  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  //@ts-ignore
  const isChanged = state.isFormChanged;

  return {
    supply_product_create: {
      title: '新規求人を作成',
      onClick: () => {
        if (isChanged) {
          middleware.onActionToggleMenu(true);
          return;
        }
        onRedirect(routes.products);
      },
      onModalClose: () => {
        middleware.onActionToggleMenu(false);
      },
      onModalSubmit: () => {
        onRedirect(routes.products);
        middleware.onActionToggleMenu(false);
      },
    },
    supply_product_update: {
      title: state.product?.name || '',
      onClick: () => {
        if (isChanged) {
          middleware.onActionToggleMenu(true);
          return;
        }
        onRedirect(routes.products);
      },
      onModalClose: () => {
        middleware.onActionToggleMenu(false);
      },
      onModalSubmit: () => {
        onRedirect(routes.products);
        middleware.onActionToggleMenu(false);
      },
    },
    supply_product: {
      title: state.product?.name || '',
      onClick: () => {
        updateState('products', []);
        onRedirect(routes.products);
      },
    },
    user_settings: {
      title: 'アカウント設定',
      onClick: () => onRedirect(routes.home),
    },
    organization_update: {
      title: '会社情報を編集',
      onClick: () => {
        if (isChanged) {
          middleware.onActionToggleMenu(true);
          return;
        }
        onRedirect(routes.myOrganization);
      },
      onModalClose: () => {
        middleware.onActionToggleMenu(false);
      },
      onModalSubmit: () => {
        onRedirect(routes.myOrganization);
        middleware.onActionToggleMenu(false);
      },
    },
    order_by_id: {
      title: state.order?.customer?.name || '',
      onClick: () => onRedirect(routes.applications),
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
    <MatchingAppDomain<
      OrderCustomFields,
      OrganizationCustomFields,
      ProductCustomFields,
      TopicCustomFields,
      UserCustomFields
    >
      applicationType={['supply']}
      serviceEndpoints={serviceEndpoints.domain}
      logoutRedirectUrl={routes.login}
      notLoggedInRedirect={routes.login}
      loggedInRedirectUrl={routes.products}
      needsPaymentSetupRedirect={routes.payment}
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
            Page = <HomePageContainer middleware={middleware} />;
            break;
          }
          case 'login': {
            Page = <LoginPageContainer state={state} middleware={middleware} toast={toast} />;
            break;
          }
          case 'organization_signup': {
            Page = <OrganizationSignupPageContainer middleware={middleware} toast={toast} />;
            break;
          }
          case 'organization_signup_complete': {
            Page = <OrganizationSignupCompletePageContainer />;
            break;
          }
          case 'reset_password_request': {
            Page = <ResetPasswordRequestPageContainer middleware={middleware} toast={toast} />;
            break;
          }
          case 'reset_password_submit': {
            Page = <ResetPasswordSubmitPageContainer state={state} middleware={middleware} toast={toast} />;
            break;
          }
          case 'reset_password_success': {
            Page = <ResetPasswordSuccessPageContainer middleware={middleware} />;
            break;
          }
          case 'accept_invitation': {
            Page = (
              <AcceptInvitationPageContainer
                state={state}
                middleware={middleware}
                updateState={updateState}
                toast={toast}
              />
            );
            break;
          }
          case 'organization_registration': {
            Page = <OrganizationUpdatePageContainer state={state} middleware={middleware} toast={toast} />;
            break;
          }
          case 'organization_update': {
            Page = (
              <OrganizationEditPageContainer
                state={state}
                updateState={updateState}
                middleware={middleware}
                toast={toast}
              />
            );
            break;
          }
          case 'organization_show_supply': {
            Page = <OrganizationShowPageContainer state={state} middleware={middleware} />;
            break;
          }
          case 'user_settings': {
            Page = <SettingsPageContainer state={state} middleware={middleware} toast={toast} />;
            break;
          }
          case 'settings_payment': {
            Page = <PaymentPageContainer state={state} />;
            break;
          }
          case 'supply_products_list': {
            Page = (
              <ProductsPageContainer state={state} middleware={middleware} updateState={updateState} toast={toast} />
            );
            break;
          }
          case 'supply_product_create': {
            Page = (
              <ProductManagePageContainer
                state={state}
                middleware={middleware}
                updateState={updateState}
                toast={toast}
              />
            );
            break;
          }
          case 'supply_product': {
            Page = (
              <ProductPageContainer state={state} middleware={middleware} updateState={updateState} toast={toast} />
            );
            break;
          }
          case 'supply_product_update': {
            Page = (
              <ProductManagePageContainer
                state={state}
                middleware={middleware}
                toast={toast}
                updateState={updateState}
                isUpdate
              />
            );
            break;
          }
          case 'verify_email_success': {
            Page = <VerifyEmailSuccessPageContainer toast={toast} />;
            break;
          }
          case 'orders': {
            Page = (
              <OrdersPageContainer state={state} middleware={middleware} updateState={updateState} toast={toast} />
            );
            break;
          }
          case 'order_by_id': {
            Page = <OrderPageContainer state={state} middleware={middleware} updateState={updateState} toast={toast} />;
            break;
          }
          case 'topics_and_messages_list': {
            Page = <MessagesPageContainer state={state} middleware={middleware} updateState={updateState} />;
            break;
          }
          default: {
            Page = <ErrorPage state={state} />;
            break;
          }
        }

        const isLoggedIn = middleware.isLoggedIn() || state.sessionState?.isLoggedIn || !!state.sessionState?.userId;
        const invertData = invertBackButtonData({onRedirect: middleware.redirect, state, middleware, updateState})[
          state.currentPage as (typeof invertNavBar)[number]
        ];

        const backButton =
          invertNavBar.includes(state.currentPage as (typeof invertNavBar)[number]) && invertData
            ? invertData
            : undefined;

        const onLogOut = async () => {
          await middleware.onActionLogout();
          middleware.redirect(routes.logout);
          updateState('loggedInUser', undefined);
          updateState('sessionState', undefined);
          updateState('pagination', undefined);
          toast.success(successMessages.LOGOUT_SUCCESS);
        };

        return (
          <React.Fragment>
            {window && <Effects toast={toast} state={state} middleware={middleware} updateState={updateState} />}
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
              onLogout={onLogOut}
            />
            <main
              className={cx(
                'main-container',
                invertNavBar.includes(state.currentPage as (typeof invertNavBar)[number])
                  ? 'main-container-invert'
                  : 'main-container-default',
              )}
            >
              {!disableLogout.includes(state.currentPage as (typeof disableLogout)[number]) &&
                (state.isLoading || state.currentPage === 'launch_screen') && <LoadingScreen />}
              {Page}
              {backButton?.onModalClose && backButton?.onModalSubmit && state.isMenuOpen && (
                <WarningModal onClose={backButton?.onModalClose} onSubmit={backButton?.onModalSubmit} />
              )}
            </main>
            {showFooter.includes(state.currentPage as (typeof showFooter)[number]) && <Footer />}
          </React.Fragment>
        );
      }}
    </MatchingAppDomain>
  );
}

export default App;
