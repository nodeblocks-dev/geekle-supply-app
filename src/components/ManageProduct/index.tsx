import './styles.css';

import {CreateProduct as CreateProductBlock} from '@nodeblocks/frontend-create-product-block';
import {Category} from '@nodeblocks/matching-app-domain';
import React, {useMemo, useState} from 'react';

import {translations} from '../../translations';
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
  address1: validateRequired,
  address2: validateRequired,
  work_start_time: validateRequired,
  work_end_time: validateRequired,
  additionalInformation: undefined,
  supports_remote_work: undefined,
  work_compensation: undefined,
  image: undefined,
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
  address1: string;
  address2: string;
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
  'address1',
  'address2',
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
  const [errors, setErrors] = useState<Record<keyof ConfigDataT, string>>({
    name: '',
    categoryId: '',
    compensation_type: '',
    compensation_amount: '',
    contract_months: '',
    description: '',
    position_requirements: '',
    skills: '',
    address1: '',
    address2: '',
    additionalInformation: '',
    supports_remote_work: '',
    work_compensation: '',
    work_start_time: '',
    work_end_time: '',
    image: '',
  });

  const defaultData = {
    name: product?.name,
    categoryId: product?.categoryId,
    compensation_type: product?.customFields?.compensation_type,
    compensation_amount: product?.customFields?.compensation_amount,
    contract_months: product?.customFields?.contract_months,
    description: product?.description,
    position_requirements: product?.customFields?.position_requirements,
    skills: product?.attributes?.[0]?.value as string[],
    address1: product?.addressLine1,
    address2: product?.addressLine2,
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
  };

  const [configData, setConfigData] = useState<ConfigDataT>(defaultData);

  const handleUploadAttachment = async (file: File[]) => {
    await onUploadAttachment(file);
  };

  const handleDeleteAttachment = async () => {
    await onDeleteAttachment();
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

  const {categoriesOptions, attributeItemOptions} = useMemo(() => {
    const attributesSkills = attributes?.[0];

    const categoriesOptions = categories.map(category => ({
      label: translations.categories[category.name as keyof typeof translations.categories],
      value: category.id,
    }));

    const category = categories.find(category => category.id === configData.categoryId);

    const attributeItemGroups = category
      ? attributesSkills?.itemGroups
          ?.filter(group => group.categoryIds?.includes(category.name))
          ?.map(group => group.key) || []
      : [];

    const attributeItemOptions = attributeItemGroups?.map(group => ({
      key: group,
      label: translations.skillGroups[group as keyof typeof translations.skillGroups],
      items:
        attributesSkills?.items
          ?.filter(skills => (skills?.groupName || '') === group)
          ?.map(item => ({
            key: item.key,
            label: item.value,
          })) || [],
    }));
    return {categoriesOptions, attributeItemOptions};
  }, [categories, configData.categoryId, attributes]);

  const formatSkills = (data: ConfigDataT) => {
    const skills = Object.keys(data)
      .filter(key => key.startsWith('skills_') && data[key as keyof ConfigDataT])
      .map(key => key.slice(7));

    return skills;
  };

  const validateInput = (name: keyof ConfigDataT, value: string & string[]) => {
    let errorMessage = '';
    if (validateMap[name]) {
      const res = validateMap[name](value);
      if (!res.isValid) {
        errorMessage = res.errorMessage || '';
      }
    }
    return errorMessage;
  };

  const getActiveField = (data: ConfigDataT, previousData: ConfigDataT): keyof ConfigDataT => {
    return Object.keys(data).filter(
      key => data[key as keyof ConfigDataT] !== previousData[key as keyof ConfigDataT],
    )[0] as keyof ConfigDataT;
  };

  const clearSkills = (data: ConfigDataT) => {
    return Object.fromEntries(Object.entries(data).filter(([key, _]) => !key.startsWith('skills_')));
  };

  const isFormValid = Object.entries(configData).every(([key, value]) => {
    return validateInput(key as keyof ConfigDataT, value as string & string[]) === '';
  });

  const onFormChange = (values: ConfigDataT) => {
    const skills = formatSkills(values);
    const cleanValues = clearSkills(values);

    cleanValues.skills = skills.length > 0 ? skills : defaultData.skills;
    const previousValues = {...configData};

    const activeField = getActiveField(cleanValues, previousValues);
    const errorMessage = validateInput(activeField, cleanValues[activeField] as string & string[]);

    setErrors({...errors, [activeField]: errorMessage});

    setConfigData(cleanValues);
  };

  return (
    <React.Fragment>
      <CreateProductBlock
        categoryOptions={categoriesOptions}
        onChange={(_, getValues) => onFormChange(getValues())}
        onSubmit={async forms => {
          const data = {
            ...configData,
            ...forms,
          };

          const skills = formatSkills(data);

          const obj = {
            name: data.name,
            categoryId: data.categoryId,
            description: data.description,
            additionalInformation: data.additionalInformation,
            attributes: [
              {
                attributeId: attributes?.[0]?.id,
                value: skills,
              },
            ],
            addressLine1: data.address1,
            addressLine2: data.address2,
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
        {({defaultBlocks, defaultBlockOrder}) => {
          return {
            blockOrder: defaultBlockOrder,
            blocks: {
              ...defaultBlocks,
              mainInfo: (
                <MainInfoBlock
                  isUploading={false}
                  handleDeleteAttachment={onAtachmentModalOpen}
                  handleUploadAttachment={handleUploadAttachment}
                  configData={defaultData}
                  errors={errors}
                />
              ),
              basicInfo: (
                <BasicInfoBlock
                  configData={configData}
                  defaultData={defaultData}
                  errors={errors}
                  skills={attributeItemOptions}
                />
              ),
              additionalInfo: <AdditionalInfoBlock defaultData={defaultData} errors={errors} />,
              actions: (
                <CreateProductBlock.Actions>
                  {({defaultBlockOrder, defaultBlocks}) => {
                    return {
                      blockOrder: defaultBlockOrder,
                      blocks: {
                        ...defaultBlocks,
                        submitButton: {
                          ...defaultBlocks.submitButton,
                          props: {
                            isDisabled: hasEmptyRequiredFields || !isFormValid,
                            icon: 'task_alt',
                            fill: 'fill',
                            type: 'submit',
                            children: '保存',
                          },
                        },
                      },
                    };
                  }}
                </CreateProductBlock.Actions>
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
