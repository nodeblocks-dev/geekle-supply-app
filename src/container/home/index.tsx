import {HomePage} from '../../components/Home';
import {AppMiddleware} from '../../types/common';
import {useHomePage} from './hook';

export const HomePageContainer = (middleware: AppMiddleware) => {
  const homePage = useHomePage(middleware);

  if (homePage.type === 'render') {
    return <HomePage onRedirect={homePage.data.onRedirect} />;
  }

  middleware.redirect(homePage.url);
};
