import {api} from '@basaldev/blocks-frontend-sdk';

export type CompensationType = 'month' | 'year' | 'hour' | 'day';

export type ProductCustomFields = {
  compensation_amount: string;
  compensation_type: CompensationType;
  contract_months: number;
  position_requirements: string;
  supports_remote_work: boolean;
  work_compensation: string;
  work_end_time: string;
  work_start_time: string;
  order_count?: number;
};

export type CustomProduct = api.ProductResponse<ProductCustomFields>;

export type CreateProduct = api.CreateProductDto<ProductCustomFields>;

export type PublicationStatusTabs = 'archive' | 'beforePublication' | 'notPublished' | 'published' | 'publicationEnded';

export type PublicationStatus = 'DRAFT' | 'ACTIVE' | 'ARCHIVED';

export type ScheduleTimeData = {
  start_date: string;
  end_date: string;
  start_time: string;
  end_time: string;
};
