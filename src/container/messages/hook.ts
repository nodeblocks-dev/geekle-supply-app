import {useEffect, useState} from 'react';

import {routes} from '../../routes';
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

  const [isLoading, setIsLoading] = useState({
    topics: false,
    messages: false,
  });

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

  const onLoadMoreMessages = async () => {
    if (!state.pagination?.messages?.nextToken || isLoading.messages || !selectedTopic?.id) return;
    setIsLoading(prev => ({...prev, messages: true}));
    await middleware.onGetMoreMessages(
      selectedTopic?.id,
      [{asc: 'DESC', field: 'createdAt'}],
      state.pagination?.messages?.nextToken,
      state.pageSize?.topicMessagesList,
    );
    setIsLoading(prev => ({...prev, messages: false}));
  };

  const onLoadMoreTopics = async () => {
    if (!state.pagination?.topics?.nextToken || isLoading.topics || !state.sessionState?.tenantId) return;
    setIsLoading(prev => ({...prev, topics: true}));
    await middleware.onGetMoreTopics(
      state.sessionState?.tenantId,
      [{asc: 'DESC', field: 'createdAt'}],
      state.pagination?.topics?.nextToken,
      state.pageSize?.topicsList,
    );
    setIsLoading(prev => ({...prev, topics: false}));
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
        updateState('isLoading', true);
        const res = await middleware.onCreateTopic(
          'geekle',
          state.sessionState?.tenantId,
          userName,
          productName,
          orderId,
        );
        if (res.ok) middleware.redirect(routes.chatByTopicId(res.value.id));
        updateState('isLoading', false);
      }
    };

    checkTopic();
  }, [middleware, state?.topics, state.sessionState?.tenantId, updateState]);

  useEffect(() => {
    const updateMessages = (messages: Message) => {
      middleware.appendMessagesToState(messages);
    };

    const subscribe = async () => {
      if (!state.sessionState?.tenantId) return;
      updateState('isLoading', true);
      await middleware.onSocketSubscribeToOrganizationId(state.sessionState?.tenantId, console.log, updateMessages);
      updateState('isLoading', false);
    };

    const unsubscribe = async () => {
      if (!state.sessionState?.tenantId) return;
      await middleware.onSocketUnSubscribeToOrganizationId(state.sessionState?.tenantId);
    };

    subscribe();

    return () => {
      unsubscribe();
    };
  }, [middleware, state.sessionState?.tenantId, !!updateState]);

  useEffect(() => {
    const readMessages = async () => {
      if (!selectedTopic?.id || !selectedTopic?.lastMessage?.id || !state.sessionState?.tenantId) return;
      await middleware.onUpdateMessageReadStatus({
        messageId: selectedTopic?.lastMessage?.id,
        organizationId: state.sessionState?.tenantId,
      });
    };

    readMessages();
  }, [middleware, selectedTopic, state.sessionState?.tenantId]);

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
      onLoadMoreMessages,
      onLoadMoreTopics,
      isLoading,
    },
  };
};
