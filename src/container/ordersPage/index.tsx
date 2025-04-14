import React from 'react';

import {OrdersList} from '../../components/Orderslist';
import {useManageOrderStatus} from '../../hooks/order';
import {AppMiddleware, AppState, Toast, UpdateState} from '../../types/common';
import {ManageOrderModal} from '../../ui-kit/ManageOrderModal';
import {useOrdersPage} from './hook';

type OrdersPageContainerProps = {
  state: AppState;
  middleware: AppMiddleware;
  updateState: UpdateState;
  toast: Toast;
};

export const OrdersPageContainer: React.FC<OrdersPageContainerProps> = ({state, middleware, updateState, toast}) => {
  const {
    data: {isLoading, applications, isMenuOpen, onMenuOpen, tab, onTabChange, onRowClick, pagination},
  } = useOrdersPage(state, middleware);

  const {
    onOrderReject,
    onOrderAccept,
    onOrderProcess,
    onOrderUnprocess,
    onCloseModal,
    onOrderModalAccept,
    onOrderModalReject,
    onChatOpen,
    modal,
  } = useManageOrderStatus({state, middleware, updateState, toast});

  return (
    <React.Fragment>
      {modal && (
        <ManageOrderModal
          modal={modal}
          onCancel={onCloseModal}
          onSubmit={modal.type === 'accept' ? onOrderAccept : modal.type === 'reject' ? onOrderReject : () => {}}
        />
      )}
      <OrdersList
        applications={applications}
        isLoading={isLoading}
        isMenuOpen={isMenuOpen}
        onMenuOpen={onMenuOpen}
        tab={tab}
        onTabChange={onTabChange}
        onRowClick={onRowClick}
        pagination={pagination}
        onOrderProcess={onOrderProcess}
        onOrderUnprocess={onOrderUnprocess}
        onOrderModalAccept={onOrderModalAccept}
        onOrderModalReject={onOrderModalReject}
        onChatOpen={onChatOpen}
      />
    </React.Fragment>
  );
};
