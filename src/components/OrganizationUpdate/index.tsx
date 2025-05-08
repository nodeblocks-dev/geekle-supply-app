import './styles.css';

import {
  InputDate,
  InputDateProps,
  InputText,
  InputTextProps,
  Modal,
  Select,
  SelectProps,
  Typography,
} from '@basaldev/blocks-frontend-framework';
import {CreateOrganization} from '@nodeblocks/frontend-create-organization-block';
import React, {useState} from 'react';

import {industriesOptions, industryCategoryOptions} from '../../constants';
import {CustomOrganization} from '../../types/organization';
import {validateRequired, ValidationResult} from '../../utils/validation';
import {CompanyName} from '../OrganizationEdit/blocks';

export type OrganizationUpdatePageProps = {
  onUpdate: (data: CustomOrganization) => Promise<boolean>;
  onRedirect: () => void;
  companyName: string;
};

export type keys = 'description' | 'organization_summary' | 'industry_category' | 'industry' | 'establishment_date';

const validatorMap: Record<keys, (data: never) => ValidationResult> = {
  description: validateRequired,
  organization_summary: validateRequired,
  establishment_date: validateRequired,
  industry_category: validateRequired,
  industry: validateRequired,
};

function CustomDescription(props: {fieldOptions: InputTextProps}) {
  return <InputText {...props.fieldOptions} inputType="multiline" />;
}

function CustomSummary(props: {fieldOptions: InputTextProps}) {
  return <InputText {...props.fieldOptions} inputType="multiline" />;
}

function EstablishmentDate(props: {fieldOptions: InputDateProps}) {
  return (
    <InputDate
      {...props.fieldOptions}
      datePicker="manual"
      maxDate={new Date().toISOString().split('T')[0]}
      showTodayButton={false}
    />
  );
}

function IndustryCategory(props: {fieldOptions: SelectProps}) {
  return <Select {...props.fieldOptions} />;
}

function Industry(props: {fieldOptions: SelectProps}) {
  return <Select {...props.fieldOptions} />;
}

export const OrganizationUpdatePage = ({onUpdate, onRedirect, companyName}: OrganizationUpdatePageProps) => {
  const [formErrors, setFormErrors] = useState<Partial<Record<keys, string>>>({});
  const [isSuccess, setIsSuccess] = useState(false);
  const [date, setDate] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [filledFields, setFilledFields] = useState<Record<keys, boolean>>({
    description: false,
    organization_summary: false,
    establishment_date: false,
    industry_category: false,
    industry: false,
  });

  const validateHandler = (name: keys, validator: (data: never) => ValidationResult) => (value: unknown) => {
    if (value === null) {
      setFilledFields(prev => ({...prev, [name]: false}));
      return false;
    }

    const result = validator(value as never);
    const isValid = result.isValid;

    setFilledFields(prev => ({...prev, [name]: isValid}));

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

  const areAllRequiredFieldsFilled = Object.values(filledFields).every(Boolean);

  return (
    <React.Fragment>
      <CreateOrganization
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
              establishment_date: new Date(data.establishment_date).toISOString().split('T')[0],
              industry_category: data.industry_category,
              industry: data.industry,
            },
          });
          if (result) setIsSuccess(true);
        }}
        fieldOptions={{
          CompanyName: {
            name: 'name',
            label: '会社名',
            defaultValue: companyName,
          },
          Title: {
            children: '会社情報を登録',
            size: '3XL',
            className: 'container-title',
          },
          Description: {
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
          // This is a new field that is not in the original form
          CustomDescription: {
            name: 'description',
            label: '会社概要',
            placeholder: `テックコマース株式会社は、2005年に設立されたITサービス企業です。本社は東京にあり、従業員数は約300人。Eコマース業界において、革新的なデジタルソリューションを提供しています。経営理念は、技術を通じて顧客のビジネス成長を支援すること。`,
            isRequired: true,
            inputType: 'multiline',
            errorText: formErrors.description,
            onChange: validateHandler('description', validatorMap.description),
          },
          CustomSummary: {
            name: 'organization_summary',
            label: '事業内容',
            placeholder: `例 : 当社は、Eコマースプラットフォームの開発と運営を主軸に事業を展開しています。オンラインショッピングのユーザー体験を向上させるためのデザインと技術に注力。また、AIを活用した顧客分析やマーケティングツールも提供し、企業の売上増加と顧客満足度向上を実現しています。`,
            isRequired: true,
            inputType: 'multiline',
            errorText: formErrors.organization_summary,
            onChange: validateHandler('organization_summary', validatorMap.organization_summary),
          },
          EstablishmentDate: {
            name: 'establishment_date',
            label: '設立',
            placeholder: '設立年月日を選択',
            isRequired: true,
            errorText: formErrors.establishment_date,
            value: date,
            onChange: (value: string | null) => {
              setDate(value);
              validateHandler('establishment_date', validatorMap.establishment_date)(value);
            },
          },
          IndustryCategory: {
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
          },
          Industry: {
            name: 'industry',
            label: '業種',
            placeholder: '業種を選択',
            isRequired: true,
            errorText: formErrors.industry,
            onChange: validateHandler('industry', validatorMap.industry),
            selectOptionValues: industriesOptions.filter(option => option.category === selectedCategory),
            isDisabled: !selectedCategory,
          },
          SubmitButton: {
            label: <Typography color="text-on-primary">次へ</Typography>,
            disable: !areAllRequiredFieldsFilled || Object.keys(formErrors).length > 0,
          },
        }}
      >
        {({defaultBlocks, fieldOptions, fieldOrder}) => {
          return {
            blocks: {
              ...defaultBlocks,
              CompanyName,
              CustomDescription: CustomDescription,
              CustomSummary: CustomSummary,
              EstablishmentDate: EstablishmentDate,
              IndustryCategory: IndustryCategory,
              Industry: Industry,
            },
            blockOrder: [
              'CompanyName',
              'CustomDescription',
              'CustomSummary',
              'EstablishmentDate',
              'IndustryCategory',
              'Industry',
            ],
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
