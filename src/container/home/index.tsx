import React from 'react';

import {HomePage} from '../../components/Home';
import {AppMiddleware} from '../../types/common';
import {useHomePage} from './hook';

export type HomePageContainerProps = {
  middleware: AppMiddleware;
};

export const HomePageContainer: React.FC<HomePageContainerProps> = ({middleware}) => {
  const homePage = useHomePage(middleware);

  if (homePage.type === 'render') {
    return <HomePage onRedirect={homePage.data.onRedirect} />;
  }

  middleware.redirect(homePage.url);
  return null;
};
