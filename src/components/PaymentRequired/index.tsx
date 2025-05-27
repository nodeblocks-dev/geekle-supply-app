import './styles.css';

import {Button, Typography} from '@basaldev/blocks-frontend-framework';

import {PaymentDashboardData} from '../../types/organization';

export const PaymentRequired = ({billingCycleDay, priceAmount, priceCurrency, url}: PaymentDashboardData) => {
  const onPaymentMethodSetting = () => {
    window.open(url, '_blank');
  };

  return (
    <div className="payment-required-container">
      <Typography size="3XL" weight="bold">
        支払い設定
      </Typography>
      <div className="payment-required-description">
        <Typography size="M" weight="bold" color="link">
          支払い方法の設定が必要です
        </Typography>
        <Typography size="M" weight="regular">
          支払い方法の設定完了後、利用を再開できます。
        </Typography>
      </div>
      <div className="payment-required-item">
        <Typography size="S" weight="bold">
          月額
        </Typography>
        <Typography size="S" weight="regular">
          {priceAmount} {priceCurrency?.toUpperCase()}
        </Typography>
      </div>
      <div className="payment-required-item">
        <Typography size="S" weight="bold">
          支払い日
        </Typography>
        <Typography size="S" weight="regular">
          毎月{billingCycleDay}日
        </Typography>
      </div>
      <div role="link" className="payment-required-item" onClick={onPaymentMethodSetting}>
        <Typography size="S" weight="bold">
          支払い方法
        </Typography>
        <Button size="S" fill="fill" icon="payment" onClick={onPaymentMethodSetting}>
          支払い方法の設定へ
        </Button>
      </div>
    </div>
  );
};
