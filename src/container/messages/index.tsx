import React from 'react';

import {MessagesPage} from '../../components/Messages';
import {AppMiddleware, AppState, UpdateState} from '../../types/common';
import {useMessagesPage} from './hook';

export type MessagesPageContainerProps = {
  state: AppState;
  middleware: AppMiddleware;
  updateState: UpdateState;
};

export const MessagesPageContainer: React.FC<MessagesPageContainerProps> = ({state, middleware}) => {
  const {data} = useMessagesPage(state, middleware);

  return (
    <MessagesPage
      messages={data.messages}
      topics={data.topics}
      isMenuOpen={data.isMenuOpen}
      onMenuOpen={data.onMenuOpen}
      onSendMessage={data.onSendMessage}
      selectedTopic={data.selectedTopic}
      onRedirect={data.onRedirect}
      onLoadMoreMessages={data.onLoadMoreMessages}
      onLoadMoreTopics={data.onLoadMoreTopics}
      isLoading={data.isLoading}
      loggedInUserName={data.loggedInUserName}
      onCommentInputChange={data.onCommentInputChange}
      commentInputError={data.commentInputError}
    />
  );
};
