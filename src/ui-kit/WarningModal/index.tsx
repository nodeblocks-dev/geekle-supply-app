import {Modal} from '@basaldev/blocks-frontend-framework';

export type WarningModalProps = {
  onClose: () => void;
  onSubmit: () => void;
};

export const WarningModal = ({onClose, onSubmit}: WarningModalProps) => {
  return (
    <Modal
      displayModal={true}
      title="編集中の内容を破棄しますか?"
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
            label: 'OK',
            onClick: onSubmit,
            variant: 'solid',
            colorType: 'primary',
            size: 'M',
            textWeight: 'normal',
          },
        },
      ]}
    />
  );
};
