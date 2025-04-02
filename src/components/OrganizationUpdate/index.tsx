import './styles.css';

import {
  InputDate,
  InputDateProps,
  InputText,
  InputTextProps,
  Modal,
  Typography,
} from '@basaldev/blocks-frontend-framework';
import {CreateOrganization} from '@nodeblocks/frontend-create-organization-block';
import React, {useCallback, useState} from 'react';

import {CustomOrganization} from '../../types/organization';
import {validateRequired, ValidationResult} from '../../utils/validation';

export type OrganizationUpdatePageProps = {
  onUpdate: (data: CustomOrganization) => Promise<boolean>;
  onRedirect: () => void;
};

export type keys =
  | 'description'
  | 'organization_summary'
  // | 'industry_category'
  // | 'industry'
  | 'establishment_date';

// Commented out for simplicity
const validatorMap: Record<keys, (data: never) => ValidationResult> = {
  description: validateRequired,
  organization_summary: validateRequired,
  establishment_date: validateRequired,
  // industry_category: validateRequired,
  // industry: validateRequired,
};

function CustomDescription(props: {fieldOptions: InputTextProps}) {
  return <InputText {...props.fieldOptions} isRequired inputType="multiline" />;
}
function CustomSummary(props: {fieldOptions: InputTextProps}) {
  return <InputText {...props.fieldOptions} isRequired inputType="multiline" />;
}
function EstablishmentDate(props: {fieldOptions: InputDateProps}) {
  return <InputDate {...props.fieldOptions} isRequired datePicker="infer" />;
}

export const OrganizationUpdatePage = ({onUpdate, onRedirect}: OrganizationUpdatePageProps) => {
  const [formErrors, setFormErrors] = useState<Partial<Record<keys, string>>>({});
  const [formData, setFormData] = useState<Partial<Record<keys, string>>>({});
  const [isSuccess, setIsSuccess] = useState(false);

  const onChange = useCallback(
    (name: keys) => (value: unknown) => {
      setFormData(prev => {
        return {...prev, [name]: value};
      });
    },
    [],
  );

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
        onCreateOrganization={async data => {
          const isAllValid = Object.keys(validatorMap).every(key => {
            if (!validatorMap[key as keys]) return true;
            return validateHandler(key as keys, validatorMap[key as keys])(data[key]);
          });
          // Commented out for testing
          //--------------------------------
          // if (!isAllValid) return;
          // const result = await onUpdate({
          //   description: data.description,
          //   customFields: {
          //     organization_summary: data.organization_summary,
          //     establishment_date: data.establishment_date,
          //     industry_category: data.industry_category,
          //     industry: data.industry,
          //   },
          // });
          // if (result) setIsSuccess(true);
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
          // This is a new field that is not in the original form
          CustomDescription: {
            name: 'description',
            label: '会社概要',
            placeholder: `テックコマース株式会社は、2005年に設立されたITサービス企業です。
本社は東京にあり、従業員数は約300人。Eコマース業界において、革新的なデジタルソリューションを提供しています。
経営理念は、技術を通じて顧客のビジネス成長を支援すること。`,
            errorText: formErrors.description,
            onChange: onChange('description'),
          },
          CustomSummary: {
            name: 'organization_summary',
            label: '事業内容',
            placeholder: `当社は、Eコマースプラットフォームの開発と運営を主軸に事業を展開しています。
オンラインショッピングのユーザー体験を向上させるためのデザインと技術に注力。`,
            errorText: formErrors.organization_summary,
            onChange: onChange('organization_summary'),
          },
          EstablishmentDate: {
            name: 'establishment_date',
            label: '設立',
            placeholder: '設立年月日を選択',
            errorText: formErrors.establishment_date,
            onChange: onChange('establishment_date'),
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
              // This is a new field that is not in the original form
              CustomDescription: CustomDescription,
              CustomSummary: CustomSummary,
              EstablishmentDate: EstablishmentDate,
            },
            // I removed all the other fields in the form
            blockOrder: ['CustomDescription', 'CustomSummary', 'EstablishmentDate'],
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
