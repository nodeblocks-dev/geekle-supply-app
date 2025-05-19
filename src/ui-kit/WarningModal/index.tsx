import {Modal} from '@basaldev/blocks-frontend-framework';

export type WarningModalProps = {
  onClose: () => void;
  onSubmit: () => void;
  title?: string;
  label?: string;
  color?: 'primary' | 'danger';
};

export const WarningModal = ({
  onClose,
  onSubmit,
  title = '編集中の内容を破棄しますか?',
  label = 'OK',
  color = 'primary',
}: WarningModalProps) => {
  return (
    <Modal
      displayModal={true}
      title={title}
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
            size: 'S',
            textWeight: 'normal',
          },
          button1: {
            label: label,
            onClick: onSubmit,
            variant: 'solid',
            colorType: color,
            size: 'M',
            textWeight: 'normal',
          },
        },
      ]}
    />
  );
};
