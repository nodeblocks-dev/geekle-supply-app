import './styles.css';

import {Icon, Typography} from '@basaldev/blocks-frontend-framework';
import {CreateOrganization} from '@nodeblocks/frontend-create-organization-block';
import React, {useState} from 'react';

import {
  capitalRangeOptions,
  companySizeOptions,
  industriesOptions,
  industryCategoryOptions,
  prefecturesOptions,
} from '../../constants';
import {OrganizationUpdatePageResultData} from '../../container/organizationEdit/types';
import {
  validateAddress,
  validateDate,
  validateDescription,
  validateName,
  validatePhoneNumber,
  validatePostalCode,
  validateSelectedOption,
  validateSummary,
  validateUrl,
} from '../../utils/validation';
import {ValidationResult} from '../../utils/validation';
import {
  CompanyInformation,
  CompanyName,
  CustomDescription,
  CustomSummary,
  EstablishmentDate,
  HomePageUrl,
  IconImage,
  Industry,
  IndustryCategory,
  LogoImage,
  RepresentativePersonName,
} from './blocks';

export type keys =
  | 'description'
  | 'organization_summary'
  | 'industry_category'
  | 'industry'
  | 'establishment_date'
  | 'postalCode'
  | 'addressLine1'
  | 'addressLine2'
  | 'addressLine3'
  | 'phoneNumber'
  | 'representative_person_name'
  | 'capital_range'
  | 'size'
  | 'url';

const validatorMap: Record<keys, (data: never) => ValidationResult> = {
  description: validateDescription,
  organization_summary: validateSummary,
  industry_category: validateSelectedOption,
  industry: validateSelectedOption,
  establishment_date: validateDate,
  postalCode: validatePostalCode,
  addressLine1: validateSelectedOption,
  addressLine2: validateAddress,
  addressLine3: validateAddress,
  phoneNumber: validatePhoneNumber,
  representative_person_name: validateName,
  capital_range: validateSelectedOption,
  size: validateSelectedOption,
  url: validateUrl,
};

export const OrganizationEditPage = ({
  organization,
  onUploadAttachment,
  onDeleteAttachment,
  onUpdate,
}: OrganizationUpdatePageResultData) => {
  const [formErrors, setFormErrors] = useState<Partial<Record<keys, string>>>({});
  const [establishmentDate, setEstablishmentDate] = useState<string>(
    organization.establishmentDate || new Date().toISOString().split('T')[0],
  );
  const [iconImageUri, setIconImageUri] = useState<string>(organization.iconImageUri || '');
  const [logoImageUri, setLogoImageUri] = useState<string>(organization.logoImageUri || '');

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

  const handleUploadIconImage = async (file: File[]) => {
    const result = await onUploadAttachment(file);
    if (result) {
      setIconImageUri(result.url);
    }
  };

  const handleUploadLogoImage = async (file: File[]) => {
    const result = await onUploadAttachment(file);
    if (result) {
      setLogoImageUri(result.url);
    }
    onDeleteAttachment();
  };

  return (
    <React.Fragment>
      <CreateOrganization
        onCreateOrganization={async data => {
          const isAllValid = Object.keys(validatorMap).every(key => {
            if (!validatorMap[key as keys]) return true;
            const res = validateHandler(key as keys, validatorMap[key as keys])(data[key]);
            return res;
          });
          if (!isAllValid) return;

          await onUpdate({iconImageUri, logoImageUri, ...data});
        }}
        fieldOptions={{
          CompanyName: {
            name: 'name',
            label: '会社名',
            defaultValue: organization.name,
          },
          IconImage: {
            onChange: handleUploadIconImage,
          },
          LogoImage: {
            onChange: handleUploadLogoImage,
          },
          CompanyInformation: {
            SectionTitle: {children: '本社所在地'},
            PostCode: {
              label: '郵便番号',
              name: 'postalCode',
              placeholder: '123-4567',
              isRequired: true,
              defaultValue: organization.postalCode,
              onChange: validateHandler('postalCode', validatorMap.postalCode),
              errorText: formErrors.postalCode,
            },
            Prefecture: {
              label: '都道府県',
              name: 'addressLine1',
              selectOptionValues: prefecturesOptions,
              isRequired: true,
              defaultValue: organization.prefecture,
              onChange: validateHandler('addressLine1', validatorMap.addressLine1),
              errorText: formErrors.addressLine1,
            },
            City: {
              label: '市区町村',
              name: 'addressLine2',
              isRequired: true,
              defaultValue: organization.city,
              onChange: validateHandler('addressLine2', validatorMap.addressLine2),
              errorText: formErrors.addressLine2,
            },
            TownAddress: {
              label: '町名・番地',
              name: 'addressLine3',
              isRequired: true,
              defaultValue: organization.townAddress,
              onChange: validateHandler('addressLine3', validatorMap.addressLine3),
              errorText: formErrors.addressLine3,
            },
            RepresentativeContact: {
              label: '代表電話番号',
              name: 'phoneNumber',
              isRequired: true,
              defaultValue: organization.phoneNumber,
              onChange: validateHandler('phoneNumber', validatorMap.phoneNumber),
              errorText: formErrors.phoneNumber,
            },
            CompanyCapital: {
              name: 'capital_range',
              selectOptionValues: capitalRangeOptions,
              label: '資本金',
              placeholder: '資本金を入力',
              isRequired: true,
              postfixText: '円',
              defaultValue: organization.capitalRange,
              onChange: validateHandler('capital_range', validatorMap.capital_range),
              errorText: formErrors.capital_range,
            },
            CompanySize: {
              name: 'size',
              selectOptionValues: companySizeOptions,
              label: '従業員数',
              placeholder: '従業員数を入力',
              isRequired: true,
              postfixText: '人',
              defaultValue: organization.size,
              onChange: validateHandler('size', validatorMap.size),
              errorText: formErrors.size,
            },
          },
          IndustryCategory: {
            name: 'industry_category',
            label: '業種カテゴリ',
            placeholder: '業種カテゴリを選択',
            isRequired: true,
            selectOptionValues: industryCategoryOptions,
            onChange: validateHandler('industry_category', validatorMap.industry_category),
            errorText: formErrors.industry_category,
            defaultValue: organization.industryCategory,
          },
          Industry: {
            name: 'industry',
            label: '業種',
            placeholder: '業種を選択',
            isRequired: true,
            selectOptionValues: industriesOptions,
            onChange: validateHandler('industry', validatorMap.industry),
            errorText: formErrors.industry,
            defaultValue: organization.industry,
          },
          HomePageUrl: {
            name: 'url',
            label: 'ホームページ',
            isRequired: true,
            placeholder: 'ホームページのURLを入力',
            onChange: validateHandler('url', validatorMap.url),
            errorText: formErrors.url,
            defaultValue: organization.url,
          },
          CustomDescription: {
            name: 'description',
            label: '会社概要',
            placeholder: `テックコマース株式会社は、2005年に設立されたITサービス企業です。本社は東京にあり、従業員数は約300人。Eコマース業界において、革新的なデジタルソリューションを提供しています。経営理念は、技術を通じて顧客のビジネス成長を支援すること。`,
            isRequired: true,
            inputType: 'multiline',
            defaultValue: organization.description,
            onChange: validateHandler('description', validatorMap.description),
            errorText: formErrors.description,
          },
          CustomSummary: {
            name: 'organization_summary',
            label: '事業内容',
            placeholder: `例 : 当社は、Eコマースプラットフォームの開発と運営を主軸に事業を展開しています。オンラインショッピングのユーザー体験を向上させるためのデザインと技術に注力。また、AIを活用した顧客分析やマーケティングツールも提供し、企業の売上増加と顧客満足度向上を実現しています。`,
            isRequired: true,
            inputType: 'multiline',
            defaultValue: organization.organizationSummary,
            onChange: validateHandler('organization_summary', validatorMap.organization_summary),
            errorText: formErrors.organization_summary,
          },
          EstablishmentDate: {
            name: 'establishment_date',
            label: '設立',
            placeholder: '設立年月日を選択',
            isRequired: true,
            onChange: (value: string) => {
              setEstablishmentDate(value);
              validateHandler('establishment_date', validatorMap.establishment_date);
            },
            errorText: formErrors.establishment_date,
            value: establishmentDate,
          },
          RepresentativePersonName: {
            name: 'representative_person_name',
            label: '代表者名',
            placeholder: '代表者名を入力',
            isRequired: true,
            defaultValue: organization.representativePersonName,
            onChange: validateHandler('representative_person_name', validatorMap.representative_person_name),
            errorText: formErrors.representative_person_name,
          },
          SubmitButton: {
            label: (
              <Typography color="text-on-primary">
                <Icon icon="check_circle" />
                保存
              </Typography>
            ),
            disable: !!Object.keys(formErrors).length,
          },
        }}
      >
        {({defaultBlocks, fieldOptions, fieldOrder}) => {
          return {
            blocks: {
              ...defaultBlocks,
              CompanyName,
              IconImage,
              LogoImage,
              CompanyInformation,
              IndustryCategory,
              Industry,
              HomePageUrl,
              CustomDescription,
              CustomSummary,
              EstablishmentDate,
              RepresentativePersonName,
            },
            fieldOptions,
            fieldOrder,
            blockOrder: [
              'CompanyName',
              'IconImage',
              'LogoImage',
              'CompanyInformation',
              'IndustryCategory',
              'Industry',
              'HomePageUrl',
              'CustomDescription',
              'CustomSummary',
              'EstablishmentDate',
              'RepresentativePersonName',
              'SubmitButton',
            ],
          };
        }}
      </CreateOrganization>
    </React.Fragment>
  );
};
