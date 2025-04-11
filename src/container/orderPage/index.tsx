import React from 'react';

import {OrderPage} from '../../components/OrderPage';
import {useManageOrderStatus} from '../../hooks/order';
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
  const orderPage = useOrderPage(state);
  const {
    onOrderProcess,
    onOrderAccept,
    onOrderReject,
    onOrderUnprocess,
    modal,
    onCloseModal,
    onOrderModalAccept,
    onOrderModalReject,
    onChatOpen,
  } = useManageOrderStatus(
    state,
    middleware,
    updateState,
    toast,
    orderPage.type === 'render' ? orderPage.data.order : undefined,
  );

  if (orderPage.type === 'render') {
    const {order, isLoading, attributes, categories} = orderPage.data;

    if (!order?.id || isLoading) {
      return <LoadingScreen />;
    }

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
          modal={modal}
          onCloseModal={onCloseModal}
          onOrderModalAccept={onOrderModalAccept}
          onOrderModalReject={onOrderModalReject}
          onChatOpen={onChatOpen}
        />
      </React.Fragment>
    );
  }
  middleware.redirect(routes.notFound);
  return null;
};
