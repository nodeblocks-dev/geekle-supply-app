import React, {useEffect, useRef} from 'react';

import {LoadingScreen} from '../../ui-kit/LoadingScreen';
import {useVerifyEmailSuccessPage} from './hook';

export type VerifyEmailSuccessPageContainerProps = {
  toast: {success: (message: string) => void};
};

export const VerifyEmailSuccessPageContainer: React.FC<VerifyEmailSuccessPageContainerProps> = ({toast}) => {
  const {
    data: {onSuccess},
  } = useVerifyEmailSuccessPage(toast);

  return <VerifyEmailSuccessPage onSuccess={onSuccess} />;
};

type VerifyEmailSuccessPageProps = {
  onSuccess: () => void;
};

const VerifyEmailSuccessPage: React.FC<VerifyEmailSuccessPageProps> = ({onSuccess}) => {
  const onSuccessRef = useRef(onSuccess);
  useEffect(() => {
    onSuccessRef.current();
  }, []);
  return <LoadingScreen />;
};
