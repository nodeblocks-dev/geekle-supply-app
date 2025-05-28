import {jobStatus} from '../translations';
import {CustomProduct} from '../types/product';

export const getPublicationStatus = (status: CustomProduct['publication']['status'], since: string, until: string) => {
  const date = new Date().getTime();
  const sinceDate = new Date(since).getTime();
  const untilDate = new Date(until).getTime();

  if (status === 'ACTIVE') {
    if (!since && !until) return {isActive: true, text: jobStatus.active};

    if (!since && date < untilDate) return {isActive: true, text: jobStatus.active};
    if (!since && date >= untilDate) return {isActive: false, text: jobStatus.afterPublish};

    if (!until && date > sinceDate) return {isActive: true, text: jobStatus.active};
    if (!until && date <= sinceDate) return {isActive: false, text: jobStatus.beforePublish};

    if (date >= sinceDate && date <= untilDate) return {isActive: true, text: jobStatus.active};
    if (date > untilDate) return {isActive: false, text: jobStatus.afterPublish};

    // (date < sinceDate)
    return {isActive: false, text: jobStatus.beforePublish};
  }
  if (status === 'ARCHIVED') {
    return {isActive: false, text: jobStatus.archived};
  }
  if (status === 'DRAFT') {
    return {isActive: false, text: jobStatus.draft};
  }
  return {isActive: true, text: ''};
};
