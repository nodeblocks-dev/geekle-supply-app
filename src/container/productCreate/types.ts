import {Category} from '@nodeblocks/matching-app-domain';

import {CustomProduct} from '../../types/product';

export type ProductCreatePageResultData = {
  onCreate: (product: CustomProduct) => Promise<void>;
  categories: Category[];
};
