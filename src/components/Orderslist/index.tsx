import './styles.css';

import {ListOrderTable} from '@nodeblocks/frontend-list-order-block';
import React from 'react';

import {customMessages} from '../../constants';
import {ManageOrderModalType} from '../../hooks/order';
import {routes} from '../../routes';
import {Pagination} from '../../types/common';
import {CustomOrder, OrderAction, OrdersListTabs} from '../../types/order';
import {AsideBar} from '../../ui-kit/AsideBar';
import {ManageOrderModal} from '../../ui-kit/ManageOrderModal';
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
  setActiveApplication: (application?: CustomOrder) => void;
  activeApplication?: CustomOrder;
  onOrderReject: OrderAction;
  onOrderAccept: OrderAction;
  onOrderProcess: OrderAction;
  onOrderUnprocess: OrderAction;
  onCloseModal: () => void;
  onOrderModalAccept: () => void;
  onOrderModalReject: () => void;
  onChatOpen: OrderAction;
  modal?: ManageOrderModalType;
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
  setActiveApplication,
  onOrderReject,
  onOrderAccept,
  onOrderProcess,
  onOrderUnprocess,
  modal,
  onCloseModal,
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
  const labels = {
    headerRow: {
      createdAt: '応募日',
      title: 'タイトル',
      productName: '求人名',
    },
    rowActions: {
      accepted: '承認',
      rejection: '不採用',
      underReview: '検討中',
      unread: '未対応',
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
  };

  function findOrder(id: string) {
    return applications.find(application => application.id === id);
  }

  function onOrderAccepted(id: string) {
    setActiveApplication(findOrder(id));
    onOrderModalAccept();
  }
  function onOrderRejected(id: string) {
    setActiveApplication(findOrder(id));
    onOrderModalReject();
  }
  function onOrderUnderReview(id: string) {
    setActiveApplication(findOrder(id));
    onOrderProcess();
  }
  function onOrderUnread(id: string) {
    setActiveApplication(findOrder(id));
    onOrderUnprocess();
  }
  function onChatOpenClick(id: string) {
    setActiveApplication(findOrder(id));
    onChatOpen();
  }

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
          labels={labels}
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
              blocks: {
                ...defaultBlocks,
                action: null,
                table: (
                  <Table
                    onOrderAccepted={onOrderAccepted}
                    onOrderRejected={onOrderRejected}
                    onOrderUnderReview={onOrderUnderReview}
                    onOrderUnread={onOrderUnread}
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
      {modal && (
        <ManageOrderModal
          modal={modal}
          onCancel={onCloseModal}
          onSubmit={modal.type === 'accept' ? onOrderAccept : modal.type === 'reject' ? onOrderReject : () => {}}
        />
      )}
    </React.Fragment>
  );
};
