import './styles.css';

import {
  Icon,
  ReactFormCheckboxField,
  ReactFormInputText,
  ReactFormInputTime,
  ReactFormSelect,
  Spacing,
  Typography,
} from '@basaldev/blocks-frontend-framework';
import {
  CreateProduct,
  CreateProductAdditionalInfo,
  CreateProductBasicInfo,
  CreateProductMainInfo,
} from '@nodeblocks/frontend-create-product-block';
import {Category} from '@nodeblocks/matching-app-domain';

import {compensationTypeValues} from '../../constants';
import {translations} from '../../translations';

export type ProductCreateProps = {
  categories: Category[];
};

export const ProductCreate = ({categories}: ProductCreateProps) => {
  const categoriesOptions = categories.map(category => ({
    label: translations.categories[category.name as keyof typeof translations.categories],
    value: category.id,
  }));

  return (
    <CreateProduct
      data={{address2: 'Hello World'}}
      onSubmit={async (t: unknown) => {
        console.log('form submit', t);
      }}
    >
      {({defaultBlocks, control}) => {
        console.log('defaultBlocks', control);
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
                }}
                blockOrder={['uploadImage', 'nameField']}
                control={control}
              >
                {({defaultBlocks, control}) => {
                  return {
                    blocks: {
                      ...defaultBlocks,
                      nameField: (
                        <ReactFormInputText
                          name={'name'}
                          control={control}
                          label="タイトル"
                          placeholder="週3日勤務！美容系新規サービス立ち上げを支えるエンジニアを募集"
                          characterLimit={100}
                          isRequired
                        />
                      ),
                    },
                  };
                }}
              </CreateProductMainInfo>
            ),
            basicInfo: (
              <CreateProductBasicInfo title="基本情報" control={control}>
                {({defaultBlocks, control}) => {
                  console.log('defaultBlocks', control);
                  console.log('defaultBlocks', control.getFieldState('compensation_type'));
                  return {
                    blocks: {
                      ...defaultBlocks,
                      categoriesField: (
                        <ReactFormSelect
                          control={control}
                          isRequired
                          name="categoryId"
                          label="募集職種"
                          placeholder="フルスタックエンジニア"
                          selectOptionValues={categoriesOptions}
                        />
                      ),
                      compensation: (
                        <Spacing direction="row" gapSize="M">
                          <ReactFormSelect
                            control={control}
                            name={'compensation_type'}
                            isRequired
                            label="希望報酬タイプ"
                            placeholder="希望報酬タイプを選択してください"
                            selectOptionValues={compensationTypeValues}
                          />
                          <ReactFormSelect
                            control={control}
                            name={'compensation_amount'}
                            isRequired
                            label={'Compensation Amount'}
                            placeholder={'Your comp'}
                            selectOptionValues={[]}
                          />
                        </Spacing>
                      ),
                      contract_duration: (
                        <Spacing direction="row" gapSize="M">
                          <ReactFormInputText
                            control={control}
                            name={'contract_duration'}
                            isRequired
                            label={'Desired contract duration'}
                            placeholder={'Desired contract months...'}
                            postfixText="Months"
                          />
                          <div style={{flex: 1}}></div>
                        </Spacing>
                      ),
                    },
                    attributes: (
                      <Spacing gapSize="M">
                        {[
                          {
                            key: 'test',
                            label: 'Attr Group',
                            items: [{key: 'itemkey', label: 'itemlabel'}],
                          },
                        ].map(group => (
                          <ReactFormCheckboxField
                            key={group.key}
                            disabled={false}
                            control={control}
                            cols={4}
                            fill="outline"
                            name={`attributeItemGroups.${group.key}`}
                            label={group.label}
                            items={group.items.map(item => ({
                              key: item.key,
                              label: item.label,
                            }))}
                            labelWeight="regular"
                          />
                        ))}
                      </Spacing>
                    ),
                    blockOrder: [
                      'title',
                      'categoriesField',
                      'compensation',
                      'contract_duration',
                      'attributes',
                      'descriptionField',
                    ],
                  };
                }}
              </CreateProductBasicInfo>
            ),
            additionalInfo: (
              <CreateProductAdditionalInfo control={control}>
                {({defaultBlocks, blockOrder}) => {
                  return {
                    blocks: {
                      ...defaultBlocks,
                      position_requirements: (
                        <Spacing gapSize="XS">
                          <Spacing gapSize="XS" direction="row">
                            <Icon icon="business" iconSize="small" />
                            <Typography type="paragraph" weight="bold" color="mid-emphasis" size="M">
                              {'Position Requirements'}
                            </Typography>
                          </Spacing>
                          <ReactFormInputText
                            control={control}
                            name={'position_requirements'}
                            label={'Position Requirements'}
                            inputType={'multiline'}
                          />
                        </Spacing>
                      ),
                      supports_remote_work: (
                        <ReactFormCheckboxField
                          control={control}
                          name={'supports_remote_work'}
                          fill={'outline'}
                          label={'Allows work from home'}
                          cols={1}
                          items={[
                            {
                              key: 'support',
                              label: 'Supports remote work',
                            },
                          ]}
                        />
                      ),
                      employee_benefits: (
                        <Spacing gapSize="XS">
                          <Spacing gapSize="XS" direction="row">
                            <Icon icon="business" iconSize="small" />
                            <Typography type="paragraph" weight="bold" color="mid-emphasis" size="M">
                              {'Employment benefits'}
                            </Typography>
                          </Spacing>
                          <ReactFormInputText
                            control={control}
                            name={'position_requirements'}
                            label={'Position Requirements'}
                            inputType={'multiline'}
                          />
                        </Spacing>
                      ),
                      worktime: (
                        <Spacing direction="row" gapSize="M">
                          <ReactFormInputTime control={control} name={'start_time'} label={'Start Time'} />
                          <ReactFormInputTime control={control} name={'end_time'} label={'Finish Time'} />
                        </Spacing>
                      ),
                    },
                    blockOrder: [
                      ...(blockOrder ?? []),
                      'supports_remote_work',
                      'position_requirements',
                      'worktime',
                      'employee_benefits',
                    ],
                  };
                }}
              </CreateProductAdditionalInfo>
            ),
          },
        };
      }}
    </CreateProduct>
  );
};
