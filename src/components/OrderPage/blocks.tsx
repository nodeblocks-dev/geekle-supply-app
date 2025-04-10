import {Button} from '@basaldev/blocks-frontend-framework';
import {Modal} from '@basaldev/blocks-frontend-framework';
import React, {useEffect, useState} from 'react';

import {CustomOrder, OrderAction, OrderStatus} from '../../types/order';
import {parseOrderStatus} from '../../utils/orderFormatter';

export type ApplicationPageFooterProps = {
  onOrderReject: OrderAction;
  onOrderAccept: OrderAction;
  onOrderProcess: OrderAction;
  onOrderUnprocess: OrderAction;
  order: CustomOrder;
};

export const ApplicationPageFooter = ({
  onOrderReject,
  onOrderAccept,
  onOrderProcess,
  onOrderUnprocess,
  order,
}: ApplicationPageFooterProps) => {
  const [status, setStatus] = useState<OrderStatus>(parseOrderStatus(order.status));
  const [displayRejectModal, setDisplayRejectModal] = useState(false);
  const [displayAcceptModal, setDisplayAcceptModal] = useState(false);

  useEffect(() => {
    setStatus(parseOrderStatus(order.status));
  }, [order.status]);

  const organizationId = order.organization.id || '';
  const userName = order.customer?.name || '';

  if (status === OrderStatus.CANCELED) {
    return null;
  }

  return (
    <React.Fragment>
      <form className="product-page-footer">
        {(status === OrderStatus.PROCESSING || status === OrderStatus.PENDING) && (
          <React.Fragment>
            {status === OrderStatus.PENDING && (
              <Button
                width="XL"
                fill="fill0"
                icon="bookmark_add"
                onClick={() => onOrderProcess(order.id, organizationId, userName)}
              >
                検討中にする
              </Button>
            )}
            {status === OrderStatus.PROCESSING && (
              <Button
                width="XL"
                fill="fill0"
                icon="bookmark_remove"
                onClick={() => onOrderUnprocess(order.id, organizationId, userName)}
              >
                検討中を解除
              </Button>
            )}
            <Button width="XL" fill="fill0" icon="cancel" onClick={() => setDisplayRejectModal(true)}>
              不採用にする
            </Button>
            <Button width="XL" fill="fill" icon="check_circle" onClick={() => setDisplayAcceptModal(true)}>
              選考を通過
            </Button>
          </React.Fragment>
        )}
        {status === OrderStatus.ACCEPTED && (
          <React.Fragment>
            <Button
              width="XL"
              fill="fill"
              icon="check_circle"
              onClick={() => onOrderAccept(order.id, organizationId, userName)}
            >
              メッセージを送る
            </Button>
          </React.Fragment>
        )}
      </form>
      <Modal
        displayModal={displayRejectModal}
        contentFill="fill"
        headerAlign="center"
        contentAlign="center"
        titleIcon="cancel"
        title={`${userName}を不採用にしますか？`}
        titleSize="M"
        paddingSize="M"
        description2="不採用にした応募を未対応、検討中に戻すことはできません。"
        size="L"
        actionItems={[
          {
            actionItemType: 'modalButtonPair',
            layout: 'horizontal',
            button2: {
              label: 'キャンセル',
              onClick: () => setDisplayRejectModal(false),
              colorType: 'secondary',
              textWeight: 'normal',
            },
            button1: {
              label: '不採用にする',
              onClick: () => {
                setDisplayRejectModal(false);
                onOrderReject(order.id, organizationId, userName);
              },
              colorType: 'primary',
              textWeight: 'normal',
            },
          },
        ]}
      />
      <Modal
        displayModal={displayAcceptModal}
        contentFill="fill"
        headerAlign="center"
        contentAlign="center"
        titleIcon="check_circle"
        title={`${userName}を選考通過にしますか？`}
        titleSize="M"
        paddingSize="M"
        description2="選考通過にした応募を未対応、検討中に戻すことはできません。"
        size="L"
        actionItems={[
          {
            actionItemType: 'modalButtonPair',
            layout: 'horizontal',
            button2: {
              label: 'キャンセル',
              onClick: () => setDisplayAcceptModal(false),
              colorType: 'secondary',
              textWeight: 'normal',
            },
            button1: {
              label: '選考を通過',
              onClick: () => {
                setDisplayAcceptModal(false);
                onOrderAccept(order.id, organizationId, userName);
              },
              colorType: 'primary',
              textWeight: 'normal',
            },
          },
        ]}
      />
    </React.Fragment>
  );
};
