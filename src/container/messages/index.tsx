import React from 'react';

import {MessagesPage} from '../../components/Messages';
import {routes} from '../../routes';
import {AppMiddleware, AppState, UpdateState} from '../../types/common';
import {useMessagesPage} from './hook';

export type MessagesPageContainerProps = {
  state: AppState;
  middleware: AppMiddleware;
  updateState: UpdateState;
};

export const MessagesPageContainer: React.FC<MessagesPageContainerProps> = ({state, middleware, updateState}) => {
  const messagesPage = useMessagesPage(state, middleware, updateState);

  if (messagesPage.type === 'render') {
    return (
      <MessagesPage
        messages={messagesPage.data.messages}
        topics={messagesPage.data.topics}
        isMenuOpen={messagesPage.data.isMenuOpen}
        onMenuOpen={messagesPage.data.onMenuOpen}
        onSendMessage={messagesPage.data.onSendMessage}
        selectedTopic={messagesPage.data.selectedTopic}
        onRedirect={messagesPage.data.onRedirect}
        onLoadMoreMessages={messagesPage.data.onLoadMoreMessages}
        onLoadMoreTopics={messagesPage.data.onLoadMoreTopics}
        isLoading={messagesPage.data.isLoading}
      />
    );
  }
  middleware.redirect(routes.products);
  return null;
};
