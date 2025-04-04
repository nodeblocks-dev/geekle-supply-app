import {useEffect} from 'react';
import {useRef} from 'react';

import {LoadingScreen} from '../../ui-kit/LoadingScreen';
import {useVerifyEmailSuccessPage} from './hook';

export const VerifyEmailSuccessPageContainer = (toast: {success: (message: string) => void}) => {
  const {
    data: {onSuccess},
  } = useVerifyEmailSuccessPage(toast);

  return <VerifyEmailSuccessPage onSuccess={onSuccess} />;
};

const VerifyEmailSuccessPage = ({onSuccess}: {onSuccess: () => void}) => {
  const onSuccessRef = useRef(onSuccess);
  useEffect(() => {
    onSuccessRef.current();
  }, []);
  return <LoadingScreen />;
};
