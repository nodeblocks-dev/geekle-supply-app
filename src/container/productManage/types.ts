import {Attribute, Category} from '../../types/common';
import {CreateProduct} from '../../types/product';

export type ConfigDataT = Partial<{
  id?: string;
  isInitialDataLoaded?: boolean;
  name: string;
  categoryId: string;
  compensation_type: string;
  compensation_amount: string;
  contract_months: string;
  description: string;
  position_requirements: string;
  skills: string[];
  address1: string;
  address2: string;
  additionalInformation: string;
  supports_remote_work: boolean;
  work_compensation: string;
  work_start_time: string;
  work_end_time: string;
  image: {
    url: string;
    id?: string;
  };
}>;

export type ProductManagePageResultData = {
  onSubmit: (data: CreateProduct) => Promise<void>;
  categories: Category[];
  attributes: Attribute[];
  onUploadAttachment: (file: File[]) => Promise<{url: string; id: string} | undefined>;
  onDeleteAttachment: () => Promise<void>;
  onRejectAttachment: (file: File, message: string) => void;
  configData: ConfigDataT;
  onFormChange: (values: ConfigDataT) => void;
  categoriesOptions?: {label: string; value: string}[];
  attributeItemOptions?: {key: string; label: string; items: {key: string; label: string}[]}[];
  errors: Record<keyof Omit<ConfigDataT, 'isInitialDataLoaded' | 'id'>, string>;
  onAtachmentModalOpen: () => void;
  onAtachmentModalClose: () => void;
  isModalOpen: boolean;
  hasEmptyRequiredFields: boolean;
  isFormValid: boolean;
  getActiveCategorySkills: (
    skills: string[],
    categories: Category[],
    attributes: Attribute[],
    categoryId?: string,
  ) => string[];
  extractSkills: (data: ConfigDataT) => string[];
};
