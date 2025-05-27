import {JobStatus} from '../constants';
import {CustomProduct} from '../types/product';

export const getPublicationStatus = (status: CustomProduct['publication']['status'], since: string, until: string) => {
  const date = new Date().getTime();
  const sinceDate = new Date(since).getTime();
  const untilDate = new Date(until).getTime();

  if (status === 'ACTIVE') {
    if (!since && !until) return {isActive: true, text: JobStatus.ACTIVE};

    if (!since && date < untilDate) return {isActive: true, text: JobStatus.ACTIVE};
    if (!since && date >= untilDate) return {isActive: false, text: JobStatus.AFTER_PUBLISH};

    if (!until && date > sinceDate) return {isActive: true, text: JobStatus.ACTIVE};
    if (!until && date <= sinceDate) return {isActive: false, text: JobStatus.BEFORE_PUBLISH};

    if (date >= sinceDate && date <= untilDate) return {isActive: true, text: JobStatus.ACTIVE};
    if (date > untilDate) return {isActive: false, text: JobStatus.AFTER_PUBLISH};

    // (date < sinceDate)
    return {isActive: false, text: JobStatus.BEFORE_PUBLISH};
  }
  if (status === 'ARCHIVED') {
    return {isActive: false, text: JobStatus.ARCHIVED};
  }
  if (status === 'DRAFT') {
    return {isActive: false, text: JobStatus.DRAFT};
  }
  return {isActive: true, text: ''};
};
