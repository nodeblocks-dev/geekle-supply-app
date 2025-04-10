import React from 'react';

import {OrderPage} from '../../components/OrderPage';
import {routes} from '../../routes';
import {AppMiddleware, AppState, Toast, UpdateState} from '../../types/common';
import {LoadingScreen} from '../../ui-kit/LoadingScreen';
import {useOrderPage} from './hook';

export type OrderPageContainerProps = {
  state: AppState;
  middleware: AppMiddleware;
  updateState: UpdateState;
  toast: Toast;
};

export const OrderPageContainer: React.FC<OrderPageContainerProps> = ({state, middleware, updateState, toast}) => {
  const orderPage = useOrderPage(state, middleware, updateState, toast);

  if (orderPage.type === 'render') {
    if (!orderPage.data.order?.id) {
      return <LoadingScreen />;
    }

    const {order, attributes, categories, onOrderProcess, onOrderAccept, onOrderReject, onOrderUnprocess} =
      orderPage.data;

    return (
      <React.Fragment>
        <OrderPage
          order={order}
          attributes={attributes}
          categories={categories}
          onOrderProcess={onOrderProcess}
          onOrderAccept={onOrderAccept}
          onOrderReject={onOrderReject}
          onOrderUnprocess={onOrderUnprocess}
        />
      </React.Fragment>
    );
  }
  middleware.redirect(routes.notFound);
  return null;
};
