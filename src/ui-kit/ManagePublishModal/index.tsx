import {Modal} from '@basaldev/blocks-frontend-framework';

import {ManageProductStatusModal} from '../../hooks/product';
export type SubmitModalProps = {
  status: ManageProductStatusModal['type'];
  name: string;
  onClose: () => void;
  onSubmit: () => void;
};

export const ManagePublishModal = ({name, status, onClose, onSubmit}: SubmitModalProps) => {
  const texts: Record<
    ManageProductStatusModal['type'],
    {title: string; description: string; buttonColor: 'primary' | 'danger'; buttonLabel: string}
  > = {
    unarchive: {
      title: '公開解除',
      description: '公開解除しますか？',
      buttonColor: 'primary',
      buttonLabel: '公開解除',
    },
    private: {
      title: '非公開',
      description: '非公開しますか？',
      buttonColor: 'primary',
      buttonLabel: '非公開',
    },
    public: {
      title: '公開',
      description: '公開しますか？',
      buttonColor: 'primary',
      buttonLabel: '公開',
    },
    archive: {
      title: `「${name}」をアーカイブしますか？`,
      description:
        '求人をアーカイブに移動すると、応募者や興味ありの情報はすべて削除されます。アーカイブから復元しても、これらの情報は復元されませんのでご注意ください。',
      buttonColor: 'danger',
      buttonLabel: 'アーカイブ',
    },
  };

  const handleSubmit = () => {
    onSubmit();
    onClose();
  };

  return (
    <Modal
      displayModal={!!status}
      title={texts[status].title}
      description2={texts[status].description}
      contentFill="fill0"
      size="M"
      headerAlign="center"
      contentAlign="center"
      actionItemsAlign="center"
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
            label: texts[status].buttonLabel,
            onClick: handleSubmit,
            variant: 'solid',
            colorType: texts[status].buttonColor,
            size: 'M',
            textWeight: 'normal',
          },
        },
      ]}
    />
  );
};
