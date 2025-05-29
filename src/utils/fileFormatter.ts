import {MAX_IMAGE_SIZE_BASE64, MIN_IMAGE_WIDTH, SUPPORTED_IMAGE_TYPES} from '../constants';

export const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const base64String = reader.result as string;
      const base64Content = base64String.split(',')[1];
      resolve(base64Content);
    };

    reader.onerror = error => {
      reject(error);
    };

    reader.readAsDataURL(file);
  });
};

export const checkMaxSizeBase64 = (base64: string, kb = MAX_IMAGE_SIZE_BASE64) => {
  const base64Size = base64.length;
  return base64Size <= kb * 1024;
};

export const checkFileWidth = async (file: File, width = MIN_IMAGE_WIDTH) => {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);

    const img = new Image();

    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      resolve(img.width >= width);
    };

    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error('Failed to load image'));
    };

    // Start loading the image
    img.src = objectUrl;
  });
};

export const checkFileType = (file: File, types: string[] = SUPPORTED_IMAGE_TYPES) => {
  const extension = file.name.split('.').pop()?.toLowerCase();
  if (!extension) return false;
  return types.includes(extension);
};
