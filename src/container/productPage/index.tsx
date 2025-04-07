import {ProductPage} from '../../components/ProductPage';
import {routes} from '../../routes';
import {AppMiddleware, AppState, Toast} from '../../types/common';
import {LoadingScreen} from '../../ui-kit/LoadingScreen';
import {useProductPage} from './hook';

export const ProductPageContainer = (state: AppState, middleware: AppMiddleware, toast: Toast) => {
  const productPage = useProductPage(state, middleware, toast);

  if (productPage.type === 'render') {
    if (!productPage.data.product?.id) {
      return <LoadingScreen />;
    }
    return (
      <ProductPage
        product={productPage.data.product}
        onRedirectToProductPage={productPage.data.onRedirectToProductPage}
      />
    );
  }
  middleware.redirect(routes.notFound);
};
