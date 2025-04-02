import {HomePage} from '../../components/Home';
import {AppMiddleware} from '../../types/common';
import {Routes} from '../../types/common';
import {useHomePage} from './hook';

export const HomePageContainer = (middleware: AppMiddleware, routes: Routes) => {
  const homePage = useHomePage(middleware, routes);

  if (homePage.type === 'render') {
    return <HomePage onRedirect={homePage.data.onRedirect} />;
  }

  middleware.redirect(homePage.url);
};
