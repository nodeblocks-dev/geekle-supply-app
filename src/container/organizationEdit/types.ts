import {CustomOrganization} from '../../types/organization';

export type OrganizationUpdatePageResultData = {
  onUpdate: (data: CustomOrganization) => Promise<boolean>;
  onRedirect: () => void;
  onUploadAttachment: (file: File[]) => Promise<{url: string; id: string} | undefined>;
  onDeleteAttachment: () => Promise<boolean>;
  organization: {
    id?: string;
    description?: string;
    organizationSummary?: string;
    postalCode?: string;
    name?: string;
    iconImageUri?: string;
    logoImageUri?: string;
    prefecture?: string;
    city?: string;
    townAddress?: string;
    phoneNumber?: string;
    capitalRange?: string;
    size?: string;
    industry?: string;
    industryCategory?: string;
    url?: string;
    establishmentDate?: string;
    representativePersonName?: string;
  };
};
