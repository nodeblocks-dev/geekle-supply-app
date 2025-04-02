import './styles.css';

import {InputDate, InputText, Modal, Select, Typography} from '@basaldev/blocks-frontend-framework';
import {CreateOrganization} from '@nodeblocks/frontend-create-organization-block';
import React, {useState} from 'react';

import {industriesOptions, industryCategoryOptions} from '../../constants';
import {CustomOrganization} from '../../types/organization';
import {validateRequired, ValidationResult} from '../../utils/validation';

export type OrganizationUpdatePageProps = {
  onUpdate: (data: CustomOrganization) => Promise<boolean>;
  onRedirect: () => void;
};

type keys = 'description' | 'organization_summary' | 'establishment_date' | 'industry_category' | 'industry';

const validatorMap: Record<keys, (data: never) => ValidationResult> = {
  description: validateRequired,
  organization_summary: validateRequired,
  establishment_date: validateRequired,
  industry_category: validateRequired,
  industry: validateRequired,
};

export const OrganizationUpdatePage = ({onUpdate, onRedirect}: OrganizationUpdatePageProps) => {
  const [formErrors, setFormErrors] = useState<Partial<Record<keys, string>>>({});
  const [formData, setFormData] = useState<Partial<Record<keys, string>>>({});
  const [isSuccess, setIsSuccess] = useState(false);

  const onChange = (name: keys) => (value: unknown) => {
    setFormData(prev => {
      return {...prev, [name]: value};
    });
  };

  const validateHandler = (name: keys, validator: (data: never) => ValidationResult) => (value: unknown) => {
    if (value === null) return false;
    const result = validator(value as never);
    setFormErrors(prev => {
      if (!result.isValid) {
        return {...prev, [name]: result.errorMessage || ''};
      } else {
        const newErrors = {...prev};
        delete newErrors[name];
        return newErrors;
      }
    });
    return result.isValid;
  };

  return (
    <React.Fragment>
      <CreateOrganization
        blockOrder={['CompanyInformation']}
        onCreateOrganization={async data => {
          const isAllValid = Object.keys(validatorMap).every(key => {
            if (!validatorMap[key as keys]) return true;
            return validateHandler(key as keys, validatorMap[key as keys])(data[key]);
          });
          if (!isAllValid) return;
          const result = await onUpdate({
            description: data.description,
            customFields: {
              organization_summary: data.organization_summary,
              establishment_date: data.establishment_date,
              industry_category: data.industry_category,
              industry: data.industry,
            },
          });
          if (result) setIsSuccess(true);
        }}
        fieldOptions={{
          Title: {
            children: '会社情報を登録',
            size: '3XL',
            className: 'container-title',
          },
          Description: {
            type: 'div',
            children: (
              <React.Fragment>
                <Typography type="heading" weight="regular" color="low-emphasis">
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
          SubmitButton: {
            label: <Typography color="text-on-primary">次へ</Typography>,
            // disable: Object.keys(formErrors).length > 0,
          },
        }}
      >
        {({defaultBlocks, blockOrder, fieldOptions, fieldOrder}) => {
          return {
            blocks: {
              ...defaultBlocks,
              CompanyInformation: () => (
                <React.Fragment>
                  <InputText
                    key="description"
                    name="description"
                    label="会社概要"
                    placeholder="テックコマース株式会社は、2005年に設立されたITサービス企業です。本社は東京にあり、従業員数は約300人。Eコマース業界において、革新的なデジタルソリューションを提供しています。経営理念は、技術を通じて顧客のビジネス成長を支援すること。"
                    isRequired
                    inputType="multiline"
                    errorText={formErrors.description}
                    value={formData.description}
                    onChange={onChange('description')}
                  />
                  <InputText
                    key="organization_summary"
                    name="organization_summary"
                    label="事業内容"
                    placeholder="例 : 当社は、Eコマースプラットフォームの開発と運営を主軸に事業を展開しています。オンラインショッピングのユーザー体験を向上させるためのデザインと技術に注力。また、AIを活用した顧客分析やマーケティングツールも提供し、企業の売上増加と顧客満足度向上を実現しています。"
                    isRequired
                    inputType="multiline"
                    errorText={formErrors.organization_summary}
                    value={formData.organization_summary}
                    onChange={onChange('organization_summary')}
                  />
                  <InputDate
                    key="establishment_date"
                    name="establishment_date"
                    label="設立"
                    placeholder="設立年月日を選択"
                    datePicker="infer"
                    isRequired
                    errorText={formErrors.establishment_date}
                    value={formData.establishment_date}
                    onChange={onChange('establishment_date')}
                  />
                  <Select
                    key="industry_category"
                    name="industry_category"
                    label="業種カテゴリ"
                    placeholder="業種カテゴリを選択"
                    selectOptionValues={industryCategoryOptions}
                    isRequired
                    errorText={formErrors.industry_category}
                    value={formData.industry_category}
                    onChange={onChange('industry_category')}
                  />
                  <Select
                    key="industry"
                    name="industry"
                    label="業種"
                    placeholder="業種を選択"
                    selectOptionValues={industriesOptions}
                    isRequired
                    errorText={formErrors.industry}
                    value={formData.industry}
                    onChange={onChange('industry')}
                  />
                </React.Fragment>
              ),
            },
            blockOrder,
            fieldOptions,
            fieldOrder,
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
    </React.Fragment>
  );
};
