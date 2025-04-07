export const formatDate = (dateString?: string, withTime?: boolean): string => {
  if (!dateString) return '-';

  try {
    const date = new Date(dateString);

    // Check if date is valid
    if (isNaN(date.getTime())) {
      return '-';
    }

    const year = date.getFullYear();
    // getMonth() returns 0-11, so add 1 to get 1-12
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const time = withTime
      ? ` ${date.getHours()?.toString().padStart(2, '0')}:${date.getMinutes()?.toString().padStart(2, '0')}`
      : '';

    return `${year}/${month}/${day}${time}`;
  } catch {
    return '-';
  }
};

export const formatDateWithKangi = (dateString?: string): string => {
  if (!dateString) return '-';

  const date = new Date(dateString);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `応募日 : ${year}年${month}月${day}日`;
};

export const isTheSameDay = (date1: string, date2: string): boolean => {
  const date1Obj = new Date(date1);
  const date2Obj = new Date(date2);

  return date1Obj.toDateString() === date2Obj.toDateString();
};
