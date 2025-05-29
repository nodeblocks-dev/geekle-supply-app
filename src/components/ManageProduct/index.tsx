import './styles.css';

import {CreateProduct as CreateProductBlock} from '@nodeblocks/frontend-create-product-block';
import {Category} from '@nodeblocks/matching-app-domain';
import React, {useMemo, useState} from 'react';

import {translations} from '../../translations';
import {Attribute} from '../../types/common';
import {CreateProduct, CustomProduct} from '../../types/product';
import {WarningModal} from '../../ui-kit/WarningModal';
import {
  validateArray,
  validateContractMonths,
  validateMultiLineField,
  validateRequired,
  validateRequiredMultiLineField,
  validateRequiredSingleLineField,
} from '../../utils/validation';
import {AdditionalInfoBlock, BasicInfoBlock, MainInfoBlock} from './blocks';

export type ProductCreateProps = {
  product?: CustomProduct;
  categories: Category[];
  attributes: Attribute[];
  onSubmit: (product: CreateProduct) => Promise<void>;
  onUploadAttachment: (file: File[]) => Promise<{url: string; id: string} | undefined>;
  onDeleteAttachment: () => Promise<boolean>;
  onRejectAttachment: (file: File, message: string) => void;
};

const validateMap = {
  name: validateRequiredSingleLineField,
  categoryId: validateRequired,
  compensation_type: validateRequired,
  compensation_amount: validateRequired,
  contract_months: validateContractMonths,
  description: validateRequiredMultiLineField,
  position_requirements: validateRequiredMultiLineField,
  skills: validateArray,
  address1: validateRequired,
  address2: validateRequiredSingleLineField,
  work_start_time: validateRequired,
  work_end_time: validateRequired,
  additionalInformation: validateMultiLineField,
  supports_remote_work: undefined,
  work_compensation: validateMultiLineField,
  image: undefined,
};

export type ConfigDataT = Partial<{
  name: string;
  categoryId: string;
  compensation_type: string;
  compensation_amount: string;
  contract_months: string;
  description: string;
  position_requirements: string;
  skills: string[];
  address1: string;
  address2: string;
  additionalInformation: string;
  supports_remote_work: boolean;
  work_compensation: string;
  work_start_time: string;
  work_end_time: string;
  image: {
    url?: string;
    id?: string;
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
  onRejectAttachment,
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

  const imageUrl = product?.images?.[0]?.url;
  // @ts-expect-error todo: fix return type of the api
  const imageId = product?.images?.[0]?.id;
  const image = imageUrl && imageId ? {url: imageUrl, id: imageId} : undefined;

  const defaultData = {
    name: product?.name,
    categoryId: product?.categoryId,
    compensation_type: product?.customFields?.compensation_type,
    compensation_amount: product?.customFields?.compensation_amount,
    contract_months: product?.customFields?.contract_months?.toString(),
    description: product?.description,
    position_requirements: product?.customFields?.position_requirements,
    address1: product?.addressLine1,
    address2: product?.addressLine2,
    additionalInformation: product?.additionalInformation,
    supports_remote_work: product?.customFields?.supports_remote_work ?? false,
    work_compensation: product?.customFields?.work_compensation,
    work_start_time: product?.customFields?.work_start_time,
    work_end_time: product?.customFields?.work_end_time,
    image,
    ...Object.fromEntries((product?.attributes?.[0]?.value as string[])?.map(key => ['skills_' + key, true]) ?? []),
  };

  const [configData, setConfigData] = useState<ConfigDataT>(defaultData);

  const handleUploadAttachment = async (file: File[]) => {
    const res = await onUploadAttachment(file);
    if (res) {
      setConfigData({...configData, image: res});
    }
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

  const getActiveCategorySkills = (
    skills: string[],
    categories: Category[],
    attributes: Attribute[],
    categoryId?: string,
  ) => {
    if (!categoryId) return [];
    const categoryName = categories.find(category => category.id === categoryId)?.name;
    if (!categoryName) return [];

    const validGroupNames = attributes[0]?.itemGroups
      ?.filter(item => item.categoryIds?.includes(categoryName))
      .map(({key}) => key);
    if (!validGroupNames) return [];

    const validSkills = attributes[0]?.items
      ?.filter(item => item.groupName && validGroupNames.includes(item.groupName))
      ?.map(({key}) => key);
    if (!validSkills) return [];

    return skills.filter(skill => validSkills.includes(skill));
  };

  const extractSkills = (data: ConfigDataT) => {
    const skills = Object.keys(data)
      .filter(key => key.startsWith('skills_') && data[key as keyof ConfigDataT])
      .map(key => key.slice(7));

    return skills;
  };

  const hasEmptyRequiredFields =
    requiredFields.some(field => {
      const value = configData[field];
      if (typeof value === 'string') {
        return value.trim() === '';
      }

      if (Array.isArray(value)) {
        return value.length === 0;
      }

      return !value;
    }) ||
    getActiveCategorySkills(extractSkills(configData), categories, attributes, configData.categoryId).length === 0;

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
      key => JSON.stringify(data[key as keyof ConfigDataT]) !== JSON.stringify(previousData[key as keyof ConfigDataT]),
    )[0] as keyof ConfigDataT;
  };

  const isFormValid = Object.entries(configData).every(([key, value]) => {
    return validateInput(key as keyof ConfigDataT, value as string & string[]) === '';
  });

  const onFormChange = (values: ConfigDataT) => {
    const previousValues = {...configData};
    const activeField = getActiveField(values, previousValues);

    const validateField = (field: keyof ConfigDataT, categoryId?: string) => {
      const isSkillField = field?.toString().includes('skills_');
      const fieldToValidate = isSkillField ? 'skills' : field;
      const valueToValidate = isSkillField
        ? getActiveCategorySkills(extractSkills(values), categories, attributes, categoryId)
        : values[field];
      return {
        field: fieldToValidate,
        value: valueToValidate,
      };
    };

    const {field, value} = validateField(activeField, values.categoryId);
    const errorMessage = validateInput(field, value as string & string[]);

    setErrors({...errors, [field]: errorMessage});
    setConfigData({...values, image: previousValues.image});
  };

  return (
    <React.Fragment>
      <CreateProductBlock
        categoryOptions={categoriesOptions}
        onChange={(_, getValues) => onFormChange(getValues())}
        defaultData={defaultData}
        onUploadAttachment={handleUploadAttachment}
        onClearAttachment={onDeleteAttachment}
        onRejectAttachment={onRejectAttachment}
        onSubmit={async forms => {
          const data = {
            ...configData,
            ...forms,
          };

          // since the checkbox are not controlled, we need to prepare the skills for the submit
          // by removing skills that are not in the valid group
          const skills = getActiveCategorySkills(extractSkills(data), categories, attributes, data.categoryId);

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
              supports_remote_work: data.supports_remote_work,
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
                  errors={errors}
                />
              ),
              basicInfo: <BasicInfoBlock configData={configData} errors={errors} skills={attributeItemOptions} />,
              additionalInfo: <AdditionalInfoBlock errors={errors} />,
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
