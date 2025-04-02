import {errorMessages} from '../constants';

export const getErrorMessage = (errors: unknown[]): string => {
  const last = errors?.[errors?.length - 1] as unknown as {code: string};
  if (!last) {
    return errorMessages.COMMON_ERROR;
  }
  return errorMessages[last?.code?.toUpperCase() as keyof typeof errorMessages] || errorMessages.COMMON_ERROR;
};

export const getTotalPages = (total: number, pageSize: number) => {
  return Math.ceil(total / pageSize);
};
