import {CapitalRange} from '../types/organization';

export const formatCompensation = (amount: string, type: string) => {
  let typeText = '';
  switch (type) {
    case 'month':
      typeText = '月給';
      break;
    case 'year':
      typeText = '年収';
      break;
    case 'day':
      typeText = '日給';
      break;
    case 'hour':
      typeText = '時給';
      break;
    default:
      typeText = '';
  }
  const one_man = 10000;
  let count = 0;
  if (amount.includes('-')) {
    const [from, to] = amount.split('-');
    count = from && to ? parseInt(from) + parseInt(to) / 2 : 0;
  } else {
    count = parseInt(amount.replace(/[^\d]/g, ''));
  }
  return `${typeText}${Math.floor(count / one_man) ? `${Math.floor(count / one_man)}万` : `${count}円`}〜`;
};

export const formatCapitalRange = (value?: CapitalRange): string => {
  if (!value) return '-';
  switch (value) {
    case 'lt1000000':
      return '100万未満';
    case '1000000-3000000':
      return '100万〜300万';
    case '3000000-5000000':
      return '300万〜500万';
    case '5000000-10000000':
      return '500万〜1,000万';
    case 'gt10000000':
      return '1,000万以上';
    default:
      return value;
  }
};
