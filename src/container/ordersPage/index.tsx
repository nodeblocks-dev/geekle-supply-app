import React, {useState} from 'react';

import {OrdersList} from '../../components/Orderslist';
import {useManageOrderStatus} from '../../hooks/order';
import {AppMiddleware, AppState, Toast, UpdateState} from '../../types/common';
import {CustomOrder} from '../../types/order';
import {useOrdersPage} from './hook';

// Convert to a proper React component with props
type OrdersPageContainerProps = {
  state: AppState;
  middleware: AppMiddleware;
  updateState: UpdateState;
  toast: Toast;
};

export const OrdersPageContainer: React.FC<OrdersPageContainerProps> = ({state, middleware, updateState, toast}) => {
  const [activeApplication, setActiveApplication] = useState<CustomOrder | undefined>(undefined);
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
  } = useManageOrderStatus(state, middleware, updateState, toast, activeApplication);

  return (
    <React.Fragment>
      <OrdersList
        applications={applications}
        isLoading={isLoading}
        isMenuOpen={isMenuOpen}
        onMenuOpen={onMenuOpen}
        tab={tab}
        onTabChange={onTabChange}
        onRowClick={onRowClick}
        pagination={pagination}
        activeApplication={activeApplication}
        setActiveApplication={setActiveApplication}
        onOrderReject={onOrderReject}
        onOrderAccept={onOrderAccept}
        onOrderProcess={onOrderProcess}
        onOrderUnprocess={onOrderUnprocess}
        onCloseModal={onCloseModal}
        onOrderModalAccept={onOrderModalAccept}
        onOrderModalReject={onOrderModalReject}
        onChatOpen={onChatOpen}
        modal={modal}
      />
    </React.Fragment>
  );
};
