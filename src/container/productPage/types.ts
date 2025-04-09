import {CustomProduct} from '../../types/product';

export type ProductPageResultData = {
  product?: CustomProduct;
  onRedirectToProductPage: () => void;
  onRedirectToProductUpdatePage: () => void;
};
