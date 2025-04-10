import {CustomOrganization, UpdateOrganizationInput} from '../../types/organization';

export type OrganizationUpdatePageResultData = {
  onUpdate: (data: UpdateOrganizationInput['payload']) => Promise<boolean>;
  onCreateFile: (
    file: File,
    type: 'iconImage' | 'logoImage',
  ) => Promise<{file: File; localUrl: string; base64: string} | undefined>;
  onRedirect: () => void;
  organization?: CustomOrganization;
};
