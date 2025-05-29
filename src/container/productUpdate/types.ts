import {Attribute, Category} from '../../types/common';
import {CreateProduct, CustomProduct} from '../../types/product';

export type ProductUpdatePageResultData = {
  product?: CustomProduct;
  onUpdate: (product: CreateProduct) => Promise<void>;
  categories: Category[];
  attributes: Attribute[];
  onUploadAttachment: (file: File[]) => Promise<{url: string; id: string} | undefined>;
  onDeleteAttachment: () => Promise<boolean>;
  onRejectAttachment: (file: File, message: string) => void;
};
