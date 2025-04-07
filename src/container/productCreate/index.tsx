import {ManageProduct} from '../../components/ManageProduct';
import {routes} from '../../routes';
import {AppMiddleware, AppState, Toast} from '../../types/common';
import {useProductCreatePage} from './hook';

export const ProductCreatePageContainer = (state: AppState, middleware: AppMiddleware, toast: Toast) => {
  const createProductPage = useProductCreatePage(state, middleware, toast);

  if (createProductPage.type === 'render') {
    return (
      <ManageProduct
        categories={createProductPage.data.categories}
        attributes={createProductPage.data.attributes}
        onSubmit={createProductPage.data.onCreate}
        onUploadAttachment={createProductPage.data.onUploadAttachment}
        onDeleteAttachment={createProductPage.data.onDeleteAttachment}
      />
    );
  }
  middleware.redirect(routes.notFound);
};
