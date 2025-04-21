import {useState} from 'react';

import {successMessages} from '../constants';
import {AppMiddleware, AppState, Toast, UpdateState} from '../types/common';
import {PublicationStatus, ScheduleTimeData} from '../types/product';
import {setTimeToDate} from '../utils/dateFormatter';

export type ManageProductStatusModal = {
  type: 'archive' | 'unarchive' | 'private' | 'public' | 'schedule';
  id: string;
};

export const useManageProductStatus = (
  state: AppState,
  middleware: AppMiddleware,
  updateState: UpdateState,
  toast: Toast,
) => {
  const [modal, setModal] = useState<ManageProductStatusModal | undefined>(undefined);

  //todo: this should be handled by the domain layer
  const updateProduct = (id: string, status?: PublicationStatus, data?: {since?: string; until?: string}) => {
    if (state.product?.id === id) {
      updateState('product', {
        ...state.product,
        publication: {
          ...state.product.publication,
          status: status || state.product.publication.status,
          ...(data && {since: data.since, until: data.until}),
        },
      });
    }
    if (state.products?.find(product => product.id === id)) {
      updateState(
        'products',
        state.products?.filter(product => product.id !== id),
      );
    }
  };

  const onSubmitModal = async (data?: ScheduleTimeData) => {
    if (modal?.type === 'archive') {
      await middleware.onUpdateProduct(modal.id, {
        publication: {
          status: 'ARCHIVED',
        },
      });
      updateProduct(modal.id, 'ARCHIVED');
      toast.success(successMessages.PRODUCT_ARCHIVED);
    }
    if (modal?.type === 'private') {
      await middleware.onUpdateProduct(modal.id, {
        publication: {
          status: 'DRAFT',
        },
      });
      updateProduct(modal.id, 'DRAFT');
      toast.success(successMessages.PRODUCT_PRIVATE);
    }
    if (modal?.type === 'public') {
      await middleware.onUpdateProduct(modal.id, {
        publication: {
          status: 'ACTIVE',
        },
      });
      updateProduct(modal.id, 'ACTIVE');
      toast.success(successMessages.PRODUCT_PUBLIC);
    }
    if (modal?.type === 'schedule' && data) {
      const start = setTimeToDate(data.start_date, data.start_time || '00:00');
      const end = setTimeToDate(data.end_date, data.end_time || '23:59');
      await middleware.onUpdateProduct(modal.id, {
        publication: {
          since: start,
          until: end,
        },
      });
      toast.success(successMessages.PRODUCT_SCHEDULED);
      updateProduct(modal.id, undefined, {since: start, until: end});
    }
    setModal(undefined);
  };

  const onCloseModal = () => {
    setModal(undefined);
  };

  const onProductUnarchive = async (id: string) => {
    await middleware.onUpdateProduct(id, {
      publication: {
        status: 'DRAFT',
      },
    });
    updateProduct(id, 'DRAFT');
    toast.success(successMessages.PRODUCT_UNARCHIVED);
  };

  const onProductPrivate = async (id: string) => {
    setModal({type: 'private', id});
  };

  const onProductPublic = async (id: string) => {
    setModal({type: 'public', id});
  };

  const onProductArchive = async (id: string) => {
    setModal({type: 'archive', id});
  };

  const onProductSchedule = async (id: string) => {
    setModal({type: 'schedule', id});
  };

  return {
    onProductUnarchive,
    onProductPrivate,
    onProductPublic,
    onProductArchive,
    onSubmitModal,
    onProductSchedule,
    onCloseModal,
    modal,
  };
};
