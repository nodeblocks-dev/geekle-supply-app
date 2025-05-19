import './styles.css';

import {ListOrderTable} from '@nodeblocks/frontend-list-order-block';
import React from 'react';

import {customMessages} from '../../constants';
import {routes} from '../../routes';
import {Pagination} from '../../types/common';
import {CustomOrder, OrderAction, OrdersListTabs} from '../../types/order';
import {AsideBar} from '../../ui-kit/AsideBar';
import {Table} from './blocks';

export type OrdersListProps = {
  applications: CustomOrder[];
  isLoading: boolean;
  isMenuOpen: boolean;
  onMenuOpen: (isOpen: boolean) => void;
  tab: OrdersListTabs;
  onTabChange: (tab: string) => void;
  onRowClick: (id: string) => void;
  pagination: Pagination;
  onOrderProcess: OrderAction;
  onOrderUnprocess: OrderAction;
  onOrderModalAccept: OrderAction;
  onOrderModalReject: OrderAction;
  onChatOpen: OrderAction;
};

const labels = {
  headerRow: {
    createdAt: '応募日時',
    title: '氏名/フリガナ',
    productName: '応募求人',
  },
  rowActions: {
    accepted: '選考を通過',
    canceled: '不採用にする',
    processing: '検討中にする',
    pending: '検討中を解除',
  },
  tabs: {
    accepted: '選考通過',
    canceled: '不採用',
    processing: '検討中',
    pending: '未対応',
  },
  unsetDateMessage: customMessages.NO_ORDERS,
  emptyStateMessage: customMessages.NO_ORDERS,
  actions: {
    headerAction: 'フィルター',
  },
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
  onOrderProcess,
  onOrderUnprocess,
  onOrderModalAccept,
  onOrderModalReject,
  onChatOpen,
}: OrdersListProps) => {
  const data = applications?.map(application => ({
    createdAt: application.createdAt,
    title: `${application.customer?.name}\n${application.customer?.nameKana}`,
    productName: application.lineItems?.[0]?.productName,
    id: application.id,
    status: application.status,
  }));

  function findOrder(id: string) {
    return applications.find(application => application.id === id);
  }

  function onOrderAccepted(id: string) {
    const order = findOrder(id);
    if (!order) return;
    onOrderModalAccept(order);
  }
  function onOrderRejected(id: string) {
    const order = findOrder(id);
    if (!order) return;
    onOrderModalReject(order);
  }
  function onOrderProcessing(id: string) {
    const order = findOrder(id);
    if (!order) return;
    onOrderProcess(order);
  }
  function onOrderPending(id: string) {
    const order = findOrder(id);
    if (!order) return;
    onOrderUnprocess(order);
  }
  function onChatOpenClick(id: string) {
    const order = findOrder(id);
    if (!order) return;
    onChatOpen(order);
  }

  return (
    <React.Fragment>
      <div className="orders-list-wrapper">
        <AsideBar isMenuOpen={isMenuOpen} onMenuOpen={onMenuOpen} currentPath={routes.applications} />
        <ListOrderTable
          title="応募"
          rowData={data}
          isLoading={isLoading}
          pagination={pagination}
          currentTab={tab}
          onTabChange={onTabChange}
          labels={labels}
          onNavigate={onRowClick}
          onOrderAccepted={() => {}}
          onOrderRejected={() => {}}
          onOrderProcessing={() => {}}
          rowHref={row => row.id}
          createHref={routes.applications}
          updateRowHref={row => `${row.id}/update`}
        >
          {({defaultBlocks}) => {
            return {
              blocks: {
                ...defaultBlocks,
                action: null,
                table: (
                  <Table
                    onOrderAccepted={onOrderAccepted}
                    onOrderRejected={onOrderRejected}
                    onOrderProcessing={onOrderProcessing}
                    onOrderPending={onOrderPending}
                    onChatOpen={onChatOpenClick}
                    isLoading={isLoading}
                    rowData={data}
                    rowHref={row => row.id}
                    pagination={pagination}
                    onNavigate={onRowClick}
                    labels={labels}
                    currentTab={tab}
                  />
                ),
              },
            };
          }}
        </ListOrderTable>
      </div>
    </React.Fragment>
  );
};
