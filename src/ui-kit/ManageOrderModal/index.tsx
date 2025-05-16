import './style.css';

import {Modal} from '@basaldev/blocks-frontend-framework';

import {ManageOrderModalType} from '../../hooks/order';

type ManageOrderModalProps = {
  modal: ManageOrderModalType;
  onCancel: () => void;
  onSubmit: () => void;
};

export const ManageOrderModal = ({modal, onCancel, onSubmit}: ManageOrderModalProps) => {
  if (modal.type === 'reject') {
    return (
      <Modal
        displayModal={modal.type === 'reject'}
        contentFill="fill"
        headerAlign="center"
        contentAlign="center"
        titleIcon="cancel"
        title={`${modal.userName}を不採用にしますか？`}
        titleSize="M"
        paddingSize="M"
        description2="不採用にした応募を未対応、検討中に戻すことはできません。"
        size="M"
        actionItems={[
          {
            actionItemType: 'modalButtonPair',
            layout: 'horizontal',
            button2: {
              label: 'キャンセル',
              onClick: onCancel,
              colorType: 'secondary',
              textWeight: 'normal',
            },
            button1: {
              label: '不採用にする',
              onClick: () => {
                onCancel();
                onSubmit();
              },
              colorType: 'primary',
              textWeight: 'normal',
            },
          },
        ]}
      />
    );
  }
  return (
    <Modal
      displayModal={modal.type === 'accept'}
      contentFill="fill"
      headerAlign="center"
      contentAlign="center"
      titleIcon="check_circle"
      title={`${modal.userName}を選考通過にしますか？`}
      titleSize="M"
      paddingSize="M"
      description2="選考通過にした応募を未対応、検討中に戻すことはできません。"
      size="M"
      actionItems={[
        {
          actionItemType: 'modalButtonPair',
          layout: 'horizontal',
          button2: {
            label: 'キャンセル',
            onClick: onCancel,
            colorType: 'secondary',
            textWeight: 'normal',
          },
          button1: {
            label: '選考を通過',
            onClick: () => {
              onCancel();
              onSubmit();
            },
            colorType: 'primary',
            textWeight: 'normal',
          },
        },
      ]}
    />
  );
};
