import React from 'react';

import {PaymentRequired} from '../../components/PaymentRequired';
import {AppState} from '../../types/common';
import {LoadingScreen} from '../../ui-kit/LoadingScreen';
import {usePaymentPage} from './hook';
export type PaymentPageContainerProps = {
  state: AppState;
};

export const PaymentPageContainer: React.FC<PaymentPageContainerProps> = ({state}) => {
  const paymentPage = usePaymentPage(state);

  if (paymentPage.type === 'render') {
    if (paymentPage.data.isLoading) {
      return <LoadingScreen />;
    } else {
      return <PaymentRequired {...paymentPage.data} />;
    }
  }

  return null;
};
