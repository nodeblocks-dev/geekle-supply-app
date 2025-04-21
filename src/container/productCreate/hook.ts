import {successMessages} from '../../constants';
import {routes} from '../../routes';
import {AppMiddleware, AppState, Toast} from '../../types/common';
import {CreateProduct} from '../../types/product';
import {getErrorMessage} from '../../utils/common';
import {PageResult} from '../types';
import {ProductCreatePageResultData} from './types';

export const useProductCreatePage = (
  state: AppState,
  middleware: AppMiddleware,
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
      //todo: fix error output
      toast.error(getErrorMessage([res.error]));
    }
  };

  const onUploadAttachment = async (file: File[]) => {
    if (!state.sessionState?.tenantId) {
      return undefined;
    }
    const mainFile = file[0];
    const res = await middleware.onCreateProductAttachment(state.sessionState.tenantId, mainFile);
    if (!res.ok) {
      //todo: fix error output
      toast.error(getErrorMessage([res.error]));
      return undefined;
    }
    toast.success(successMessages.IMAGE_UPLOADED);
    //todo: fix return type of the api
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    //@ts-ignore
    return {url: res.value.url, id: res?.value?.id};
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
      toast.error(getErrorMessage([res.error]));
      return false;
    }
    toast.success(successMessages.IMAGE_DELETED);
    return true;
  };

  return {
    type: 'render',
    data: {
      onCreate,
      categories: state?.categories || [],
      attributes: state?.attributes || [],
      onUploadAttachment,
      onDeleteAttachment,
    },
  };
};
