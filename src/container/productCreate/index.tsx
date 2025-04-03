import {ProductCreate} from '../../components/ProductCreate';
import {routes} from '../../routes';
import {AppMiddleware, AppState, UpdateState} from '../../types/common';
import {useProductCreatePage} from './hook';

export const ProductCreatePageContainer = (state: AppState, middleware: AppMiddleware, updateState: UpdateState) => {
  const createProductPage = useProductCreatePage(state, middleware, updateState);

  if (createProductPage.type === 'render') {
    return <ProductCreate categories={createProductPage.data.categories} />;
  }
  middleware.redirect(routes.notFound);
};
