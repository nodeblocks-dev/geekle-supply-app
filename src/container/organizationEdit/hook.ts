import {errorMessages, successMessages} from '../../constants';
import {routes} from '../../routes';
import {AppMiddleware, AppState, Toast} from '../../types/common';
import {UpdateOrganizationInput} from '../../types/organization';
import {getErrorMessage} from '../../utils/common';
import {checkFileWidth, checkMaxSizeBase64} from '../../utils/fileFormatter';
import {fileToBase64} from '../../utils/fileFormatter';
import {PageResult} from '../types';
import {OrganizationUpdatePageResultData} from './types';

export const useOrganizationUpdatePage = (
  state: AppState,
  middleware: AppMiddleware,
  toast: Toast,
): PageResult<OrganizationUpdatePageResultData> => {
  if (!state.sessionState?.tenantId) {
    return {
      type: 'redirect',
      url: routes.products,
    };
  }

  const onUpdate = async (data: UpdateOrganizationInput['payload']) => {
    if (!state.organization?.id) {
      toast.error(getErrorMessage(state.errors));
      return false;
    }
    const result = await middleware.onUpdateOrganization({
      orgId: state.organization.id,
      payload: data,
    });
    if (result.ok) {
      toast.success(successMessages.ORGANIZATION_UPDATED);
      return true;
    }
    toast.error(getErrorMessage([result.error]));
    return false;
  };

  const onCreateFile = async (file: File, type: 'iconImage' | 'logoImage') => {
    const base64 = await fileToBase64(file);
    if (!checkMaxSizeBase64(base64)) {
      toast.error(errorMessages.FILE_SIZE_TOO_LARGE);
      return undefined;
    }
    const isWidthValid = await checkFileWidth(file);
    if (type === 'logoImage' && !isWidthValid) {
      toast.error(errorMessages.FILE_WIDTH_HEIGHT_TOO_SMALL);
      return undefined;
    }
    const localUrl = URL.createObjectURL(file);
    return {file, base64, localUrl};
  };

  return {
    type: 'render',
    data: {
      organization: state.organization,
      onUpdate,
      onRedirect: () => middleware.redirect(routes.myOrganization),
      onCreateFile,
    },
  };
};
