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

  const onLoadMore = () => {
    console.log('load more');
  };

  useEffect(() => {
    const updateMessages = (messages: Message) => {
      console.log('updateMessages', messages);
      updateState('messages', [...state.messages, messages]);
    };

    const subscribe = async () => {
      if (!state.sessionState?.tenantId) return;
      await middleware.onSocketSubscribeToOrganizationId(state.sessionState?.tenantId, console.log, updateMessages);
    };

    const unsubscribe = async () => {
      if (!state.sessionState?.tenantId) return;
      await middleware.onSocketUnSubscribeToOrganizationId(state.sessionState?.tenantId);
    };

    subscribe();

    return () => {
      unsubscribe();
    };
  }, [middleware, state.messages, state.sessionState?.tenantId, updateState]);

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
