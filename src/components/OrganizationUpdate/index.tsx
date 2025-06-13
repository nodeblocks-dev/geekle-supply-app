import './styles.css';

import {Modal, Typography} from '@basaldev/blocks-frontend-framework';
import {CreateOrganization} from '@nodeblocks/frontend-create-organization-block';
import React, {useState} from 'react';

import {industriesOptions, industryCategoryOptions} from '../../constants';
import {CustomOrganization} from '../../types/organization';
import {formatUTCDate} from '../../utils/dateFormatter';
import {validateRequired, validateRequiredMultiLineField, ValidationResult} from '../../utils/validation';
import {CompanyName, EstablishmentDate, Industry, IndustryCategory} from './blocks';

export type OrganizationUpdatePageProps = {
  onUpdate: (data: CustomOrganization) => Promise<boolean>;
  onRedirect: () => void;
  companyName: string;
};

export type keys = 'description' | 'organization_summary' | 'industry_category' | 'industry' | 'establishment_date';

const validatorMap: Record<keys, (data: never) => ValidationResult> = {
  description: validateRequiredMultiLineField,
  organization_summary: validateRequiredMultiLineField,
  establishment_date: validateRequired,
  industry_category: validateRequired,
  industry: validateRequired,
};

export const OrganizationUpdatePage = ({onUpdate, onRedirect, companyName}: OrganizationUpdatePageProps) => {
  const [formErrors, setFormErrors] = useState<Partial<Record<keys, string>>>({});
  const [date, setDate] = useState<string | null>(null);
  const [isFilled, setIsFilled] = useState<Partial<Record<keys, boolean>>>({});
  const [isSuccess, setIsSuccess] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const validateHandler = (name: keys, validator: (data: never) => ValidationResult) => (value: unknown) => {
    const result = validator(value as never);
    const isValid = result.isValid;

    setIsFilled(prev => ({...prev, [name]: isValid}));

    setFormErrors(prev => {
      if (!isValid) {
        return {...prev, [name]: result.errorMessage || ''};
      } else {
        const newErrors = {...prev};
        delete newErrors[name];
        return newErrors;
      }
    });
    return isValid;
  };

  const isAllFilled = Object.keys(validatorMap).every(key => !!isFilled[key as keys]);
  const isDisabled = Object.keys(formErrors).length > 0 || !isAllFilled;

  return (
    <div className="nbb-update-organization">
      <CreateOrganization
        onCreateOrganization={async input => {
          const data = input as Record<string, string>;
          const isAllValid = Object.keys(validatorMap).every(key => {
            if (!validatorMap[key as keys]) return true;
            return validateHandler(key as keys, validatorMap[key as keys])(data[key]);
          });

          if (!isAllValid) return;
          const result = await onUpdate({
            description: data.description,
            customFields: {
              organization_summary: data.organization_summary,
              establishment_date: formatUTCDate(new Date(data.establishment_date)),
              industry_category: data.industry_category,
              industry: data.industry,
            },
          });
          if (result) setIsSuccess(true);
        }}
      >
        {({defaultBlocks, defaultBlockOrder}) => {
          return {
            blocks: {
              ...defaultBlocks,
              title: {
                ...defaultBlocks.title,
                props: {
                  ...defaultBlocks.title.props,
                  children: '会社情報を登録',
                  size: '3XL',
                  className: 'container-title',
                },
              },
              description: {
                ...defaultBlocks.description,
                props: {
                  ...defaultBlocks.description.props,
                  type: 'div',
                  children: (
                    <React.Fragment>
                      <Typography type="heading" weight="regular" color="mid-emphasis">
                        まずは求人ページに表示する用の会社情報を登録しましょう。
                      </Typography>
                      <Typography type="heading" weight="regular" color="low-emphasis">
                        会社情報は後から変更可能です。
                      </Typography>
                      <Typography type="heading" weight="regular" color="low-emphasis">
                        <Typography color="error">*</Typography>は必須項目です。
                      </Typography>
                    </React.Fragment>
                  ),
                  size: 'S',
                  className: 'container-description',
                },
              },
              form: {
                ...defaultBlocks.form,
                props: {
                  ...defaultBlocks.form.props,
                  children({defaultBlocks, defaultBlockOrder}) {
                    return {
                      blocks: {
                        companyInformation: {
                          ...defaultBlocks.companyInformation,
                          props: {
                            ...defaultBlocks.companyInformation.props,
                            children({defaultBlocks}) {
                              return {
                                blocks: {
                                  ...defaultBlocks,
                                  companyName: <CompanyName fieldOptions={{defaultValue: companyName}} />,
                                  additionalInformation: {
                                    ...defaultBlocks.additionalInformation,
                                    props: {
                                      ...defaultBlocks.additionalInformation.props,
                                      name: 'description',
                                      label: '会社概要',
                                      isRequired: true,
                                      placeholder: `テックコマース株式会社は、2005年に設立されたITサービス企業です。本社は東京にあり、従業員数は約300人。Eコマース業界において、革新的なデジタルソリューションを提供しています。経営理念は、技術を通じて顧客のビジネス成長を支援すること。`,
                                      onChange: validateHandler('description', validatorMap.description),
                                      errorText: formErrors.description,
                                    },
                                  },
                                  additionalInformation2: {
                                    ...defaultBlocks.additionalInformation,
                                    props: {
                                      ...defaultBlocks.additionalInformation.props,
                                      name: 'organization_summary',
                                      label: '事業内容',
                                      isRequired: true,
                                      placeholder: `例 : 当社は、Eコマースプラットフォームの開発と運営を主軸に事業を展開しています。オンラインショッピングのユーザー体験を向上させるためのデザインと技術に注力。また、AIを活用した顧客分析やマーケティングツールも提供し、企業の売上増加と顧客満足度向上を実現しています。`,
                                      onChange: validateHandler(
                                        'organization_summary',
                                        validatorMap.organization_summary,
                                      ),
                                      errorText: formErrors.organization_summary,
                                    },
                                  },
                                  additionalInformation3: (
                                    <EstablishmentDate
                                      fieldOptions={{
                                        name: 'establishment_date',
                                        label: '設立',
                                        isRequired: true,
                                        placeholder: '設立年月日を選択',
                                        value: date,
                                        onChange: (value: string | null) => {
                                          setDate(value);
                                          validateHandler('establishment_date', validatorMap.establishment_date)(value);
                                        },
                                        errorText: formErrors.establishment_date,
                                      }}
                                    />
                                  ),
                                  additionalInformation4: (
                                    <IndustryCategory
                                      fieldOptions={{
                                        name: 'industry_category',
                                        label: '業種カテゴリ',
                                        placeholder: '業種カテゴリを選択',
                                        isRequired: true,
                                        errorText: formErrors.industry_category,
                                        onChange: (value: string | null) => {
                                          setSelectedCategory(value);
                                          validateHandler('industry_category', validatorMap.industry_category)(value);
                                        },
                                        selectOptionValues: industryCategoryOptions,
                                        value: selectedCategory,
                                      }}
                                    />
                                  ),
                                  additionalInformation5: (
                                    <Industry
                                      fieldOptions={{
                                        name: 'industry',
                                        label: '業種',
                                        placeholder: '業種を選択',
                                        isRequired: true,
                                        errorText: formErrors.industry,
                                        onChange: validateHandler('industry', validatorMap.industry),
                                        selectOptionValues: industriesOptions.filter(
                                          option => option.category === selectedCategory,
                                        ),
                                        isDisabled: !selectedCategory,
                                      }}
                                    />
                                  ),
                                },
                                blockOrder: [
                                  'companyName',
                                  'additionalInformation',
                                  'additionalInformation2',
                                  'additionalInformation3',
                                  'additionalInformation4',
                                  'additionalInformation5',
                                ],
                              };
                            },
                          },
                        },
                        submitButton: {
                          ...defaultBlocks.submitButton,
                          props: {
                            ...defaultBlocks.submitButton.props,
                            className: 'submit-button',
                            children: (
                              <Typography color={isDisabled ? 'mid-emphasis' : 'text-on-primary'}>次へ</Typography>
                            ),
                            isDisabled: isDisabled,
                          },
                        },
                      },
                      blockOrder: defaultBlockOrder,
                    };
                  },
                },
              },
            },
            blockOrder: defaultBlockOrder,
          };
        }}
      </CreateOrganization>
      {isSuccess && (
        <Modal
          displayModal={true}
          contentFill="fill"
          headerAlign="center"
          contentAlign="center"
          titleIcon="check_circle"
          title="会社情報の登録が完了しました"
          titleSize="S"
          paddingSize="M"
          description2="求人ページから求人を登録しましょう！"
          actionItems={[
            {
              actionItemType: 'modalButton',
              label: '求人ページへ',
              onClick: onRedirect,
              width: 'L',
              colorType: 'primary',
              textWeight: 'normal',
            },
          ]}
        />
      )}
    </div>
  );
};
