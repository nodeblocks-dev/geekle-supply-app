import {useEffect, useMemo, useState} from 'react';

import {errorMessages, successMessages} from '../../constants';
import {routes} from '../../routes';
import {translations} from '../../translations';
import {AppMiddleware, AppState, Attribute, Category, Toast, UpdateState} from '../../types/common';
import {CreateProduct} from '../../types/product';
import {getAttachmentRejectionErrorMessage} from '../../utils/common';
import {parseAttachmentRejectionError} from '../../utils/common';
import {
  validateArray,
  validateContractMonths,
  validateMultiLineField,
  validateRequired,
  validateRequiredMultiLineField,
  validateRequiredSingleLineField,
} from '../../utils/validation';
import {ResultRender} from '../types';
import {ConfigDataT, ProductManagePageResultData} from './types';

const validateMap = {
  id: undefined,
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

const getActiveField = (data: ConfigDataT, previousData: ConfigDataT): keyof ConfigDataT => {
  return Object.keys(data).filter(
    key => JSON.stringify(data[key as keyof ConfigDataT]) !== JSON.stringify(previousData[key as keyof ConfigDataT]),
  )[0] as keyof ConfigDataT;
};

const getInitialData = (product: AppState['product']) => {
  const imageUrl = product?.images?.[0]?.url;
  // @ts-expect-error todo: fix return type of the api
  const imageId = product?.images?.[0]?.id;

  const image = imageUrl && imageId ? {url: imageUrl || '', id: imageId || ''} : undefined;
  return {
    id: product?.id,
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
};

export const useManageProductPage = (
  state: AppState,
  middleware: AppMiddleware,
  updateState: UpdateState,
  toast: Toast,
  isUpdate?: boolean,
): ResultRender<ProductManagePageResultData> => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [configData, setConfigData] = useState<ConfigDataT>({});

  const onFormChangeFlag = (e?: KeyboardEvent | MouseEvent) => {
    //if event and not focus on input, return
    if (
      e &&
      !(e.target instanceof HTMLInputElement) &&
      !(e.target instanceof HTMLTextAreaElement) &&
      !(e.target instanceof HTMLSelectElement) &&
      !(e.target instanceof HTMLButtonElement) &&
      !(e.target instanceof HTMLLIElement)
    )
      return;

    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    //@ts-ignore
    if (state.isFormChanged) return;
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    //@ts-ignore
    updateState('isFormChanged', true);
  };
  //user used keyboard
  useEffect(() => {
    window.addEventListener('keydown', onFormChangeFlag, {passive: true});
    window.addEventListener('click', onFormChangeFlag, {passive: true});

    return () => {
      window.removeEventListener('keydown', onFormChangeFlag);
      window.removeEventListener('click', onFormChangeFlag);
    };
  }, []);

  useEffect(() => {
    if (!isUpdate) return;
    setConfigData(getInitialData(state?.product));
  }, [state?.product, isUpdate]);

  const [errors, setErrors] = useState<Record<keyof Omit<ConfigDataT, 'id'>, string>>({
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

  const onAtachmentModalClose = () => {
    setIsModalOpen(false);
  };

  const onAtachmentModalOpen = () => {
    setIsModalOpen(true);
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
    getActiveCategorySkills(
      extractSkills(configData),
      state?.categories || [],
      state?.attributes || [],
      configData.categoryId,
    ).length === 0;

  const {categoriesOptions, attributeItemOptions} = useMemo(() => {
    const attributesSkills = state?.attributes?.[0];

    const categoriesOptions = state?.categories?.map(category => ({
      label: translations.categories[category.name as keyof typeof translations.categories],
      value: category.id,
    }));

    const category = state?.categories?.find(category => category.id === configData.categoryId);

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
  }, [state?.categories, configData.categoryId, state?.attributes]);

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
        ? getActiveCategorySkills(extractSkills(values), state?.categories || [], state?.attributes || [], categoryId)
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

  const onSubmit = async (data: CreateProduct) => {
    try {
      let res;
      if (isUpdate) {
        if (!configData.id) throw new Error('Product ID is required');
        res = await middleware.onUpdateProduct(configData.id, {
          ...data,
        });
      } else {
        if (!state.sessionState?.tenantId) throw new Error('Tenant ID is required');
        res = await middleware.onCreateProduct(state.sessionState.tenantId, {
          ...data,
          variants: [
            {
              description: '',
              title: '',
              price: {
                amount: 0,
              },
              sku: '',
            },
          ],
        });
      }
      if (res.ok) {
        toast.success(successMessages.PRODUCT_CREATED);
        middleware.redirect(routes.productById(res.value.id));
        return;
      }
    } catch (error) {
      console.error(error);
      toast.error(errorMessages.COMMON_ERROR);
    }
  };

  const onUploadAttachment = async (file: File[]) => {
    if (!state.sessionState?.tenantId) {
      return undefined;
    }
    const mainFile = file[0];
    const res = await middleware.onCreateProductAttachment(state.sessionState.tenantId, mainFile);
    if (!res.ok) {
      toast.error(errorMessages.COMMON_ERROR);
      return undefined;
    }
    //todo: fix return type of the api
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    //@ts-ignore
    setConfigData({...configData, image: {url: res.value.url, id: res.value.id}});

    updateState('isLoading', true);

    await new Promise(resolve => {
      const image = new Image();
      image.src = res.value.url;
      image.onload = () => {
        resolve(true);
      };
      image.onerror = () => {
        resolve(false);
      };
    }).catch(e => {
      console.error(e);
    });
    onFormChangeFlag();
    updateState('isLoading', false);
    toast.success(successMessages.IMAGE_UPLOADED);
  };

  const onDeleteAttachment = async (): Promise<void> => {
    //todo: fix return type of the api
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    //@ts-ignore
    const id = state.productAttachment?.id || state?.product?.images?.[0]?.id;
    if (!state.sessionState?.tenantId || !id) return;

    const res = await middleware.onDeleteProductAttachment(state.sessionState.tenantId, id);
    if (!res.ok) {
      toast.error(errorMessages.COMMON_ERROR);
    } else {
      toast.success(successMessages.IMAGE_DELETED);
    }
    setIsModalOpen(false);
    onFormChangeFlag();
  };

  const onRejectAttachment = (_: File, message: string) => {
    const error = parseAttachmentRejectionError(message);
    const errorMessage = getAttachmentRejectionErrorMessage(error);
    toast.error(errorMessage);
  };

  return {
    type: 'render',
    data: {
      onSubmit,
      categories: state?.categories || [],
      attributes: state?.attributes || [],
      onUploadAttachment,
      onDeleteAttachment,
      onRejectAttachment,
      configData,
      onFormChange,
      categoriesOptions,
      attributeItemOptions,
      errors,
      onAtachmentModalOpen,
      onAtachmentModalClose,
      isModalOpen,
      hasEmptyRequiredFields,
      isFormValid,
      getActiveCategorySkills,
      extractSkills,
    },
  };
};
