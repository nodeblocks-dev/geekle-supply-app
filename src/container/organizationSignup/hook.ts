import {errorMessagesWithParams} from '../../constants';
import {AppMiddleware, AppState, Toast} from '../../types/common';
import {Routes} from '../../types/common';
import {CustomOrganization} from '../../types/organization';
import {PageResult} from '../types';
import {OrganizationSignupPageResultData} from './types';

export const useOrganizationSignupPage = (
  state: AppState,
  middleware: AppMiddleware,
  routes: Routes,
  toast: Toast,
): PageResult<OrganizationSignupPageResultData> => {
  const onCreate = async (data: CustomOrganization) => {
    const result = await middleware.onCreateOrganization({...data, typeId: '100'});
    //todo: fix types
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    //@ts-ignore
    if (result?.error?.response?.data?.code === 'wrong_parameter') {
      toast.error(
        errorMessagesWithParams.ALREADY_EXISTS(data.customFields?.application_user_info?.contact_email_address || '-'),
      );
      return;
    }
    middleware.redirect(routes.signUpComplete);
  };

  return {
    type: 'render',
    data: {
      onCreate,
    },
  };
};
