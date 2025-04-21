import './styles.css';

import {CreateProduct as CreateProductBlock, CreateProductActions} from '@nodeblocks/frontend-create-product-block';
import {Category} from '@nodeblocks/matching-app-domain';
import React, {useState} from 'react';

import {Attribute} from '../../types/common';
import {CreateProduct, CustomProduct} from '../../types/product';
import {WarningModal} from '../../ui-kit/WarningModal';
import {validateArray, validateNumber, validateRequired} from '../../utils/validation';
import {AdditionalInfoBlock, BasicInfoBlock, MainInfoBlock} from './blocks';

export type ProductCreateProps = {
  product?: CustomProduct;
  categories: Category[];
  attributes: Attribute[];
  onSubmit: (product: CreateProduct) => Promise<void>;
  onUploadAttachment: (file: File[]) => Promise<{url: string; id: string} | undefined>;
  onDeleteAttachment: () => Promise<boolean>;
};

const validateMap = {
  name: validateRequired,
  categoryId: validateRequired,
  compensation_type: validateRequired,
  compensation_amount: validateRequired,
  contract_months: validateNumber,
  description: validateRequired,
  position_requirements: validateRequired,
  skills: validateArray,
  addressLine1: validateRequired,
  addressLine2: validateRequired,
  work_start_time: validateRequired,
  work_end_time: validateRequired,
  additionalInformation: undefined,
  supports_remote_work: undefined,
  work_compensation: undefined,
};

const validateFields = (obj: object): {isValid: false; error: {field: string; message: string}} | {isValid: true} => {
  const error = {field: '', message: ''};
  Object.keys(validateMap).every(key => {
    const validate = validateMap[key as keyof typeof validateMap];
    if (validate) {
      const res = validate(obj[key as keyof typeof obj]);
      if (res.errorMessage) {
        error.field = key;
        error.message = res.errorMessage;
        return false;
      }
    }
    return true;
  });
  if (error.field) {
    return {isValid: false, error};
  }
  return {isValid: true};
};

export type ConfigDataT = Partial<{
  name: string;
  categoryId: string;
  compensation_type: string;
  compensation_amount: string;
  contract_months: number;
  description: string;
  position_requirements: string;
  skills: string[];
  addressLine1: string;
  addressLine2: string;
  additionalInformation: string;
  supports_remote_work: string[];
  work_compensation: string;
  work_start_time: string;
  work_end_time: string;
  image: {
    url: string;
    id: string;
  };
}>;

const requiredFields: (keyof ConfigDataT)[] = [
  'name',
  'categoryId',
  'compensation_type',
  'compensation_amount',
  'contract_months',
  'description',
  'position_requirements',
  'skills',
  'addressLine1',
  'addressLine2',
  'work_start_time',
  'work_end_time',
];

//todo: wait for remove control from the component
export const ManageProduct = ({
  product,
  categories,
  attributes,
  onSubmit,
  onUploadAttachment,
  onDeleteAttachment,
}: ProductCreateProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [error, setError] = useState<{field: string; message: string}>({field: '', message: ''});
  const [configData, setConfigData] = useState<ConfigDataT>({
    name: product?.name,
    categoryId: product?.categoryId,
    compensation_type: product?.customFields?.compensation_type,
    compensation_amount: product?.customFields?.compensation_amount,
    contract_months: product?.customFields?.contract_months,
    description: product?.description,
    position_requirements: product?.customFields?.position_requirements,
    skills: product?.attributes?.[0]?.value as string[],
    addressLine1: product?.addressLine1,
    addressLine2: product?.addressLine2,
    additionalInformation: product?.additionalInformation,
    supports_remote_work: product?.customFields?.supports_remote_work ? ['supports_remote_work'] : [],
    work_compensation: product?.customFields?.work_compensation,
    work_start_time: product?.customFields?.work_start_time,
    work_end_time: product?.customFields?.work_end_time,
    image: {
      url: product?.images?.[0]?.url || '',
      //todo: fix return type of the api
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      //@ts-ignore
      id: product?.images?.[0]?.id || '',
    },
  });

  const handleChangeConfig = (key: keyof ConfigDataT) => (value: string | null) => {
    if (key === 'categoryId') {
      setConfigData(prev => ({...prev, skills: [], [key]: value || ''}));
      return;
    }
    setConfigData(prev => ({...prev, [key]: value || ''}));
  };

  const handleSelectConfig = (key: keyof ConfigDataT) => (value: string[]) => {
    setConfigData(prev => ({...prev, [key]: value}));
  };

  const handleUploadAttachment = async (file: File[]) => {
    const result = await onUploadAttachment(file);
    if (result) {
      setConfigData(prev => ({...prev, image: {url: result.url, id: result.id}}));
    }
  };

  const handleDeleteAttachment = async () => {
    console.log('clicked');
    await onDeleteAttachment();
    setConfigData(prev => ({...prev, image: {url: '', id: ''}}));
    setIsModalOpen(false);
  };

  const onAtachmentModalClose = () => {
    setIsModalOpen(false);
  };

  const onAtachmentModalOpen = () => {
    setIsModalOpen(true);
  };

  const hasEmptyRequiredFields = requiredFields.some(field => {
    const value = configData[field];
    if (typeof value === 'string') {
      return value.trim() === '';
    }
    if (Array.isArray(value)) {
      return value.length === 0;
    }

    return !value;
  });

  return (
    <React.Fragment>
      <CreateProductBlock
        data={configData}
        onSubmit={async forms => {
          const data = {
            ...configData,
            ...forms,
          };
          const result = validateFields(data);
          if (!result.isValid) {
            setError(result.error);
            return;
          }

          const obj = {
            name: data.name,
            categoryId: data.categoryId,
            description: data.description,
            additionalInformation: data.additionalInformation,
            attributes: [
              {
                attributeId: attributes?.[0]?.id,
                value: data.skills,
              },
            ],
            addressLine1: data.addressLine1,
            addressLine2: data.addressLine2,
            customFields: {
              contract_months: Number(data.contract_months),
              position_requirements: data.position_requirements,
              supports_remote_work: Boolean((data.supports_remote_work || []).length > 0),
              work_compensation: data.work_compensation,
              work_start_time: data.work_start_time,
              work_end_time: data.work_end_time,
              compensation_amount: data.compensation_amount,
              compensation_type: data.compensation_type,
            },
            imageIds: configData.image?.id ? [configData.image?.id] : [],
          } as CreateProduct;

          await onSubmit(obj);
        }}
      >
        {({defaultBlocks, control}) => {
          return {
            blocks: {
              ...defaultBlocks,
              mainInfo: (
                <MainInfoBlock
                  control={control as never}
                  isUploading={false}
                  handleDeleteAttachment={onAtachmentModalOpen}
                  handleUploadAttachment={handleUploadAttachment}
                  configData={configData}
                  error={error}
                  handleChangeConfig={handleChangeConfig}
                />
              ),
              basicInfo: (
                <BasicInfoBlock
                  control={control as never}
                  configData={configData}
                  error={error}
                  categories={categories}
                  attributes={attributes}
                  handleSelectConfig={handleSelectConfig}
                  handleChangeConfig={handleChangeConfig}
                />
              ),
              additionalInfo: (
                <AdditionalInfoBlock
                  control={control as never}
                  configData={configData}
                  error={error}
                  handleChangeConfig={handleChangeConfig}
                  handleSelectConfig={handleSelectConfig}
                />
              ),
              actions: (
                <CreateProductActions
                  control={control}
                  buttons={{
                    submit: {
                      label: '保存',
                      icon: 'task_alt',
                      fill: 'fill',
                      type: 'submit',
                      disabled: hasEmptyRequiredFields,
                    },
                  }}
                  blockOrder={['submitButton']}
                />
              ),
            },
          };
        }}
      </CreateProductBlock>
      {isModalOpen && (
        <WarningModal
          onClose={onAtachmentModalClose}
          onSubmit={handleDeleteAttachment}
          title="画像を削除しますか?"
          label="削除"
          color="danger"
        />
      )}
    </React.Fragment>
  );
};
