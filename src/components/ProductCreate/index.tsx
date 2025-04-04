import './styles.css';

import {
  CheckboxField,
  InputText,
  ReactFormInputTime,
  Select,
  Spacing,
  Typography,
} from '@basaldev/blocks-frontend-framework';
import {
  CreateProduct as CreateProductBlock,
  CreateProductActions,
  CreateProductAdditionalInfo,
  CreateProductBasicInfo,
  CreateProductMainInfo,
} from '@nodeblocks/frontend-create-product-block';
import {Category} from '@nodeblocks/matching-app-domain';
import React, {useMemo, useState} from 'react';

import {compensationAmountValues, compensationTypeValues, prefecturesOptions} from '../../constants';
import {translations} from '../../translations';
import {Attribute} from '../../types/common';
import {CreateProduct} from '../../types/product';
import {validateArray, validateNumber, validateRequired} from '../../utils/validation';

export type ProductCreateProps = {
  categories: Category[];
  attributes: Attribute[];
  onCreate: (product: CreateProduct) => Promise<void>;
  onUploadAttachment: (file: File[]) => Promise<string | undefined>;
  onDeleteAttachment: () => Promise<boolean>;
};

const styleWithWidth = {
  width: '100%',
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
  console.log(error);
  if (error.field) {
    return {isValid: false, error};
  }
  return {isValid: true};
};

//todo: wait for remove control from the component
export const ProductCreate = ({
  categories,
  attributes,
  onCreate,
  onUploadAttachment,
  onDeleteAttachment,
}: ProductCreateProps) => {
  const [error, setError] = useState<{field: string; message: string}>({field: '', message: ''});
  const [configData, setConfigData] = useState<Record<string, unknown>>({});
  const [isUploading, setIsUploading] = useState(false);

  const handleChangeConfig = (key: string) => (value: string | null) => {
    setConfigData(prev => ({...prev, [key]: value || ''}));
  };

  const handleSelectConfig = (key: string) => (value: string[]) => {
    setConfigData(prev => ({...prev, [key]: value}));
  };

  const handleUploadAttachment = async (file: File[]) => {
    setIsUploading(true);
    const url = await onUploadAttachment(file);
    setConfigData(prev => ({...prev, url: url}));
    setIsUploading(false);
  };

  const handleDeleteAttachment = async () => {
    setIsUploading(true);
    await onDeleteAttachment();
    setConfigData(prev => ({...prev, url: ''}));
    setIsUploading(false);
  };

  const compensationAmountOptions = configData?.compensation_type
    ? compensationAmountValues[configData.compensation_type as keyof typeof compensationAmountValues]
    : [];

  const {categoriesOptions, attributeItemOptions, attributesSkills} = useMemo(() => {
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
    return {categoriesOptions, attributeItemOptions, attributesSkills};
  }, [categories, configData.categoryId, attributes]);

  return (
    <CreateProductBlock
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
              attributeId: attributesSkills?.id,
              value: data.skills,
            },
          ],
          addressLine1: data.addressLine1,
          addressLine2: data.addressLine2,
          customFields: {
            contract_months: Number(data.contract_months),
            position_requirements: data.position_requirements,
            supports_remote_work: data.supports_remote_work?.length > 0,
            work_compensation: data.work_compensation,
            work_start_time: data.work_start_time,
            work_end_time: data.work_end_time,
            compensation_amount: data.compensation_amount,
            compensation_type: data.compensation_type,
          },
        } as CreateProduct;

        await onCreate(obj);
      }}
    >
      {({defaultBlocks, control}) => {
        return {
          blocks: {
            ...defaultBlocks,
            mainInfo: (
              <CreateProductMainInfo
                fieldOptions={{
                  labels: {
                    beforeUploadMessage: 'タイトル画像を追加する',
                    beforeUploadSubtitle: '推奨サイズ : 1368×540',
                    duringUploadMessage: '画像をアップロードしています',
                    afterUploadOptionsButton: '画像をアップロードする',
                    deleteFileButton: '画像を削除する',
                  },
                  actions: {
                    onClearAttachment: handleDeleteAttachment,
                    onDropAttachment: handleUploadAttachment,
                  },
                  uploadState: isUploading
                    ? {percentage: 0.33, type: 'uploadSingleFile'}
                    : configData.url
                      ? {url: configData.url as string, type: 'completeDisplayImage'}
                      : undefined,
                }}
                blockOrder={['uploadImage', 'nameField']}
                control={control}
              >
                {({defaultBlocks}) => {
                  return {
                    blocks: {
                      ...defaultBlocks,
                      nameField: (
                        <InputText
                          name={'name'}
                          label="タイトル"
                          placeholder="週3日勤務！美容系新規サービス立ち上げを支えるエンジニアを募集"
                          characterLimit={100}
                          isRequired
                          onChange={handleChangeConfig('name')}
                          errorText={error.field === 'name' ? error.message : ''}
                        />
                      ),
                    },
                  };
                }}
              </CreateProductMainInfo>
            ),
            basicInfo: (
              <CreateProductBasicInfo title="基本情報" control={control}>
                {({defaultBlocks}) => {
                  return {
                    blocks: {
                      ...defaultBlocks,
                      categories: (
                        <Select
                          isRequired
                          name="categoryId"
                          label="募集職種"
                          placeholder="募集職種を選択してください"
                          selectOptionValues={categoriesOptions}
                          onChange={handleChangeConfig('categoryId')}
                          errorText={error.field === 'categoryId' ? error.message : ''}
                        />
                      ),
                      compensation: (
                        <Spacing direction="row" gapSize="M">
                          <Select
                            name={'compensation_type'}
                            isRequired
                            label="希望報酬タイプ"
                            placeholder="希望報酬タイプを選択してください"
                            selectOptionValues={compensationTypeValues}
                            onChange={handleChangeConfig('compensation_type')}
                            errorText={error.field === 'compensation_type' ? error.message : ''}
                          />
                          <Select
                            name={'compensation_amount'}
                            isRequired
                            label="報酬額"
                            placeholder="報酬額を入力してください"
                            selectOptionValues={compensationAmountOptions}
                            isDisabled={!configData.compensation_type}
                            onChange={handleChangeConfig('compensation_amount')}
                            errorText={error.field === 'compensation_amount' ? error.message : ''}
                          />
                        </Spacing>
                      ),
                      contract_duration: (
                        <Spacing direction="row" gapSize="M">
                          <InputText
                            name={'contract_months'}
                            isRequired
                            label="契約期間"
                            placeholder="契約期間を入力してください"
                            postfixText="ヶ月"
                            onChange={handleChangeConfig('contract_months')}
                            errorText={error.field === 'contract_months' ? error.message : ''}
                          />
                          <div style={styleWithWidth} />
                        </Spacing>
                      ),
                      attributes: (
                        <Spacing gapSize="M">
                          <Typography weight="bold" size="S">
                            スキル要件<Typography color="error">*</Typography>
                          </Typography>
                          {configData.categoryId ? (
                            <React.Fragment>
                              {attributeItemOptions.map(group => (
                                <CheckboxField
                                  key={group.key}
                                  cols={4}
                                  fill="outline"
                                  label={group.label}
                                  items={group.items.map(item => ({
                                    key: item.key,
                                    label: item.label,
                                  }))}
                                  labelWeight="regular"
                                  value={(configData.skills as string[]) || []}
                                  onChange={handleSelectConfig('skills')}
                                />
                              ))}
                              {error.field === 'skills' && (
                                <Typography type="paragraph" weight="bold" color="error" size="S">
                                  {error.message}
                                </Typography>
                              )}
                            </React.Fragment>
                          ) : (
                            <Typography type="paragraph" weight="bold" size="S">
                              スキル要件を選択してください
                            </Typography>
                          )}
                        </Spacing>
                      ),
                      description: (
                        <InputText
                          name={'description'}
                          isRequired
                          inputType="multiline"
                          label="業務内容"
                          placeholder=" 業務内容を入力してください"
                          onChange={handleChangeConfig('description')}
                          errorText={error.field === 'description' ? error.message : ''}
                        />
                      ),
                      positionRequirements: (
                        <InputText
                          name={'position_requirements'}
                          isRequired
                          inputType="multiline"
                          label="募集要項"
                          placeholder=" 募集要項を入力してください"
                          onChange={handleChangeConfig('position_requirements')}
                          errorText={error.field === 'position_requirements' ? error.message : ''}
                        />
                      ),
                    },

                    blockOrder: [
                      'title',
                      'categories',
                      'compensation',
                      'contract_duration',
                      'description',
                      'positionRequirements',
                      'attributes',
                    ],
                  };
                }}
              </CreateProductBasicInfo>
            ),
            additionalInfo: (
              <CreateProductAdditionalInfo title="条件" control={control}>
                {({defaultBlocks}) => {
                  return {
                    blocks: {
                      ...defaultBlocks,
                      locationField: (
                        <Spacing gapSize="S">
                          <Typography size="S" weight="bold">
                            勤務地
                          </Typography>
                          <Spacing direction="row" gapSize="M">
                            <Select
                              name={'addressLine1'}
                              label="都道府県"
                              isRequired
                              placeholder="都道府県を選択してください"
                              selectOptionValues={prefecturesOptions}
                              labelWeight="regular"
                              onChange={handleChangeConfig('addressLine1')}
                              errorText={error.field === 'addressLine1' ? error.message : ''}
                            />
                            <InputText
                              name={'addressLine2'}
                              label="市区町村"
                              isRequired
                              placeholder="市区町村を選択してください"
                              labelWeight="regular"
                              onChange={handleChangeConfig('addressLine2')}
                              errorText={error.field === 'addressLine2' ? error.message : ''}
                            />
                          </Spacing>
                        </Spacing>
                      ),
                      additionalInformation: (
                        <Spacing gapSize="XS">
                          <InputText
                            name={'additionalInformation'}
                            label={'勤務地に関する備考'}
                            placeholder="勤務地に関する備考を入力"
                            inputType={'multiline'}
                            onChange={handleChangeConfig('additionalInformation')}
                            errorText={error.field === 'additionalInformation' ? error.message : ''}
                          />
                        </Spacing>
                      ),
                      supports_remote_work: (
                        <CheckboxField
                          value={(configData.supports_remote_work as string[]) || []}
                          name={'supports_remote_work'}
                          fill={'outline'}
                          cols={1}
                          items={[
                            {
                              key: 'supports_remote_work',
                              label: 'リモートワーク',
                            },
                          ]}
                          onChange={handleSelectConfig('supports_remote_work')}
                          errorText={error.field === 'supports_remote_work' ? error.message : ''}
                        />
                      ),
                      worktime: (
                        <Spacing direction="row" gapSize="M">
                          <div style={styleWithWidth}>
                            <ReactFormInputTime
                              name={'work_start_time'}
                              label={'勤務開始時間'}
                              isRequired
                              control={control}
                            />
                            {error.field === 'work_start_time' && (
                              <Typography type="paragraph" weight="bold" color="error" size="S">
                                {error.message}
                              </Typography>
                            )}
                          </div>
                          <div style={styleWithWidth}>
                            <ReactFormInputTime
                              name={'work_end_time'}
                              label={'勤務終了時間'}
                              isRequired
                              control={control}
                              errorText={error.field === 'work_end_time' ? error.message : ''}
                            />
                            {error.field === 'work_end_time' && (
                              <Typography type="paragraph" weight="bold" color="error" size="S">
                                {error.message}
                              </Typography>
                            )}
                          </div>
                        </Spacing>
                      ),
                      employee_benefits: (
                        <Spacing gapSize="XS">
                          <InputText
                            name={'work_compensation'}
                            label={'待遇・福利厚生'}
                            inputType={'multiline'}
                            onChange={handleChangeConfig('work_compensation')}
                            errorText={error.field === 'work_compensation' ? error.message : ''}
                          />
                        </Spacing>
                      ),
                    },
                    blockOrder: [
                      'title',
                      'locationField',
                      'supports_remote_work',
                      'additionalInformation',
                      'worktime',
                      'employee_benefits',
                    ],
                  };
                }}
              </CreateProductAdditionalInfo>
            ),
            actions: (
              <CreateProductActions
                buttons={{
                  submit: {
                    label: '保存',
                    icon: 'task_alt',
                    fill: 'fill',
                    type: 'submit',
                  },
                }}
                blockOrder={['submitButton']}
              />
            ),
          },
        };
      }}
    </CreateProductBlock>
  );
};
