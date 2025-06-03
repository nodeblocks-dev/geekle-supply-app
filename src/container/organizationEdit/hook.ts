import {useEffect} from 'react';

import {errorMessages, successMessages} from '../../constants';
import {routes} from '../../routes';
import {AppMiddleware, AppState, Toast, UpdateState} from '../../types/common';
import {UpdateOrganizationInput} from '../../types/organization';
import {checkFileType, checkFileWidth, checkMaxSizeBase64} from '../../utils/fileFormatter';
import {fileToBase64} from '../../utils/fileFormatter';
import {PageResult} from '../types';
import {OrganizationUpdatePageResultData} from './types';

export const useOrganizationUpdatePage = (
  state: AppState,
  middleware: AppMiddleware,
  updateState: UpdateState,
  toast: Toast,
): PageResult<OrganizationUpdatePageResultData> => {
  const onFormChangeFlag = (e?: KeyboardEvent | MouseEvent) => {
    //if event and not focus on input, return
    if (
      e &&
      !(e.target instanceof HTMLInputElement) &&
      !(e.target instanceof HTMLTextAreaElement) &&
      !(e.target instanceof HTMLSelectElement) &&
      !(e.target instanceof HTMLButtonElement) &&
      !(e.target instanceof HTMLLIElement)
    )
      return;

    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    //@ts-ignore
    if (state.isFormChanged) return;
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    //@ts-ignore
    updateState('isFormChanged', true);
  };
  //user used keyboard
  useEffect(() => {
    window.addEventListener('keydown', onFormChangeFlag, {passive: true});
    window.addEventListener('click', onFormChangeFlag, {passive: true});

    return () => {
      window.removeEventListener('keydown', onFormChangeFlag);
      window.removeEventListener('click', onFormChangeFlag);
    };
  }, []);

  if (!state.sessionState?.tenantId) {
    return {
      type: 'redirect',
      url: routes.products,
    };
  }

  const onUpdate = async (data: UpdateOrganizationInput['payload']) => {
    if (!state.organization?.id) return false;
    const result = await middleware.onUpdateOrganization({
      orgId: state.organization.id,
      payload: data,
    });
    if (result.ok) {
      toast.success(successMessages.ORGANIZATION_UPDATED);
      return true;
    }
    toast.error(errorMessages.COMMON_ERROR);
    return false;
  };

  const onCreateFile = async (file: File, type: 'iconImage' | 'logoImage') => {
    const base64 = await fileToBase64(file);
    if (!checkMaxSizeBase64(base64, 1024)) {
      toast.error(errorMessages.FILE_SIZE_TOO_LARGE);
      return undefined;
    }
    if (!checkFileType(file)) {
      toast.error(errorMessages.IMAGE_TYPE_NOT_ACCEPTED);
      return undefined;
    }
    const isWidthValid = await checkFileWidth(file);
    if (type === 'logoImage' && !isWidthValid) {
      toast.error(errorMessages.FILE_WIDTH_HEIGHT_TOO_SMALL);
      return undefined;
    }
    const localUrl = URL.createObjectURL(file);
    onFormChangeFlag();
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
