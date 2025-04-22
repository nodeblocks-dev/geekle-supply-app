import {CustomProduct} from '../types/product';

export const getPublicationStatus = (status: CustomProduct['publication']['status'], since: string, until: string) => {
  const date = new Date().getUTCDate();
  const sinceDate = new Date(since).getUTCDate();
  const untilDate = new Date(until).getUTCDate();

  if (status === 'ACTIVE') {
    if (!since && !until) return {isActive: true, text: '公開中'};
    if (date > sinceDate && date < untilDate) return {isActive: true, text: '公開中'};
    if (date > sinceDate && !until) return {isActive: true, text: '公開中'};
    if (date < untilDate && !since) return {isActive: true, text: '公開中'};
    return {isActive: false, text: '公開前'};
  }
  if (status === 'ARCHIVED') {
    return {isActive: false, text: 'アーカイブ'};
  }
  if (status === 'DRAFT') {
    return {isActive: false, text: '非公開'};
  }
  return {isActive: true, text: ''};
};
