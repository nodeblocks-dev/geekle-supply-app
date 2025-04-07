import {Modal} from '@basaldev/blocks-frontend-framework';

export type WarningModalProps = {
  onClose: () => void;
  onSubmit: () => void;
};

export const WarningModal = ({onClose, onSubmit}: WarningModalProps) => {
  return (
    <Modal
      displayModal={true}
      title="画像を削除しますか？"
      contentFill="fill0"
      headerAlign="center"
      contentAlign="center"
      actionItemsAlign="center"
      size="M"
      actionItems={[
        {
          actionItemType: 'modalButtonPair',
          layout: 'horizontal',
          actionItemsLayout: 'default',
          button2: {
            label: 'キャンセル',
            onClick: onClose,
            variant: 'outline',
            size: 'M',
            textWeight: 'normal',
          },
          button1: {
            label: '削除',
            onClick: onSubmit,
            variant: 'solid',
            colorType: 'danger',
            size: 'M',
            textWeight: 'normal',
          },
        },
      ]}
    />
  );
};
