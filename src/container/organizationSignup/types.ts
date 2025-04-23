import {CustomOrganization} from '../../types/organization';

export type OrganizationSignupPageResultData = {
  error?: string;
  onCreate: (data: CustomOrganization) => Promise<void>;
  isSubmitDisabled: boolean;
};
