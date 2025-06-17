import './styles.css';

import {Typography} from '@basaldev/blocks-frontend-framework';
import {CreateOrganization} from '@nodeblocks/frontend-create-organization-block';
import React, {useState} from 'react';

import {capitalRangeOptions, companySizeOptions, links, prefecturesOptions} from '../../constants';
import {CapitalRange, CustomOrganization} from '../../types/organization';
import {
  validateAddress,
  validateCompanyName,
  validateEmailOnBlur,
  validateEmailOnChange,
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
  contact_email_address: validateEmailOnChange,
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

  const isDisabled = Object.values(formErrors).some(error => error !== '') || !isAllFilled || isSubmitDisabled;

  const onOpenPolicy = (policy: 'PRIVACY_POLICY' | 'USER_AGREEMENT') => (e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    window.open(links[policy], '_blank');
  };

  const validateInputOnBlur = (value: string, name: string) => {
    let errorMessage = '';

    if (name === 'contact_email_address') {
      const validationResult = validateEmailOnBlur(value);
      if (!validationResult.isValid) {
        errorMessage = validationResult.errorMessage || '';
      }
    }

    return errorMessage;
  };

  const onInputBlur = ({target: {name, value}}: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const errorMessage = validateInputOnBlur(value, name);
    setFormErrors(prev => ({...prev, [name]: errorMessage}));
  };

  return (
    <div className="nbb-create-organization-signup">
      <CreateOrganization
        onCreateOrganization={async input => {
          const data = input as Record<string, string>;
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
              capital_range: data.capital_range as CapitalRange,
              representative_person_name: data.representative_person_name,
            },
          });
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
                  children: '利用申込み',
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
              },
              form: {
                ...defaultBlocks.form,
                props: {
                  ...defaultBlocks.form.props,
                  children({defaultBlocks, defaultBlockOrder}) {
                    return {
                      blocks: {
                        ...defaultBlocks,
                        accountHolder: {
                          ...defaultBlocks.accountHolder,
                          props: {
                            ...defaultBlocks.accountHolder.props,
                            children({defaultBlocks, defaultBlockOrder}) {
                              return {
                                blocks: {
                                  ...defaultBlocks,
                                  sectionTitle: {
                                    ...defaultBlocks.sectionTitle,
                                    props: {
                                      ...defaultBlocks.sectionTitle.props,
                                      children: '担当者情報',
                                    },
                                  },
                                  nameField: {
                                    ...defaultBlocks.nameField,
                                    props: {
                                      ...defaultBlocks.nameField.props,
                                      name: 'contact_name',
                                      label: '担当者氏名',
                                      isRequired: true,
                                      placeholder: '担当者氏名を入力',
                                      onChange: validateHandler('contact_name', validatorMap.contact_name),
                                      errorText: formErrors.contact_name,
                                    },
                                  },
                                  emailField: {
                                    ...defaultBlocks.emailField,
                                    props: {
                                      ...defaultBlocks.emailField.props,
                                      name: 'contact_email_address',
                                      label: '担当者メールアドレス',
                                      isRequired: true,
                                      placeholder: '担当者メールアドレスを入力',
                                      onChange: validateHandler(
                                        'contact_email_address',
                                        validatorMap.contact_email_address,
                                      ),
                                      errorText: formErrors.contact_email_address,
                                      onBlur: onInputBlur,
                                    },
                                  },
                                  contactField: {
                                    ...defaultBlocks.contactField,
                                    props: {
                                      ...defaultBlocks.contactField.props,
                                      name: 'contact_phone_number',
                                      label: '担当者電話番号',
                                      isRequired: true,
                                      placeholder: '担当者電話番号を入力',
                                      onChange: validateHandler(
                                        'contact_phone_number',
                                        validatorMap.contact_phone_number,
                                      ),
                                      errorText: formErrors.contact_phone_number,
                                      inputMode: 'numeric',
                                    },
                                  },
                                },
                                blockOrder: defaultBlockOrder,
                              };
                            },
                          },
                        },
                        companyInformation: {
                          ...defaultBlocks.companyInformation,
                          props: {
                            ...defaultBlocks.companyInformation.props,
                            children({defaultBlocks, defaultBlockOrder}) {
                              return {
                                blocks: {
                                  ...defaultBlocks,
                                  sectionTitle: {
                                    ...defaultBlocks.sectionTitle,
                                    props: {
                                      ...defaultBlocks.sectionTitle.props,
                                      children: '会社情報',
                                    },
                                  },
                                  locationTitle: {
                                    ...defaultBlocks.locationTitle,
                                    props: {
                                      ...defaultBlocks.locationTitle.props,
                                      children: '本社所在地',
                                      weight: 'regular',
                                    },
                                  },
                                  companyName: {
                                    ...defaultBlocks.companyName,
                                    props: {
                                      ...defaultBlocks.companyName.props,
                                      name: 'name',
                                      label: '会社名',
                                      isRequired: true,
                                      placeholder: '会社名を入力',
                                      onChange: validateHandler('name', validatorMap.name),
                                      errorText: formErrors.name,
                                    },
                                  },
                                  postCode: {
                                    ...defaultBlocks.postCode,
                                    props: {
                                      ...defaultBlocks.postCode.props,
                                      name: 'postalCode',
                                      label: '郵便番号',
                                      isRequired: true,
                                      placeholder: '郵便番号を入力',
                                      onChange: validateHandler('postalCode', validatorMap.postalCode),
                                      errorText: formErrors.postalCode,
                                      inputMode: 'numeric',
                                    },
                                  },
                                  prefecture: {
                                    ...defaultBlocks.prefecture,
                                    props: {
                                      ...defaultBlocks.prefecture.props,
                                      name: 'addressLine1',
                                      label: '都道府県',
                                      isRequired: true,
                                      selectOptionValues: prefecturesOptions,
                                      placeholder: '都道府県を入力',
                                      onChange: validateHandler('addressLine1', validatorMap.addressLine1),
                                      errorText: formErrors.addressLine1,
                                    },
                                  },
                                  city: {
                                    ...defaultBlocks.city,
                                    props: {
                                      ...defaultBlocks.city.props,
                                      name: 'addressLine2',
                                      label: '市区町村',
                                      isRequired: true,
                                      placeholder: '市区町村を入力',
                                      onChange: validateHandler('addressLine2', validatorMap.addressLine2),
                                      errorText: formErrors.addressLine2,
                                    },
                                  },
                                  townAddress: {
                                    ...defaultBlocks.townAddress,
                                    props: {
                                      ...defaultBlocks.townAddress.props,
                                      name: 'addressLine3',
                                      label: '町名・番地・建物・部屋番号',
                                      isRequired: true,
                                      placeholder: '町名・番地・建物・部屋番号を入力',
                                      onChange: validateHandler('addressLine3', validatorMap.addressLine3),
                                      errorText: formErrors.addressLine3,
                                    },
                                  },
                                  representativeContact: {
                                    ...defaultBlocks.representativeContact,
                                    props: {
                                      ...defaultBlocks.representativeContact.props,
                                      name: 'phoneNumber',
                                      label: '代表電話番号',
                                      isRequired: true,
                                      placeholder: '代表電話番号を入力',
                                      onChange: validateHandler('phoneNumber', validatorMap.phoneNumber),
                                      errorText: formErrors.phoneNumber,
                                      inputMode: 'numeric',
                                    },
                                  },
                                  representativePersonName: {
                                    ...defaultBlocks.representativePersonName,
                                    props: {
                                      ...defaultBlocks.representativePersonName.props,
                                      name: 'representative_person_name',
                                      label: '代表者氏名',
                                      isRequired: true,
                                      placeholder: '代表者氏名を入力',
                                      onChange: validateHandler(
                                        'representative_person_name',
                                        validatorMap.representative_person_name,
                                      ),
                                      errorText: formErrors.representative_person_name,
                                    },
                                  },
                                  companyCapital: {
                                    ...defaultBlocks.companyCapital,
                                    props: {
                                      ...defaultBlocks.companyCapital.props,
                                      name: 'capital_range',
                                      selectOptionValues: capitalRangeOptions,
                                      label: '資本金',
                                      placeholder: '資本金を入力',
                                      isRequired: true,
                                      postfixText: '円',
                                      onChange: validateHandler('capital_range', validatorMap.capital_range),
                                      errorText: formErrors.capital_range,
                                    },
                                  },
                                  companySize: {
                                    ...defaultBlocks.companySize,
                                    props: {
                                      ...defaultBlocks.companySize.props,
                                      name: 'size',
                                      selectOptionValues: companySizeOptions,
                                      label: '従業員数',
                                      placeholder: '従業員数を入力',
                                      isRequired: true,
                                      postfixText: '人',
                                      onChange: validateHandler('size', validatorMap.size),
                                      errorText: formErrors.size,
                                    },
                                  },
                                  homePageUrl: {
                                    ...defaultBlocks.homePageUrl,
                                    props: {
                                      ...defaultBlocks.homePageUrl.props,
                                      name: 'url',
                                      label: 'ホームページ',
                                      isRequired: true,
                                      placeholder: 'ホームページのURLを入力',
                                      onChange: validateHandler('url', validatorMap.url),
                                      errorText: formErrors.url,
                                    },
                                  },
                                  additionalInformation: {
                                    ...defaultBlocks.additionalInformation,
                                    props: {
                                      ...defaultBlocks.additionalInformation.props,
                                      name: 'additional_information',
                                      label: '募集予定のポジション概要',
                                      placeholder: '募集予定のポジションの概要を入力',
                                      onChange: validateHandler(
                                        'additional_information',
                                        validatorMap.additional_information,
                                      ),
                                      errorText: formErrors.additional_information,
                                    },
                                  },
                                },
                                blockOrder: defaultBlockOrder,
                              };
                            },
                          },
                        },
                        compliance: {
                          ...defaultBlocks.compliance,
                          props: {
                            ...defaultBlocks.compliance.props,
                            children({defaultBlocks, defaultBlockOrder}) {
                              return {
                                blocks: {
                                  ...defaultBlocks,
                                  checkPrivacyAgreement: {
                                    ...defaultBlocks.checkPrivacyAgreement,
                                    props: {
                                      ...defaultBlocks.checkPrivacyAgreement.props,
                                      name: 'privacy_agreement',
                                      label: (
                                        <div role="link" onClick={onOpenPolicy('PRIVACY_POLICY')}>
                                          <Typography color="link" size="S">
                                            プライバシーポリシー<Typography size="S">に同意</Typography>
                                          </Typography>
                                        </div>
                                      ),
                                      onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
                                        const handler = validateHandler(
                                          'privacy_agreement',
                                          validatorMap.privacy_agreement,
                                        );
                                        handler(e.target.checked ? 'on' : null);
                                      },
                                      message: formErrors.privacy_agreement,
                                    },
                                  },
                                  checkUserAgreement: {
                                    ...defaultBlocks.checkUserAgreement,
                                    props: {
                                      ...defaultBlocks.checkUserAgreement.props,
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
                                },
                                blockOrder: defaultBlockOrder,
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
                              <Typography color={isDisabled ? 'mid-emphasis' : 'text-on-primary'}>申し込む</Typography>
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
    </div>
  );
};
