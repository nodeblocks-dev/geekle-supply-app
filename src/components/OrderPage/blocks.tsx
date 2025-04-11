import {Button} from '@basaldev/blocks-frontend-framework';
import React, {useEffect, useState} from 'react';

import {CustomOrder, OrderAction, OrderStatus} from '../../types/order';
import {parseOrderStatus} from '../../utils/orderFormatter';

export type ApplicationPageFooterProps = {
  onOrderModalReject: OrderAction;
  onOrderModalAccept: OrderAction;
  onOrderProcess: OrderAction;
  onOrderUnprocess: OrderAction;
  onChatOpen: OrderAction;
  order: CustomOrder;
};

export const ApplicationPageFooter = ({
  onOrderModalReject,
  onOrderModalAccept,
  onOrderProcess,
  onOrderUnprocess,
  onChatOpen,
  order,
}: ApplicationPageFooterProps) => {
  const [status, setStatus] = useState<OrderStatus>(parseOrderStatus(order.status));

  useEffect(() => {
    setStatus(parseOrderStatus(order.status));
  }, [order.status]);

  if (status === OrderStatus.CANCELED) {
    return null;
  }

  return (
    <React.Fragment>
      <form className="product-page-footer">
        {(status === OrderStatus.PROCESSING || status === OrderStatus.PENDING) && (
          <React.Fragment>
            {status === OrderStatus.PENDING && (
              <Button width="XL" fill="fill0" icon="bookmark_add" onClick={onOrderProcess}>
                検討中にする
              </Button>
            )}
            {status === OrderStatus.PROCESSING && (
              <Button width="XL" fill="fill0" icon="bookmark_remove" onClick={onOrderUnprocess}>
                検討中を解除
              </Button>
            )}
            <Button width="XL" fill="fill0" icon="cancel" onClick={onOrderModalReject}>
              不採用にする
            </Button>
            <Button width="XL" fill="fill" icon="check_circle" onClick={onOrderModalAccept}>
              選考を通過
            </Button>
          </React.Fragment>
        )}
        {status === OrderStatus.ACCEPTED && (
          <React.Fragment>
            <Button width="XL" fill="fill" icon="check_circle" onClick={onChatOpen}>
              メッセージを送る
            </Button>
          </React.Fragment>
        )}
      </form>
    </React.Fragment>
  );
};
