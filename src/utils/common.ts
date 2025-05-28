import {errorMessages} from '../constants';

export const getErrorMessage = (errors: unknown[]): string => {
  const last = errors?.[errors?.length - 1] as unknown as {code: string};
  if (!last) {
    return '';
  }
  return errorMessages[last?.code?.toUpperCase() as keyof typeof errorMessages] || errorMessages.COMMON_ERROR;
};

export const getTotalPages = (total: number, pageSize: number) => {
  return Math.ceil(total / pageSize) || 1;
};

export function getAvatarColor(topicId: string) {
  return String((topicId?.charCodeAt(topicId?.length - 1) % 10) + 1) as
    | '1'
    | '2'
    | '3'
    | '4'
    | '5'
    | '6'
    | '7'
    | '8'
    | '9'
    | '10';
}

enum AttachmentRejectionError {
  UNSUPPORTED_FILE_FORMAT,
  FILE_IS_TOO_LARGE,
  COMMON_ERROR,
}

export const parseAttachmentRejectionError = (message: string) => {
  if (message === 'File type not accepted') {
    return AttachmentRejectionError.UNSUPPORTED_FILE_FORMAT;
  }
  if (message === 'File too large') {
    return AttachmentRejectionError.FILE_IS_TOO_LARGE;
  }
  return AttachmentRejectionError.COMMON_ERROR;
};

export const getAttachmentRejectionErrorMessage = (error: AttachmentRejectionError) => {
  switch (error) {
    case AttachmentRejectionError.UNSUPPORTED_FILE_FORMAT:
      return errorMessages.IMAGE_TYPE_NOT_ACCEPTED;
    case AttachmentRejectionError.FILE_IS_TOO_LARGE:
      return errorMessages.IMAGE_SIZE_TOO_LARGE;
    case AttachmentRejectionError.COMMON_ERROR:
      return errorMessages.IMAGE_UPLOAD_ERROR;
  }
};
