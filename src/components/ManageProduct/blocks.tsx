import {
  CheckboxField,
  InputText,
  ReactFormInputTime,
  Select,
  Spacing,
  Typography,
} from '@basaldev/blocks-frontend-framework';
import {
  CreateProductAdditionalInfo,
  CreateProductBasicInfo,
  CreateProductMainInfo,
} from '@nodeblocks/frontend-create-product-block';
import React, {useMemo} from 'react';
import {Control} from 'react-hook-form';

import {compensationAmountValues, compensationTypeValues, prefecturesOptions} from '../../constants';
import {translations} from '../../translations';
import {Attribute, Category} from '../../types/common';
import {ConfigDataT} from './index';

export type MainInfoBlockProps = {
  control: Control<ConfigDataT>;
  isUploading: boolean;
  configData: ConfigDataT;

  error: {field: string; message: string};
  handleChangeConfig: (key: keyof ConfigDataT) => (value: string | null) => void;
  handleDeleteAttachment: () => void;
  handleUploadAttachment: (file: File[]) => void;
};

export const MainInfoBlock = ({
  control,
  isUploading,
  handleDeleteAttachment,
  handleUploadAttachment,
  error,
  handleChangeConfig,
  configData,
}: MainInfoBlockProps) => {
  return (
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
          : configData.image?.url
            ? {url: configData.image.url as string, type: 'completeDisplayImage'}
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
                value={configData.name}
                onChange={handleChangeConfig('name')}
                errorText={error.field === 'name' ? error.message : ''}
              />
            ),
          },
        };
      }}
    </CreateProductMainInfo>
  );
};

export type BasicInfoBlockProps = {
  control: Control<ConfigDataT>;
  configData: ConfigDataT;
  error: {field: string; message: string};
  categories: Category[];
  attributes: Attribute[];
  handleChangeConfig: (key: keyof ConfigDataT) => (value: string | null) => void;
  handleSelectConfig: (key: keyof ConfigDataT) => (value: string[]) => void;
};

const styleWithWidth = {
  width: '100%',
};

export const BasicInfoBlock = ({
  control,
  configData,
  error,
  categories,
  attributes,
  handleChangeConfig,
  handleSelectConfig,
}: BasicInfoBlockProps) => {
  const compensationAmountOptions = configData?.compensation_type
    ? compensationAmountValues[configData.compensation_type as keyof typeof compensationAmountValues]
    : [];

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

  return (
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
                value={configData.categoryId}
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
                  value={configData.compensation_type}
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
                  value={configData.compensation_amount}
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
                  value={configData.contract_months?.toString()}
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
                        value={configData.skills || []}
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
                value={configData.description}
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
                value={configData.position_requirements}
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
  );
};

export type AdditionalInfoBlockProps = {
  control: Control<ConfigDataT>;
  configData: ConfigDataT;
  error: {field: string; message: string};
  handleChangeConfig: (key: keyof ConfigDataT) => (value: string | null) => void;
  handleSelectConfig: (key: keyof ConfigDataT) => (value: string[]) => void;
};

export const AdditionalInfoBlock = ({
  control,
  configData,
  error,
  handleSelectConfig,
  handleChangeConfig,
}: AdditionalInfoBlockProps) => {
  return (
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
                    value={configData.addressLine1}
                  />
                  <InputText
                    name={'addressLine2'}
                    label="市区町村"
                    isRequired
                    placeholder="市区町村を選択してください"
                    labelWeight="regular"
                    onChange={handleChangeConfig('addressLine2')}
                    errorText={error.field === 'addressLine2' ? error.message : ''}
                    value={configData.addressLine2}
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
                  value={configData.additionalInformation}
                />
              </Spacing>
            ),
            supports_remote_work: (
              <CheckboxField
                value={configData.supports_remote_work || []}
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
                    defaultValue={configData.work_start_time}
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
                    defaultValue={configData.work_end_time}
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
                  value={configData.work_compensation}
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
  );
};
