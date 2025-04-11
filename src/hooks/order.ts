import {useState} from 'react';

import {routes} from '../routes';
import {AppMiddleware, AppState, Toast, UpdateState} from '../types/common';
import {CustomOrder, OrderStatus} from '../types/order';

export type ManageOrderModalType = {
  type: 'process' | 'accept' | 'reject' | 'unprocess';
  id: string;
  userName: string;
  organizationId: string;
};

export const useManageOrderStatus = (
  state: AppState,
  middleware: AppMiddleware,
  updateState: UpdateState,
  toast: Toast,
  order?: CustomOrder,
) => {
  const [modal, setModal] = useState<ManageOrderModalType | undefined>(undefined);

  if (!order || !order.organization.id) {
    return {
      onOrderProcess: () => {},
      onOrderAccept: () => {},
      onOrderReject: () => {},
      onOrderUnprocess: () => {},
      onCloseModal: () => {},
      onOrderModalAccept: () => {},
      onOrderModalReject: () => {},
      onChatOpen: () => {},
    };
  }

  const id = order.id;
  const organizationId = order.organization.id;
  const userName = order.customer?.name || '';
  const ordersList = state.ordersList || [];

  const onOrderProcess = async () => {
    const result = await middleware.onActionUpdateOrder(id, organizationId, {
      status: OrderStatus.PROCESSING,
    });
    if (result.ok) {
      updateState('order', order ? {...order, status: OrderStatus.PROCESSING} : undefined);
      updateState(
        'ordersList',
        ordersList.filter(order => order.id !== id),
      );
      toast.success(`${userName}を検討中にしました。`);
    } else {
      toast.error('検討中にできませんでした');
    }
  };
  const onOrderUnprocess = async () => {
    const result = await middleware.onActionUpdateOrder(id, organizationId, {
      status: OrderStatus.PENDING,
    });
    if (result.ok) {
      updateState('order', order ? {...order, status: OrderStatus.PENDING} : undefined);
      updateState(
        'ordersList',
        ordersList.filter(order => order.id !== id),
      );
      toast.success(`${userName}の検討中を解除しました`);
    } else {
      toast.error('検討中から解除できませんでした');
    }
  };
  const onOrderAccept = async () => {
    const result = await middleware.onActionUpdateOrder(id, organizationId, {
      status: OrderStatus.ACCEPTED,
    });
    if (result.ok) {
      updateState('order', order ? {...order, status: OrderStatus.ACCEPTED} : undefined);
      updateState(
        'ordersList',
        ordersList.filter(order => order.id !== id),
      );
      toast.success(`${userName}を選考通過にしました。`);
    } else {
      toast.error('選考通過できませんでした');
    }
  };
  const onOrderReject = async () => {
    const result = await middleware.onActionUpdateOrder(id, organizationId, {
      status: OrderStatus.CANCELED,
    });
    if (result.ok) {
      updateState('order', order ? {...order, status: OrderStatus.CANCELED} : undefined);
      updateState(
        'ordersList',
        ordersList.filter(order => order.id !== id),
      );
      toast.success(`${userName}を不採用にしました。`);
    } else {
      toast.error('不採用にできませんでした');
    }
  };

  const product = order.lineItems[0].product;
  const productName = typeof product === 'string' ? product : product.name;

  const onChatOpen = async () => {
    const res = await middleware.onCreateTopic('geekle', organizationId, userName, productName, id);
    if (res.ok) {
      middleware.redirect(routes.chatByTopicId(res.value.id));
    } else {
      toast.error('メッセージを送信できませんでした');
    }
  };

  const onOrderModalAccept = () => {
    setModal({type: 'accept', id, userName, organizationId});
  };
  const onOrderModalReject = () => {
    setModal({type: 'reject', id, userName, organizationId});
  };
  const onCloseModal = () => {
    setModal(undefined);
  };

  return {
    onOrderProcess,
    onOrderAccept,
    onOrderReject,
    onOrderUnprocess,
    modal,
    onCloseModal,
    onOrderModalAccept,
    onOrderModalReject,
    onChatOpen,
  };
};
