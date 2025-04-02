import {type api} from '@basaldev/blocks-frontend-sdk';

export type YearsExperienceMap = {
  [key: string]: string;
};

export type UserCustomFields = {
  katakana_name?: string;
  profession_category_names?: string[];
  skills?: string[];
  years_experience?: YearsExperienceMap;
  compensation_type?: string;
  compensation_amount?: string;
  is_signup_wizard_complete?: boolean;
};

export type CustomUser = api.UserResponse<UserCustomFields>;

export type UpdateUser = Partial<
  Omit<
    CustomUser,
    | 'id'
    | 'createdAt'
    | 'updatedAt'
    | 'provider'
    | 'providerId'
    | 'isLocked'
    | 'failedAttempts'
    | 'reviewStats'
    | 'typeId'
    | 'emailVerified'
    | 'email'
  >
>;
