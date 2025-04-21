import './styles.css';

import {InputDate, InputTime, Modal, Spacing, Typography} from '@basaldev/blocks-frontend-framework';
import {useState} from 'react';

import {ManageProductStatusModal} from '../../hooks/product';
import {ScheduleTimeData} from '../../types/product';
import {CustomProduct} from '../../types/product';
import {formatDate, getTime, setTimeToDate} from '../../utils/dateFormatter';
export type BaseSubmitModalProps = {
  product: CustomProduct;
  onClose: () => void;
};

export type StandardSubmitModalProps = BaseSubmitModalProps & {
  status: Exclude<ManageProductStatusModal['type'], 'schedule'>;
  onSubmit: () => void;
};

export type ScheduleSubmitModalProps = BaseSubmitModalProps & {
  status: 'schedule';
  onSubmit: (data: ScheduleTimeData) => void;
};

export type SubmitModalProps = StandardSubmitModalProps | ScheduleSubmitModalProps;

export type ManagePublishModalTexts = Partial<
  Record<
    ManageProductStatusModal['type'],
    {title: string; description: string; buttonColor: 'primary' | 'danger'; buttonLabel: string}
  >
>;

export const ManagePublishModal = ({product, status, onClose, onSubmit}: SubmitModalProps) => {
  const initialStartTime = getTime(product.publication.since);
  const initialEndTime = getTime(product.publication.until);
  const [time, setTime] = useState<ScheduleTimeData>({
    start_date: initialStartTime.date,
    end_date: initialEndTime.date,
    start_time: initialStartTime.time,
    end_time: initialEndTime.time,
  });

  const handleChange = (value: string | null, name?: string) => {
    if (!name) return;
    setTime({...time, [name]: value || ''});
  };

  const texts: ManagePublishModalTexts = {
    private: {
      title: '公開中の求人を非公開にしますか？',
      description: '',
      buttonColor: 'primary',
      buttonLabel: '非公開にする',
    },
    public: {
      title: '公開',
      description: '公開しますか？',
      buttonColor: 'primary',
      buttonLabel: '公開',
    },
    archive: {
      title: `「${product.name}」をアーカイブしますか？`,
      description:
        '求人をアーカイブに移動すると、応募者や興味ありの情報はすべて削除されます。アーカイブから復元しても、これらの情報は復元されませんのでご注意ください。',
      buttonColor: 'danger',
      buttonLabel: 'アーカイブ',
    },
  };

  const handleSubmit = () => {
    onClose();
    if (status === 'schedule') {
      onSubmit({
        start_date: time.start_date,
        end_date: time.end_date,
        start_time: time.start_time,
        end_time: time.end_time,
      });
      return;
    }
    onSubmit();
  };

  const start = setTimeToDate(time.start_date, time.start_time || '00:00');
  const end = setTimeToDate(time.end_date, time.end_time || '23:59');

  const isStartLowerThanEnd = !time.start_date || !time.end_date ? true : start < end;

  if (status === 'schedule') {
    return (
      <Modal
        displayModal={!!status}
        title={'公開期間'}
        description={`公開期間になると求人が公開されます。\n公開開始日時を指定しない場合は即時公開となります。`}
        contentFill="fill0"
        size="L"
        headerAlign="left"
        contentAlign="left"
        actionItemsAlign="center"
        contentPadding={false}
        content={
          <Spacing direction="column" alignItems="center">
            <Spacing className="publish-input-date-container" direction="row" alignItems="center">
              <InputDate
                className="publish-input-date"
                minDate={new Date().toISOString().split('T')[0]}
                showTodayButton={false}
                name="start_date"
                label="公開開始日"
                placeholder="公開開始日を選択"
                value={time.start_date}
                onChange={handleChange}
              />
              <InputTime
                name="start_time"
                label="公開開始時間"
                timePicker="native"
                value={time.start_date ? time.start_time : ''}
                isDisabled={!time.start_date}
                onChange={handleChange}
              />
            </Spacing>
            <Spacing className="publish-input-date-container" direction="row" alignItems="center">
              <InputDate
                className="publish-input-date"
                minDate={new Date().toISOString().split('T')[0]}
                showTodayButton={false}
                name="end_date"
                label="公開終了日"
                placeholder="公開終了日を選択"
                value={time.end_date}
                onChange={handleChange}
              />
              <InputTime
                name="end_time"
                label="公開終了時間"
                timePicker="native"
                value={time.end_date ? time.end_time : ''}
                isDisabled={!time.end_date}
                onChange={handleChange}
              />
            </Spacing>
            {!isStartLowerThanEnd && (
              <Typography color="error">公開開始日時が公開終了日時より前になっています。</Typography>
            )}
          </Spacing>
        }
        actionItems={[
          {
            actionItemType: 'modalButtonPair',
            layout: 'horizontal',
            actionItemsLayout: 'largeAlignRight',
            button2: {
              label: '閉じる',
              onClick: onClose,
              variant: 'outline',
              size: 'M',
              textWeight: 'normal',
            },
            button1: {
              label: '保存',
              onClick: handleSubmit,
              isDisabled: !isStartLowerThanEnd,
              variant: 'solid',
              colorType: 'primary',
              size: 'M',
              textWeight: 'normal',
            },
          },
        ]}
      />
    );
  }

  if (status === 'public') {
    return (
      <Modal
        displayModal={!!status}
        title={'求人を公開しますか？'}
        description={`公開期間になると求人が公開されます。\n公開開始日時を指定しない場合は即時公開となります。`}
        contentFill="fill0"
        size="M"
        headerAlign="left"
        contentAlign="left"
        actionItemsAlign="center"
        contentPadding={false}
        content={
          <Spacing className="publish-modal-content" direction="row" alignItems="start">
            <Typography weight="bold">
              公開期間 :{' '}
              <Typography>
                {formatDate(product.publication.since, true)} 〜 {formatDate(product.publication.until, true)}
              </Typography>
            </Typography>
          </Spacing>
        }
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
              label: '公開',
              onClick: handleSubmit,
              variant: 'solid',
              colorType: 'primary',
              size: 'M',
              textWeight: 'normal',
            },
          },
        ]}
      />
    );
  }

  return (
    <Modal
      displayModal={!!status}
      title={texts?.[status]?.title}
      description2={texts?.[status]?.description}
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
            label: texts?.[status]?.buttonLabel,
            onClick: handleSubmit,
            variant: 'solid',
            colorType: texts?.[status]?.buttonColor,
            size: 'M',
            textWeight: 'normal',
          },
        },
      ]}
    />
  );
};
