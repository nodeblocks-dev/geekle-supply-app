import React from 'react';

import {OrdersList} from '../../components/Orderslist';
import {AppMiddleware, AppState} from '../../types/common';
import {useOrdersPage} from './hook';

// Convert to a proper React component with props
type OrdersPageContainerProps = {
  state: AppState;
  middleware: AppMiddleware;
};

export const OrdersPageContainer: React.FC<OrdersPageContainerProps> = ({state, middleware}) => {
  const {
    data: {isLoading, applications, isMenuOpen, onMenuOpen, tab, onTabChange, onRowClick, pagination},
  } = useOrdersPage(state, middleware);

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
      />
    </React.Fragment>
  );
};
