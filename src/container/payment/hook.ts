import {AppState} from '../../types/common';
import {PaymentDashboardData} from '../../types/organization';
import {PageResult} from '../types';
import {PaymentPageResultData} from './types';

export const usePaymentPage = (state: AppState): PageResult<PaymentPageResultData> => {
  const paymentDashboardData = state.paymentDashboardUrl as unknown as PaymentDashboardData;

  if (!paymentDashboardData) {
    return {
      type: 'render',
      data: {
        isLoading: true,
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
