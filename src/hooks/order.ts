import {useState} from 'react';

import {errorMessages, successMessages} from '../constants';
import {routes} from '../routes';
import {AppMiddleware, AppState, Toast, UpdateState} from '../types/common';
import {CustomOrder, OrderStatus} from '../types/order';

export type ManageOrderModalType = {
  type: 'process' | 'accept' | 'reject' | 'unprocess';
  id: string;
  userName: string;
  organizationId: string;
};

const getOrderInfo = (order: CustomOrder) => {
  const id = order?.id;
  const organizationId = order?.organization.id || '';
  const userName = order?.customer?.name || '-';
  const product = order?.lineItems[0].product;
  const productName = typeof product === 'string' ? product : product?.name;
  return {id, organizationId, userName, productName};
};

export const useManageOrderStatus = ({
  state,
  middleware,
  updateState,
  toast,
}: {
  state: AppState;
  middleware: AppMiddleware;
  updateState: UpdateState;
  toast: Toast;
}) => {
  const [modal, setModal] = useState<ManageOrderModalType | undefined>(undefined);
  const ordersList = state.ordersList || [];

  const onOrderProcess = async (order: CustomOrder) => {
    if (!order) return;
    const {id, organizationId, userName} = getOrderInfo(order);

    const result = await middleware.onActionUpdateOrder(id, organizationId, {
      status: OrderStatus.PROCESSING,
    });
    if (result.ok) {
      updateState('order', order ? {...order, status: OrderStatus.PROCESSING} : undefined);
      updateState(
        'ordersList',
        ordersList.filter(order => order.id !== id),
      );
      toast.success(successMessages.ORDER_PROCESSING(userName));
    } else {
      toast.error(errorMessages.ORDER_PROCESS_ERROR);
    }
  };
  const onOrderUnprocess = async (order: CustomOrder) => {
    if (!order) return;
    const {id, organizationId, userName} = getOrderInfo(order);

    const result = await middleware.onActionUpdateOrder(id, organizationId, {
      status: OrderStatus.PENDING,
    });
    if (result.ok) {
      updateState('order', order ? {...order, status: OrderStatus.PENDING} : undefined);
      updateState(
        'ordersList',
        ordersList.filter(order => order.id !== id),
      );
      toast.success(successMessages.ORDER_UNPROCESSING(userName));
    } else {
      toast.error(errorMessages.ORDER_UNPROCESS_ERROR);
    }
  };
  const onOrderAccept = async () => {
    const order = ordersList.find(order => order.id === modal?.id);
    if (!order) return;
    const {id, organizationId, userName} = getOrderInfo(order);

    const result = await middleware.onActionUpdateOrder(id, organizationId, {
      status: OrderStatus.ACCEPTED,
    });
    if (result.ok) {
      updateState('order', order ? {...order, status: OrderStatus.ACCEPTED} : undefined);
      updateState(
        'ordersList',
        ordersList.filter(order => order.id !== id),
      );
      toast.success(successMessages.ORDER_ACCEPTING(userName));
    } else {
      toast.error(errorMessages.ORDER_ACCEPT_ERROR);
    }
  };
  const onOrderReject = async () => {
    const order = ordersList.find(order => order.id === modal?.id);
    if (!order) return;
    const {id, organizationId, userName} = getOrderInfo(order);

    const result = await middleware.onActionUpdateOrder(id, organizationId, {
      status: OrderStatus.CANCELED,
    });
    if (result.ok) {
      updateState('order', order ? {...order, status: OrderStatus.CANCELED} : undefined);
      updateState(
        'ordersList',
        ordersList.filter(order => order.id !== id),
      );
      toast.success(successMessages.ORDER_REJECTING(userName));
    } else {
      toast.error(errorMessages.ORDER_REJECT_ERROR);
    }
  };

  const onChatOpen = async (order: CustomOrder) => {
    if (!order) return;
    const {id, organizationId, userName, productName} = getOrderInfo(order);
    updateState('isLoading', true);
    const res = await middleware.onCreateTopic('geekle', organizationId, userName, productName, id);
    if (res.ok) {
      middleware.redirect(routes.chatByTopicId(res.value.id));
    } else {
      updateState('isLoading', false);
      toast.error(errorMessages.ON_TOPIC_CREATION_ERROR);
    }
  };

  const onOrderModalAccept = (order: CustomOrder) => {
    if (!order) return;
    const {id, organizationId, userName} = getOrderInfo(order);

    setModal({type: 'accept', id, userName, organizationId});
  };
  const onOrderModalReject = (order: CustomOrder) => {
    if (!order) return;
    const {id, organizationId, userName} = getOrderInfo(order);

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
