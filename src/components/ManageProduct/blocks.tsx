import {Spacing, Typography} from '@basaldev/blocks-frontend-framework';
import {CreateProduct} from '@nodeblocks/frontend-create-product-block';
import React from 'react';

import {compensationAmountValues, compensationTypeValues, prefecturesOptions} from '../../constants';
import {ConfigDataT} from './index';

export type MainInfoBlockProps = {
  isUploading: boolean;
  configData: ConfigDataT;
  error: {field: string; message: string};
  handleDeleteAttachment: () => void;
  handleUploadAttachment: (file: File[]) => void;
};

export const MainInfoBlock = ({
  // isUploading,
  // handleDeleteAttachment,
  // handleUploadAttachment,
  configData,
  error,
}: MainInfoBlockProps) => {
  return (
    <CreateProduct.MainInfo
    // fieldOptions={{
    //   labels: {
    //     beforeUploadMessage: 'タイトル画像を追加する',
    //     beforeUploadSubtitle: '推奨サイズ : 1368×540',
    //     duringUploadMessage: '画像をアップロードしています',
    //     afterUploadOptionsButton: '画像をアップロードする',
    //     deleteFileButton: '画像を削除する',
    //   },
    //   actions: {
    //     onClearAttachment: handleDeleteAttachment,
    //     onDropAttachment: handleUploadAttachment,
    //   },
    //   uploadState: isUploading
    //     ? {percentage: 0.33, type: 'uploadSingleFile'}
    //     : configData.image?.url
    //       ? {url: configData.image.url as string, type: 'completeDisplayImage'}
    //       : undefined,
    // }}
    >
      {({defaultBlockOrder, defaultBlocks}) => {
        return {
          blockOrder: defaultBlockOrder,
          blocks: {
            ...defaultBlocks,
            dropzone: {
              ...defaultBlocks.dropzone,
              props: {
                ...defaultBlocks.dropzone.props,
                beforeUploadMessage: 'タイトル画像を追加する',
                beforeUploadSubtitle: '推奨サイズ : 1368×540',
                afterUploadOptionsButton: '画像をアップロードする',
                replaceFileButton: '画像を選択する',
                deleteFileButton: '画像を削除する',
              },
            },
            sectionTitle: undefined,
            nameField: {
              ...defaultBlocks.nameField,
              props: {
                ...defaultBlocks.nameField.props,
                label: 'タイトル',
                placeholder: 'タイトルを入力',
                nameCharacterLimit: 100,
                isRequired: true,
                errorText: error.field === 'name' ? error.message : undefined,
                defaultValue: configData.name,
              },
            },
          },
        };
      }}
    </CreateProduct.MainInfo>
  );
};

export type BasicInfoBlockProps = {
  configData: ConfigDataT;
  error: {field: string; message: string};
  skills: {
    key: string;
    label: string;
    items: {
      key: string;
      label: string;
    }[];
  }[];
};

const styleWithWidth = {
  width: '100%',
};

export const BasicInfoBlock = ({configData, error, skills}: BasicInfoBlockProps) => {
  const compensationAmountOptions = configData?.compensation_type
    ? compensationAmountValues[configData.compensation_type as keyof typeof compensationAmountValues]
    : [];

  return (
    <CreateProduct.BasicInfo>
      {({defaultBlocks}) => {
        return {
          blockOrder: [
            'title',
            'categoryField',
            'compensation',
            'contract_months',
            'descriptionField',
            'positionRequirements',
            'checkboxField',
          ],
          blocks: {
            ...defaultBlocks,
            title: {
              ...defaultBlocks.title,
              props: {
                children: '基本情報',
              },
            },
            categoryField: {
              ...defaultBlocks.categoryField,
              props: {
                isRequired: true,
                label: '募集職種',
                placeholder: '募集職種を選択してください',
                errorText: error.field === 'categoryId' ? error.message : '',
                defaultValue: configData.categoryId,
              },
            },
            compensation: (
              <Spacing direction="row" gapSize="M">
                <CreateProduct.SelectField
                  name="compensation_type"
                  isRequired
                  label="希望報酬タイプ"
                  placeholder="希望報酬タイプを選択してください"
                  selectOptionValues={compensationTypeValues}
                  errorText={error.field === 'compensation_type' ? error.message : ''}
                  defaultValue={configData.compensation_type}
                />
                <CreateProduct.SelectField
                  name="compensation_amount"
                  isRequired
                  label="報酬額"
                  placeholder="報酬額を入力してください"
                  selectOptionValues={compensationAmountOptions}
                  isDisabled={!configData.compensation_type}
                  defaultValue={configData.compensation_amount}
                  errorText={error.field === 'compensation_amount' ? error.message : ''}
                />
              </Spacing>
            ),
            contract_months: (
              <CreateProduct.TextField
                isRequired
                label="契約期間"
                placeholder="契約期間を入力してください"
                postfixText="ヶ月"
                name="contract_months"
                defaultValue={configData.contract_months?.toString() || ''}
                errorText={error.field === 'contract_months' ? error.message : ''}
              />
            ),
            checkboxField: (
              <Spacing gapSize="M">
                <Typography weight="bold" size="S">
                  スキル要件<Typography color="error">*</Typography>
                </Typography>
                {configData.categoryId ? (
                  <React.Fragment>
                    {skills.map(group => (
                      <CreateProduct.CheckboxField
                        key={group.key}
                        name="skills"
                        cols={4}
                        fill="outline"
                        label={group.label}
                        items={group.items.map(item => ({
                          key: item.key,
                          label: item.label,
                        }))}
                        labelWeight="regular"
                        defaultValue={configData.skills || []}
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
            descriptionField: {
              ...defaultBlocks.descriptionField,
              props: {
                isRequired: true,
                inputType: 'multiline',
                label: '業務内容',
                placeholder: ' 業務内容を入力してください',
                errorText: error.field === 'description' ? error.message : '',
                defaultValue: configData.description,
              },
            },
            positionRequirements: (
              <CreateProduct.TextField
                name="position_requirements"
                isRequired
                inputType="multiline"
                label="募集要項"
                placeholder=" 募集要項を入力してください"
                defaultValue={configData.position_requirements}
                errorText={error.field === 'position_requirements' ? error.message : ''}
              />
            ),
          },
        };
      }}
    </CreateProduct.BasicInfo>
  );
};

export type AdditionalInfoBlockProps = {
  configData: ConfigDataT;
  error: {field: string; message: string};
};

export const AdditionalInfoBlock = ({configData, error}: AdditionalInfoBlockProps) => {
  return (
    <CreateProduct.AdditionalInfo direction="column">
      {({defaultBlocks}) => {
        return {
          blockOrder: [
            'title',
            'address',
            'supports_remote_work',
            'additionalInformation',
            'worktime',
            'employee_benefits',
          ],
          blocks: {
            ...defaultBlocks,
            title: {
              ...defaultBlocks.title,
              props: {
                children: '条件',
              },
            },
            subtitle: {
              ...defaultBlocks.subtitle,
              props: {
                children: '勤務地',
              },
            },
            address: (
              <Spacing direction="row" gapSize="M">
                <CreateProduct.SelectField
                  name="address1"
                  label="都道府県"
                  isRequired={true}
                  placeholder="都道府県を選択してください"
                  selectOptionValues={prefecturesOptions}
                  labelWeight="regular"
                  errorText={error.field === 'address1' ? error.message : ''}
                  defaultValue={configData.address1}
                />
                <CreateProduct.TextField
                  name="address2"
                  label="市区町村"
                  isRequired={true}
                  placeholder="市区町村を選択してください"
                  labelWeight="regular"
                  errorText={error.field === 'address2' ? error.message : ''}
                  defaultValue={configData.address2}
                />
              </Spacing>
            ),
            additionalInformation: (
              <CreateProduct.TextField
                name="additionalInformation"
                label="勤務地に関する備考"
                placeholder="勤務地に関する備考を入力"
                labelWeight="regular"
                inputType={'multiline'}
                errorText={error.field === 'additionalInformation' ? error.message : ''}
                defaultValue={configData.additionalInformation}
              />
            ),
            supports_remote_work: (
              <CreateProduct.CheckboxField
                name="supports_remote_work"
                fill={'outline'}
                cols={1}
                items={[
                  {
                    key: 'supports_remote_work',
                    label: 'リモートワーク',
                  },
                ]}
                errorText={error.field === 'supports_remote_work' ? error.message : ''}
                defaultValue={configData.supports_remote_work || []}
              />
            ),
            worktime: (
              <Spacing direction="row" gapSize="M">
                <div style={styleWithWidth}>
                  <CreateProduct.TimeField
                    name="work_start_time"
                    label="勤務開始時間"
                    isRequired
                    errorText={error.field === 'work_start_time' ? error.message : ''}
                    defaultValue={configData.work_start_time}
                  />
                  {error.field === 'work_start_time' && (
                    <Typography type="paragraph" weight="bold" color="error" size="S">
                      {error.message}
                    </Typography>
                  )}
                </div>
                <div style={styleWithWidth}>
                  <CreateProduct.TimeField
                    name="work_end_time"
                    label="勤務終了時間"
                    isRequired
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
              <CreateProduct.TextField
                name="work_compensation"
                label="待遇・福利厚生"
                inputType="multiline"
                errorText={error.field === 'work_compensation' ? error.message : ''}
                defaultValue={configData.work_compensation}
              />
            ),
          },
        };
      }}
    </CreateProduct.AdditionalInfo>
  );
};
