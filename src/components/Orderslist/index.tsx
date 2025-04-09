import './styles.css';

import {ListOrderTable} from '@nodeblocks/frontend-list-order-block';
import React from 'react';

import {customMessages} from '../../constants';
import {routes} from '../../routes';
import {Pagination} from '../../types/common';
import {CustomOrder, OrdersListTabs} from '../../types/order';
import {AsideBar} from '../../ui-kit/AsideBar';

export type OrdersListProps = {
  applications: CustomOrder[];
  isLoading: boolean;
  isMenuOpen: boolean;
  onMenuOpen: (isOpen: boolean) => void;
  tab: OrdersListTabs;
  onTabChange: (tab: string) => void;
  onRowClick: (id: string) => void;
  pagination: Pagination;
};

export const OrdersList = ({
  applications,
  isLoading,
  isMenuOpen,
  onMenuOpen,
  tab,
  onTabChange,
  onRowClick,
  pagination,
}: OrdersListProps) => {
  const data = applications?.map(application => ({
    createdAt: application.createdAt,
    title: `${application.customer?.name}\n${application.customer?.nameKana}`,
    productName: application.lineItems?.[0]?.productName,
    id: application.id,
    status: application.status,
  }));

  return (
    <React.Fragment>
      <div className="orders-list-wrapper">
        <AsideBar isMenuOpen={isMenuOpen} onMenuOpen={onMenuOpen} />
        <ListOrderTable
          title="応募"
          rowData={data}
          isLoading={isLoading}
          pagination={pagination}
          currentTab={tab}
          onTabChange={onTabChange}
          labels={{
            headerRow: {
              createdAt: '応募日',
              title: 'タイトル',
              productName: '求人名',
            },
            rowActions: {
              accepted: '承認',
              rejection: '不採用',
              underReview: '検討中',
            },
            tabs: {
              accepted: '選考通過',
              rejection: '不採用',
              underReview: '検討中',
              unread: '未対応',
            },
            unsetDateMessage: customMessages.NO_ORDERS,
            emptyStateMessage: customMessages.NO_ORDERS,
            actions: {
              headerAction: 'フィルター',
            },
          }}
          onNavigate={onRowClick}
          onOrderAccepted={() => {}}
          onOrderRejected={() => {}}
          onOrderUnderReview={() => {}}
          rowHref={row => row.id}
          createHref={routes.applications}
          updateRowHref={row => `${row.id}/update`}
        >
          {({defaultBlocks}) => {
            return {
              blocks: {...defaultBlocks, action: null},
            };
          }}
        </ListOrderTable>
      </div>
    </React.Fragment>
  );
};
