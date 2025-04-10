import {MAX_IMAGE_SIZE_BASE64, MIN_IMAGE_WIDTH} from '../constants';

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

export const checkFileWidth = (file: File, width = MIN_IMAGE_WIDTH) => {
  const image = new Image();
  image.src = URL.createObjectURL(file);
  return image.width >= width;
};
