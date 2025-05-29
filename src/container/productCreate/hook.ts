import {errorMessages, successMessages} from '../../constants';
import {routes} from '../../routes';
import {AppMiddleware, AppState, Toast, UpdateState} from '../../types/common';
import {CreateProduct} from '../../types/product';
import {getAttachmentRejectionErrorMessage} from '../../utils/common';
import {parseAttachmentRejectionError} from '../../utils/common';
import {PageResult} from '../types';
import {ProductCreatePageResultData} from './types';

export const useProductCreatePage = (
  state: AppState,
  middleware: AppMiddleware,
  updateState: UpdateState,
  toast: Toast,
): PageResult<ProductCreatePageResultData> => {
  const onCreate = async (data: CreateProduct) => {
    if (!state.sessionState?.tenantId) {
      return;
    }
    const res = await middleware.onCreateProduct(state.sessionState.tenantId, {
      ...data,
      variants: [
        {
          description: '',
          title: '',
          price: {
            amount: 0,
          },
          sku: '',
        },
      ],
    });
    if (res.ok) {
      toast.success(successMessages.PRODUCT_CREATED);
      middleware.redirect(routes.productById(res.value.id));
    } else {
      toast.error(errorMessages.COMMON_ERROR);
    }
  };

  const onUploadAttachment = async (file: File[]) => {
    if (!state.sessionState?.tenantId) {
      return undefined;
    }
    const mainFile = file[0];
    const res = await middleware.onCreateProductAttachment(state.sessionState.tenantId, mainFile);
    if (!res.ok) {
      toast.error(errorMessages.COMMON_ERROR);
      return undefined;
    }
    const url = res.value.url;
    //todo: fix return type of the api
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    //@ts-ignore
    const id = res.value.id;

    updateState('isLoading', true);

    await new Promise(resolve => {
      const image = new Image();
      image.src = url;
      image.onload = () => {
        resolve(true);
      };
      image.onerror = () => {
        resolve(false);
      };
    }).catch(e => {
      console.error(e);
    });

    updateState('isLoading', false);
    toast.success(successMessages.IMAGE_UPLOADED);

    return {url: url, id: id};
  };

  const onDeleteAttachment = async (): Promise<boolean> => {
    //todo: fix return type of the api
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    //@ts-ignore
    const id = state.productAttachment?.id || state?.product?.images?.[0]?.id;
    if (!state.sessionState?.tenantId || !id) {
      return false;
    }
    const res = await middleware.onDeleteProductAttachment(state.sessionState.tenantId, id);
    if (!res.ok) {
      toast.error(errorMessages.COMMON_ERROR);
      return false;
    }
    toast.success(successMessages.IMAGE_DELETED);
    return true;
  };
  const onRejectAttachment = (_: File, message: string) => {
    const error = parseAttachmentRejectionError(message);
    const errorMessage = getAttachmentRejectionErrorMessage(error);
    toast.error(errorMessage);
  };

  return {
    type: 'render',
    data: {
      onCreate,
      categories: state?.categories || [],
      attributes: state?.attributes || [],
      onUploadAttachment,
      onDeleteAttachment,
      onRejectAttachment,
    },
  };
};
