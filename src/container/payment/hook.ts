import {AppState} from '../../types/common';
import {PaymentDashboardData} from '../../types/organization';
import {ResultRender} from '../types';
import {PaymentPageResultData} from './types';

export const usePaymentPage = (state: AppState): ResultRender<PaymentPageResultData> => {
  const paymentDashboardData = state.paymentDashboardUrl as unknown as PaymentDashboardData;

  console.log('state.isLoading', paymentDashboardData);

  if (!paymentDashboardData) {
    return {
      type: 'render',
      data: {
        isLoading: true,
        billingCycleDay: 0,
        createdAt: 0,
        nextBillingDate: 0,
        priceAmount: 0,
        priceCurrency: '',
        returnURL: '',
        url: '',
      },
    };
  }

  return {
    type: 'render',
    data: {
      isLoading: false,
      billingCycleDay: paymentDashboardData.billingCycleDay,
      createdAt: paymentDashboardData.createdAt,
      nextBillingDate: paymentDashboardData.nextBillingDate,
      priceAmount: paymentDashboardData.priceAmount,
      priceCurrency: paymentDashboardData.priceCurrency,
      returnURL: paymentDashboardData.returnURL,
      url: paymentDashboardData.url,
    },
  };
};
