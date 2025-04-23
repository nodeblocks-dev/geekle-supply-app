import {useState} from 'react';

import {errorMessages} from '../../constants';
import {routes} from '../../routes';
import {AppMiddleware, Toast} from '../../types/common';
import {CustomOrganization} from '../../types/organization';
import {PageResult} from '../types';
import {OrganizationSignupPageResultData} from './types';

export const useOrganizationSignupPage = (
  middleware: AppMiddleware,
  toast: Toast,
): PageResult<OrganizationSignupPageResultData> => {
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);

  const onCreate = async (data: CustomOrganization) => {
    setIsSubmitDisabled(true);

    const result = await middleware.onCreateOrganization({...data, typeId: '100'});

    if (!result.ok) {
      setIsSubmitDisabled(false);
    }
    //todo: fix types
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    //@ts-ignore
    if (result?.error?.response?.data?.code === 'wrong_parameter') {
      toast.error(errorMessages.ALREADY_EXISTS);
      return;
    }
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    //@ts-ignore
    if (result?.error?.response?.data?.code === 'not_found') {
      toast.error(errorMessages.ALREADY_EXISTS);
      return;
    }
    middleware.redirect(routes.signUpComplete);
  };

  return {
    type: 'render',
    data: {
      onCreate,
      isSubmitDisabled,
    },
  };
};
