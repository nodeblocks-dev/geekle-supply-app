import {successMessages} from '../../constants';
import {ResultRender} from '../types';
import {VerifyEmailSuccessResultData} from './types';

export const useVerifyEmailSuccessPage = (toast: {
  success: (message: string) => void;
}): ResultRender<VerifyEmailSuccessResultData> => {
  const onSuccess = () => {
    toast.success(successMessages.VERIFY_EMAIL_SUCCESS);
  };

  return {
    type: 'render',
    data: {
      onSuccess,
    },
  };
};
