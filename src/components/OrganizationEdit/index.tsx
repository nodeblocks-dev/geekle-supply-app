import './styles.css';

import {Typography} from '@basaldev/blocks-frontend-framework';
import {CreateOrganization} from '@nodeblocks/frontend-create-organization-block';
import React, {useState} from 'react';

import {
  capitalRangeOptions,
  companySizeOptions,
  industriesOptions,
  industryCategoryOptions,
  prefecturesOptions,
} from '../../constants';
import {CapitalRange, CustomOrganization, UpdateOrganizationInput} from '../../types/organization';
import {formatUTCDate} from '../../utils/dateFormatter';
import {
  validateAddress,
  validateName,
  validatePhoneNumber,
  validatePostalCode,
  validateRequired,
  validateRequiredMultiLineField,
  validateSelectedOption,
  validateUrl,
} from '../../utils/validation';
import {ValidationResult} from '../../utils/validation';
import {
  CompanyInformation,
  CompanyName,
  CustomDescription,
  CustomSummary,
  ElevatedButton,
  EstablishmentDate,
  HomePageUrl,
  Image,
  Industry,
  IndustryCategory,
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

const validatorMap: Record<keys, (data: string) => ValidationResult> = {
  description: validateRequiredMultiLineField,
  organization_summary: validateRequiredMultiLineField,
  industry_category: validateSelectedOption,
  industry: validateSelectedOption,
  establishment_date: validateRequired,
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

export type OrganizationEditPageProps = {
  organization: CustomOrganization;
  onUpdate: (data: UpdateOrganizationInput['payload']) => Promise<boolean>;
  onCreateFile: (
    file: File,
    type: 'iconImage' | 'logoImage',
  ) => Promise<{file: File; localUrl: string; base64: string} | undefined>;
  onRedirect: () => void;
};

type Files = {
  logoImage: {
    file: File | null;
    base64: string;
    localUrl: string;
  };
  iconImage: {
    file: File | null;
    base64: string;
    localUrl: string;
  };
};

export const OrganizationEditPage = ({organization, onUpdate, onCreateFile, onRedirect}: OrganizationEditPageProps) => {
  const [formErrors, setFormErrors] = useState<Partial<Record<keys, string>>>({});
  const [establishmentDate, setEstablishmentDate] = useState<string>(
    organization.customFields?.establishment_date || new Date().toISOString().split('T')[0],
  );
  const [files, setFiles] = useState<Files>({
    logoImage: {
      file: null,
      base64: '',
      localUrl: organization.logoImageUri || '',
    },
    iconImage: {
      file: null,
      base64: '',
      localUrl: organization.iconImageUri || '',
    },
  });
  const [selectedCategory, setSelectedCategory] = useState<string | null>(
    organization.customFields?.industry_category ?? null,
  );

  const validateHandler = (name: keys, validator: (data: string) => ValidationResult) => (value: string | null) => {
    const result = validator(value || '');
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

  const handleUploadFile = (type: 'iconImage' | 'logoImage') => async (file: File[]) => {
    const result = await onCreateFile(file[0], type);
    if (!result) return;
    setFiles(prev => ({...prev, [type]: {...result}}));
  };

  return (
    <div className="nbb-organization-edit">
      <CreateOrganization
        className="nbb-create-organization-edit"
        onCreateOrganization={async input => {
          const data = input as Record<string, string>;
          const isAllValid = Object.keys(validatorMap).every(key => {
            if (!validatorMap[key as keys]) return true;
            const res = validateHandler(key as keys, validatorMap[key as keys])(data[key]);
            return res;
          });
          if (!isAllValid) return;

          const result = await onUpdate({
            postalCode: data.postcode,
            addressLine1: data.addressLine1,
            addressLine2: data.addressLine2,
            addressLine3: data.addressLine3,
            phoneNumber: data.phoneNumber,
            size: data.size,
            url: data.url,
            description: data.description,
            customFields: {
              capital_range: data.capital_range as CapitalRange,
              industry_category: data.industry_category,
              industry: data.industry,
              organization_summary: data.organization_summary,
              establishment_date: formatUTCDate(new Date(data.establishment_date)),
              representative_person_name: data.representative_person_name,
            },
            ...(files.iconImage.file && {iconImageData: files.iconImage.base64}),
            ...(files.logoImage.file && {logoImageData: files.logoImage.base64}),
          });
          if (result) onRedirect();
        }}
      >
        {({defaultBlocks, defaultBlockOrder}) => {
          return {
            blocks: {
              ...defaultBlocks,
              form: {
                ...defaultBlocks.form,
                props: {
                  ...defaultBlocks.form.props,
                  children: (
                    <React.Fragment>
                      <CompanyName
                        fieldOptions={{
                          name: 'name',
                          label: '会社名',
                          defaultValue: organization.name,
                        }}
                      />
                      <Image
                        fieldOptions={{
                          label: 'アイコン',
                          buttonLabel: 'アイコンを追加',
                          url: files.iconImage.localUrl,
                          size: 'small',
                          onChange: handleUploadFile('iconImage'),
                        }}
                      />
                      <Image
                        fieldOptions={{
                          label: 'ロゴ',
                          buttonLabel: 'ロゴを追加',
                          url: files.logoImage.localUrl,
                          size: 'large',
                          onChange: handleUploadFile('logoImage'),
                        }}
                      />
                      <CompanyInformation
                        fieldOptions={{
                          PostCode: {
                            label: '郵便番号',
                            name: 'postalCode',
                            placeholder: '123-4567',
                            isRequired: true,
                            defaultValue: organization.postalCode,
                            onChange: validateHandler('postalCode', validatorMap.postalCode),
                            errorText: formErrors.postalCode,
                            inputMode: 'numeric',
                          },
                          Prefecture: {
                            label: '都道府県',
                            name: 'addressLine1',
                            selectOptionValues: prefecturesOptions,
                            isRequired: true,
                            defaultValue: organization.addressLine1,
                            onChange: validateHandler('addressLine1', validatorMap.addressLine1),
                            errorText: formErrors.addressLine1,
                          },
                          City: {
                            label: '市区町村',
                            name: 'addressLine2',
                            isRequired: true,
                            defaultValue: organization.addressLine2,
                            onChange: validateHandler('addressLine2', validatorMap.addressLine2),
                            errorText: formErrors.addressLine2,
                          },
                          TownAddress: {
                            label: '町名・番地',
                            name: 'addressLine3',
                            isRequired: true,
                            defaultValue: organization.addressLine3,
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
                            inputMode: 'numeric',
                          },
                          CompanyCapital: {
                            name: 'capital_range',
                            selectOptionValues: capitalRangeOptions,
                            label: '資本金',
                            placeholder: '資本金を入力',
                            isRequired: true,
                            postfixText: '円',
                            defaultValue: organization.customFields?.capital_range,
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
                        }}
                      />
                      <IndustryCategory
                        fieldOptions={{
                          name: 'industry_category',
                          label: '業種カテゴリ',
                          placeholder: '業種カテゴリを選択',
                          isRequired: true,
                          selectOptionValues: industryCategoryOptions,
                          onChange: (value: string | null) => {
                            setSelectedCategory(value);
                            validateHandler('industry_category', validatorMap.industry_category)(value);
                          },
                          errorText: formErrors.industry_category,
                          value: selectedCategory,
                        }}
                      />
                      <Industry
                        fieldOptions={{
                          name: 'industry',
                          label: '業種',
                          placeholder: '業種を選択',
                          isRequired: true,
                          selectOptionValues: industriesOptions.filter(option => option.category === selectedCategory),
                          onChange: validateHandler('industry', validatorMap.industry),
                          errorText: formErrors.industry,
                          defaultValue: organization.customFields?.industry,
                          isDisabled: !selectedCategory,
                        }}
                      />
                      <HomePageUrl
                        fieldOptions={{
                          name: 'url',
                          label: 'ホームページ',
                          isRequired: true,
                          placeholder: 'ホームページのURLを入力',
                          onChange: validateHandler('url', validatorMap.url),
                          errorText: formErrors.url,
                          defaultValue: organization.url,
                        }}
                      />
                      <CustomDescription
                        fieldOptions={{
                          name: 'description',
                          label: '会社概要',
                          placeholder: `テックコマース株式会社は、2005年に設立されたITサービス企業です。本社は東京にあり、従業員数は約300人。Eコマース業界において、革新的なデジタルソリューションを提供しています。経営理念は、技術を通じて顧客のビジネス成長を支援すること。`,
                          isRequired: true,
                          inputType: 'multiline',
                          defaultValue: organization.description,
                          onChange: validateHandler('description', validatorMap.description),
                          errorText: formErrors.description,
                        }}
                      />
                      <CustomSummary
                        fieldOptions={{
                          name: 'organization_summary',
                          label: '事業内容',
                          placeholder: `例 : 当社は、Eコマースプラットフォームの開発と運営を主軸に事業を展開しています。オンラインショッピングのユーザー体験を向上させるためのデザインと技術に注力。また、AIを活用した顧客分析やマーケティングツールも提供し、企業の売上増加と顧客満足度向上を実現しています。`,
                          isRequired: true,
                          inputType: 'multiline',
                          defaultValue: organization.customFields?.organization_summary,
                          onChange: validateHandler('organization_summary', validatorMap.organization_summary),
                          errorText: formErrors.organization_summary,
                        }}
                      />
                      <EstablishmentDate
                        fieldOptions={{
                          name: 'establishment_date',
                          label: '設立',
                          placeholder: '設立年月日を選択',
                          isRequired: true,
                          onChange: (value: string | null) => {
                            if (!value) return;
                            setEstablishmentDate(value);
                            validateHandler('establishment_date', validatorMap.establishment_date)(value);
                          },
                          errorText: formErrors.establishment_date,
                          value: establishmentDate,
                        }}
                      />
                      <RepresentativePersonName
                        fieldOptions={{
                          name: 'representative_person_name',
                          label: '代表者名',
                          placeholder: '代表者名を入力',
                          isRequired: true,
                          defaultValue: organization.customFields?.representative_person_name,
                          onChange: validateHandler(
                            'representative_person_name',
                            validatorMap.representative_person_name,
                          ),
                          errorText: formErrors.representative_person_name,
                        }}
                      />
                      <ElevatedButton
                        label={<Typography color="text-on-primary">保存</Typography>}
                        fill="fill"
                        icon="check_circle"
                        isDisabled={Object.values(formErrors).some(error => error !== '')}
                      />
                    </React.Fragment>
                  ),
                },
              },
            },
            blockOrder: defaultBlockOrder,
          };
        }}
      </CreateOrganization>
    </div>
  );
};
