import {useState} from 'react';

import {successMessages} from '../constants';
import {AppMiddleware, AppState, Toast, UpdateState} from '../types/common';
import {PublicationStatus} from '../types/product';

export type ManageProductStatusModal = {
  type: 'archive' | 'unarchive' | 'private' | 'public';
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
  const updateProduct = (id: string, status: PublicationStatus) => {
    if (state.products?.find(product => product.id === id)) {
      if (state.product?.id === id) {
        updateState('product', {
          ...state.product,
          publication: {
            ...state.product.publication,
            status,
          },
        });
      } else {
        updateState(
          'products',
          state.products?.filter(product => product.id !== id),
        );
      }
    }
  };

  const onSubmitModal = async () => {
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
    }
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

  return {
    onProductUnarchive,
    onProductPrivate,
    onProductPublic,
    onProductArchive,
    onSubmitModal,
    onCloseModal,
    modal,
  };
};
