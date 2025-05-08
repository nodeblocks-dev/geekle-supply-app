import {CustomOrganization} from '../../types/organization';

export type OrganizationUpdatePageResultData = {
  onUpdate: (data: CustomOrganization) => Promise<boolean>;
  onRedirect: () => void;
  companyName: string;
};
