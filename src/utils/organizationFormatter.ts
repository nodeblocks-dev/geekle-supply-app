import {CustomOrganization} from '../types/organization';

export const formatOrganization = (organization: CustomOrganization) => {
  return {
    companyName: organization?.name,
    companyLogoUrl: organization?.logoImageUri,

    companyTags: [
      {key: 'industry', value: organization?.customFields?.industry || '-'},
      {key: 'url', value: organization?.url || '-'},
    ],
    companyAbout: organization?.description,
    companyActivities: organization?.customFields?.organization_summary,
    companyRegisteredInformation: [
      {key: '会社名', value: '任天堂株式会社'},
      {
        key: '本社所在地',
        value: `${organization?.addressLine3} ${organization?.addressLine2} ${organization?.addressLine1}`,
      },
    ],
  };
};
