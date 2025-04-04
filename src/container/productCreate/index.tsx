import {ProductCreate} from '../../components/ProductCreate';
import {routes} from '../../routes';
import {AppMiddleware, AppState, Toast} from '../../types/common';
import {useProductCreatePage} from './hook';

export const ProductCreatePageContainer = (state: AppState, middleware: AppMiddleware, toast: Toast) => {
  const createProductPage = useProductCreatePage(state, middleware, toast);

  if (createProductPage.type === 'render') {
    return (
      <ProductCreate
        categories={createProductPage.data.categories}
        attributes={createProductPage.data.attributes}
        onCreate={createProductPage.data.onCreate}
        onUploadAttachment={createProductPage.data.onUploadAttachment}
        onDeleteAttachment={createProductPage.data.onDeleteAttachment}
      />
    );
  }
  middleware.redirect(routes.notFound);
};
