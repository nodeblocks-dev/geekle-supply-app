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

export const setTime = (date?: string, time?: string): string => {
  if (!date || !time) return '';
  const dateObj = new Date(date);
  const [hours, minutes] = time.split(':').map(Number);
  dateObj.setHours(hours, minutes, 0, 0);

  const year = dateObj.getFullYear();
  const month = String(dateObj.getMonth() + 1).padStart(2, '0');
  const day = String(dateObj.getDate()).padStart(2, '0');
  const formattedHours = String(hours).padStart(2, '0');
  const formattedMinutes = String(minutes).padStart(2, '0');

  return `${year}-${month}-${day}T${formattedHours}:${formattedMinutes}:00.000Z`;
};

export const getTime = (date?: string): {date: string; time: string} => {
  if (!date) return {date: '', time: ''};
  const dateObj = new Date(date);
  return {
    date: `${dateObj.getFullYear()}-${String(dateObj.getMonth() + 1).padStart(2, '0')}-${String(dateObj.getDate()).padStart(2, '0')}`,
    time: `${String(dateObj.getHours()).padStart(2, '0')}:${String(dateObj.getMinutes()).padStart(2, '0')}`,
  };
};
