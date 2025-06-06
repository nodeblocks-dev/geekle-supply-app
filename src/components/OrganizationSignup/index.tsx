import './styles.css';

import {Typography} from '@basaldev/blocks-frontend-framework';
import {CreateOrganization} from '@nodeblocks/frontend-create-organization-block';
import React, {useState} from 'react';

import {capitalRangeOptions, companySizeOptions, links, prefecturesOptions} from '../../constants';
import {CustomOrganization} from '../../types/organization';
import {
  validateAddress,
  validateCompanyName,
  validateEmail,
  validateMultiLineField,
  validateName,
  validatePhoneNumber,
  validatePostalCode,
  validateSelectedOption,
  validateUrl,
  ValidationResult,
} from '../../utils/validation';

export type OrganizationSignupPageProps = {
  onCreate: (data: CustomOrganization) => Promise<void>;
  isSubmitDisabled: boolean;
};

type keys =
  | 'contact_name'
  | 'contact_email_address'
  | 'contact_phone_number'
  | 'name'
  | 'postalCode'
  | 'addressLine1'
  | 'addressLine2'
  | 'addressLine3'
  | 'phoneNumber'
  | 'representative_person_name'
  | 'capital_range'
  | 'size'
  | 'url'
  | 'user_agreement'
  | 'privacy_agreement'
  | 'additional_information';

const validatorMap: Record<keys, (data: never) => ValidationResult> = {
  contact_name: validateName,
  contact_email_address: validateEmail,
  contact_phone_number: validatePhoneNumber,
  name: validateCompanyName,
  postalCode: validatePostalCode,
  addressLine1: validateSelectedOption,
  addressLine2: validateAddress,
  addressLine3: validateAddress,
  phoneNumber: validatePhoneNumber,
  representative_person_name: validateName,
  capital_range: validateSelectedOption,
  size: validateSelectedOption,
  url: validateUrl,
  user_agreement: validateSelectedOption,
  privacy_agreement: validateSelectedOption,
  additional_information: validateMultiLineField,
};

export const OrganizationSignupPage = ({onCreate, isSubmitDisabled}: OrganizationSignupPageProps) => {
  const [formErrors, setFormErrors] = useState<Partial<Record<keys, string>>>({});
  const [isFilled, setIsFilled] = useState<Partial<Record<keys, boolean>>>({});

  const isAllFilled = Object.keys(validatorMap)
    .filter(key => key !== 'additional_information')
    .every(key => !!isFilled[key as keys]);

  const validateHandler = (name: keys, validator: (data: never) => ValidationResult) => (value: string | null) => {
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
    setIsFilled(prev => {
      return {...prev, [name]: result.isValid};
    });
    return result.isValid;
  };

  const isDisabled = Object.keys(formErrors).length > 0 || !isAllFilled || isSubmitDisabled;

  const onOpenPolicy = (policy: 'PRIVACY_POLICY' | 'USER_AGREEMENT') => (e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    window.open(links[policy], '_blank');
  };

  //todo: remove translate="no" after create organization block is fixed
  return (
    <div className="nbb-create-organization-signup" style={{display: 'contents'}} translate="no">
      <CreateOrganization
        onCreateOrganization={async data => {
          const isAllValid = Object.keys(validatorMap).every(key => {
            if (!validatorMap[key as keys]) return true;
            return validateHandler(key as keys, validatorMap[key as keys])(data[key]);
          });
          if (!isAllValid) return;

          await onCreate({
            addressLine1: data.addressLine1,
            addressLine2: data.addressLine2,
            addressLine3: data.addressLine3,
            name: data.name,
            postalCode: data.postalCode,
            phoneNumber: data.phoneNumber,
            size: data.size,
            url: data.url,
            customFields: {
              application_user_info: {
                agree_to_terms_of_use: data.privacy_agreement === 'on' && data.user_agreement === 'on',
                contact_email_address: data.contact_email_address,
                contact_name: data.contact_name,
                contact_phone_number: data.contact_phone_number,
              },
              capital_range: data.capital_range,
              representative_person_name: data.representative_person_name,
            },
          });
        }}
        fieldOptions={{
          Title: {
            children: '利用申込み',
            size: '3XL',
            className: 'container-title',
          },
          Description: {
            type: 'div',
            children: (
              <React.Fragment>
                <Typography type="heading" weight="regular" color="low-emphasis">
                  必須事項をご入力のうえ申請をお願いします。お申込み内容を確認後、
                </Typography>
                <Typography type="heading" weight="regular" color="low-emphasis">
                  ご登録いただいたメールアドレス宛にアカウント作成の案内メールをお送りします。
                </Typography>
                <Typography type="heading" weight="regular" color="low-emphasis">
                  <Typography color="error">*</Typography>は必須項目です。
                </Typography>
              </React.Fragment>
            ),
            size: 'S',
            className: 'container-description',
          },

          AccountHolder: {
            SectionTitle: {
              children: '担当者情報',
            },
            Name: {
              name: 'contact_name',
              label: '担当者氏名',
              isRequired: true,
              placeholder: '担当者氏名を入力',
              onChange: validateHandler('contact_name', validatorMap.contact_name),
              errorText: formErrors.contact_name,
            },
            Email: {
              name: 'contact_email_address',
              label: '担当者メールアドレス',
              isRequired: true,
              placeholder: '担当者メールアドレスを入力',
              onChange: validateHandler('contact_email_address', validatorMap.contact_email_address),
              errorText: formErrors.contact_email_address,
            },
            Contact: {
              name: 'contact_phone_number',
              label: '担当者電話番号',
              isRequired: true,
              placeholder: '担当者電話番号を入力',
              onChange: validateHandler('contact_phone_number', validatorMap.contact_phone_number),
              errorText: formErrors.contact_phone_number,
            },
          },
          CompanyInformation: {
            SectionTitle: {
              children: '会社情報',
            },
            LocationTitle: {
              children: '本社所在地',
              weight: 'regular',
            },
            CompanyName: {
              name: 'name',
              label: '会社名',
              isRequired: true,
              placeholder: '会社名を入力',
              onChange: validateHandler('name', validatorMap.name),
              errorText: formErrors.name,
            },
            PostCode: {
              name: 'postalCode',
              label: '郵便番号',
              isRequired: true,
              placeholder: '郵便番号を入力',
              onChange: validateHandler('postalCode', validatorMap.postalCode),
              errorText: formErrors.postalCode,
            },
            Prefecture: {
              name: 'addressLine1',
              label: '都道府県',
              isRequired: true,
              selectOptionValues: prefecturesOptions,
              placeholder: '都道府県を入力',
              onChange: validateHandler('addressLine1', validatorMap.addressLine1),
              errorText: formErrors.addressLine1,
            },
            City: {
              name: 'addressLine2',
              label: '市区町村',
              isRequired: true,
              placeholder: '市区町村を入力',
              onChange: validateHandler('addressLine2', validatorMap.addressLine2),
              errorText: formErrors.addressLine2,
            },
            TownAddress: {
              name: 'addressLine3',
              label: '町名・番地・建物・部屋番号',
              isRequired: true,
              placeholder: '町名・番地・建物・部屋番号を入力',
              onChange: validateHandler('addressLine3', validatorMap.addressLine3),
              errorText: formErrors.addressLine3,
            },
            RepresentativeContact: {
              name: 'phoneNumber',
              label: '代表電話番号',
              isRequired: true,
              placeholder: '代表電話番号を入力',
              onChange: validateHandler('phoneNumber', validatorMap.phoneNumber),
              errorText: formErrors.phoneNumber,
            },
            RepresentativePersonName: {
              name: 'representative_person_name',
              label: '代表者氏名',
              isRequired: true,
              placeholder: '代表者氏名を入力',
              onChange: validateHandler('representative_person_name', validatorMap.representative_person_name),
              errorText: formErrors.representative_person_name,
            },
            CompanyCapital: {
              name: 'capital_range',
              selectOptionValues: capitalRangeOptions,
              label: '資本金',
              placeholder: '資本金を入力',
              isRequired: true,
              postfixText: '円',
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
              onChange: validateHandler('size', validatorMap.size),
              errorText: formErrors.size,
            },
            HomePageUrl: {
              name: 'url',
              label: 'ホームページ',
              isRequired: true,
              placeholder: 'ホームページのURLを入力',
              onChange: validateHandler('url', validatorMap.url),
              errorText: formErrors.url,
            },
            AdditionalInformation: {
              name: 'additional_information',
              label: '募集予定のポジション概要',
              placeholder: '募集予定のポジションの概要を入力',
              onChange: validateHandler('additional_information', validatorMap.additional_information),
              errorText: formErrors.additional_information,
            },
          },
          Compliance: {
            CheckPrivacyAgreement: {
              name: 'privacy_agreement',
              label: (
                <div role="link" onClick={onOpenPolicy('PRIVACY_POLICY')}>
                  <Typography color="link" size="S">
                    プライバシーポリシー<Typography size="S">に同意</Typography>
                  </Typography>
                </div>
              ),
              onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
                const handler = validateHandler('privacy_agreement', validatorMap.privacy_agreement);
                handler(e.target.checked ? 'on' : null);
              },
              message: formErrors.privacy_agreement,
            },
            CheckUserAgreement: {
              name: 'user_agreement',
              label: (
                <div role="link" onClick={onOpenPolicy('USER_AGREEMENT')}>
                  <Typography color="link" size="S">
                    利用規約<Typography size="S">に同意</Typography>
                  </Typography>
                </div>
              ),
              onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
                const handler = validateHandler('user_agreement', validatorMap.user_agreement);
                handler(e.target.checked ? 'on' : null);
              },
              message: formErrors.user_agreement,
            },
          },
          SubmitButton: {
            label: <Typography color={isDisabled ? 'mid-emphasis' : 'text-on-primary'}>申し込む</Typography>,
            disable: isDisabled,
          },
        }}
      />
    </div>
  );
};
