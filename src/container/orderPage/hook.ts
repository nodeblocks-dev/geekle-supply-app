import {AppMiddleware, AppState, Toast, UpdateState} from '../../types/common';
import {OrderStatus} from '../../types/order';
import {PageResult} from '../types';
import {OrderPageResultData} from './types';

export const useOrderPage = (
  state: AppState,
  middleware: AppMiddleware,
  updateState: UpdateState,
  toast: Toast,
): PageResult<OrderPageResultData> => {
  const order = state?.order;

  const onOrderProcess = async (id: string, organizationId: string, userName: string) => {
    const result = await middleware.onActionUpdateOrder(id, organizationId, {
      status: OrderStatus.PROCESSING,
    });
    if (result.ok) {
      updateState('order', order ? {...order, status: OrderStatus.PROCESSING} : undefined);
      toast.success(`${userName}を検討中にしました。`);
    } else {
      toast.error('検討中にできませんでした');
    }
  };
  const onOrderUnprocess = async (id: string, organizationId: string, userName: string) => {
    const result = await middleware.onActionUpdateOrder(id, organizationId, {
      status: OrderStatus.PENDING,
    });
    if (result.ok) {
      updateState('order', order ? {...order, status: OrderStatus.PENDING} : undefined);
      toast.success(`${userName}の検討中を解除しました`);
    } else {
      toast.error('検討中から解除できませんでした');
    }
  };
  const onOrderAccept = async (id: string, organizationId: string, userName: string) => {
    const result = await middleware.onActionUpdateOrder(id, organizationId, {
      status: OrderStatus.ACCEPTED,
    });
    if (result.ok) {
      updateState('order', order ? {...order, status: OrderStatus.ACCEPTED} : undefined);
      toast.success(`${userName}を選考通過にしました。`);
    } else {
      toast.error('選考通過できませんでした');
    }
  };
  const onOrderReject = async (id: string, organizationId: string, userName: string) => {
    const result = await middleware.onActionUpdateOrder(id, organizationId, {
      status: OrderStatus.CANCELED,
    });
    if (result.ok) {
      updateState('order', order ? {...order, status: OrderStatus.CANCELED} : undefined);
      toast.success(`${userName}を不採用にしました。`);
    } else {
      toast.error('不採用にできませんでした');
    }
  };
  return {
    type: 'render',
    data: {
      order,
      isLoading: state.isLoading,
      attributes: state.attributes || [],
      categories: state.homeCategories || [],
      onOrderProcess,
      onOrderAccept,
      onOrderReject,
      onOrderUnprocess,
    },
  };
};
