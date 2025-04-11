import {useEffect} from 'react';

import {AppMiddleware, AppState, Message, UpdateState} from '../../types/common';
import {ResultRender} from '../types';
import {MessagesPageResultData} from './types';

export const useMessagesPage = (
  state: AppState,
  middleware: AppMiddleware,
  updateState: UpdateState,
): ResultRender<MessagesPageResultData> => {
  const searchParams = new URLSearchParams(window.location.search);
  const topicId = searchParams.get('topicId') ?? undefined;

  const selectedTopic = state.topics.find(topic => topic.id === topicId);

  const onActionToggleMenu = () => {
    middleware.onActionToggleMenu(!state.isMenuOpen);
  };

  const onSendMessage = async (message: string) => {
    if (!state.sessionState?.userId || !state.sessionState?.tenantId || !selectedTopic?.id) {
      return;
    }
    const res = await middleware.onSendMessage(state.sessionState?.userId, selectedTopic?.id, message);
    if (res.ok) {
      updateState('messages', [...state.messages]);
    }
  };

  const onRedirect = (url: string) => {
    middleware.redirect(url);
  };

  useEffect(() => {
    const updateMessages = (messages: Message) => {
      console.log('messages', messages);
      updateState('messages', [...state.messages, messages]);
    };

    const subscribe = async () => {
      if (!selectedTopic?.ownerIds[0]) {
        return;
      }
      await middleware.onSocketSubscribeToUserId(selectedTopic.ownerIds[0], () => {}, updateMessages);
      return () => {
        console.log('unsubscribe', selectedTopic.ownerIds[0]);
        middleware.onSocketUnSubscribeToUserId(selectedTopic.ownerIds[0]);
      };
    };

    subscribe();
  }, [middleware, selectedTopic?.ownerIds, state.messages, updateState]);

  return {
    type: 'render',
    data: {
      messages: state.messages,
      topics: state.topics,
      isMenuOpen: state.isMenuOpen,
      onMenuOpen: onActionToggleMenu,
      onSendMessage,
      selectedTopic,
      onRedirect,
    },
  };
};
