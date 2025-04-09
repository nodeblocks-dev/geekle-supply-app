import {PaymentDashboardData} from '../../types/organization';

export type PaymentPageResultData =
  | (PaymentDashboardData & {
      isLoading: false;
    })
  | {
      isLoading: true;
    };
