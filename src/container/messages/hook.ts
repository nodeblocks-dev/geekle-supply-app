import {useEffect} from 'react';

import {routes} from '../../routes';
import {AppMiddleware, AppState, Message} from '../../types/common';
import {ResultRender} from '../types';
import {MessagesPageResultData} from './types';

export const useMessagesPage = (state: AppState, middleware: AppMiddleware): ResultRender<MessagesPageResultData> => {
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
    await middleware.onSendMessage(state.sessionState?.userId, selectedTopic?.id, message);
  };

  const onRedirect = (url: string) => {
    middleware.redirect(url);
  };

  const onLoadMore = async () => {
    await middleware.onGetMoreMessages(selectedTopic?.id);
  };

  useEffect(() => {
    const checkTopic = async () => {
      const searchParams = new URLSearchParams(window.location.search);
      const orderId = searchParams.get('orderId');
      const userName = searchParams.get('userName');
      const productName = searchParams.get('productName');

      const topic = state?.topics?.find(topic => topic.customFields?.order_id === orderId);
      if (topic) {
        middleware.redirect(routes.chatByTopicId(topic.id));
      } else {
        if (!state.sessionState?.tenantId || !userName || !productName || !orderId) return;
        const res = await middleware.onCreateTopic(
          'geekle',
          state.sessionState?.tenantId,
          userName,
          productName,
          orderId,
        );
        if (res.ok) {
          middleware.redirect(routes.chatByTopicId(res.value.id));
        }
      }
    };

    checkTopic();
  }, [middleware, state?.topics, state.sessionState?.tenantId]);

  useEffect(() => {
    const updateMessages = (messages: Message) => {
      middleware.appendMessagesToState(messages);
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
  }, [middleware, state.sessionState?.tenantId]);

  return {
    type: 'render',
    data: {
      messages: [...state.messages].sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()),
      topics: state.topics,
      isMenuOpen: state.isMenuOpen,
      onMenuOpen: onActionToggleMenu,
      onSendMessage,
      selectedTopic,
      onRedirect,
      onLoadMore,
    },
  };
};
