import {useEffect, useState} from 'react';

import {routes} from '../../routes';
import {AppMiddleware, AppState, Message} from '../../types/common';
import {validateMultiLineField} from '../../utils/validation';
import {ResultRender} from '../types';
import {MessagesPageResultData} from './types';

export const useMessagesPage = (state: AppState, middleware: AppMiddleware): ResultRender<MessagesPageResultData> => {
  // const refUpdateState = useRef(updateState);
  const searchParams = new URLSearchParams(window.location.search);
  const topicId = searchParams.get('topicId') || state.topicId || '';
  const selectedTopic = state.topics.find(topic => topic.id === topicId);

  const loggedInUserName = state.loggedInUser?.name || '';

  const [isLoading, setIsLoading] = useState({
    topics: false,
    messages: false,
  });
  const [commentInputError, setCommentInputError] = useState('');

  //to normalize the loading state
  // useEffect(() => {
  //   const initLoading = async () => {
  //     refUpdateState.current('isLoading', true);
  //     await new Promise(resolve => setTimeout(resolve, 1000));
  //     setIsLoading(prev => ({...prev, topics: false, messages: false}));
  //     refUpdateState.current('isLoading', false);
  //   };
  //   initLoading();
  // }, []);

  const onActionToggleMenu = () => {
    middleware.onActionToggleMenu(!state.isMenuOpen);
  };

  const onSendMessage = async (message: string) => {
    if (!state.sessionState?.userId || !state.sessionState?.tenantId || !topicId) {
      return;
    }
    await middleware.onSendMessage(state.sessionState?.userId, topicId, message, state.sessionState?.tenantId);
  };

  const onRedirect = (url: string) => {
    window.location.href = url;
  };

  const onLoadMoreMessages = async () => {
    if (!state.pagination?.messages?.nextToken || isLoading.messages || !topicId) return;
    setIsLoading(prev => ({...prev, messages: true}));
    await middleware.onGetMoreMessages(
      topicId,
      [{asc: 'DESC', field: 'createdAt'}],
      state.pagination?.messages?.nextToken,
      state.pageSize?.topicMessagesList,
    );
    setIsLoading(prev => ({...prev, messages: false}));
  };

  const onLoadMoreTopics = async () => {
    if (!state.pagination?.topics?.nextToken || isLoading.topics) return;
    if (!state.sessionState?.tenantId || !state.topics.length) return;

    setIsLoading(prev => ({...prev, topics: true}));
    await middleware.onGetMoreTopics(
      state.sessionState?.tenantId,
      [
        {field: 'lastMessageAt', asc: 'DESC'},
        {field: 'createdAt', asc: 'DESC'},
      ],
      state.pagination?.topics?.nextToken,
      state.pageSize?.topicsList,
    );
    setIsLoading(prev => ({...prev, topics: false}));
  };

  useEffect(() => {
    const lookForTopic = async () => {
      try {
        if (state.isLoading) return;
        const searchParams = new URLSearchParams(window.location.search);
        const orderId = searchParams.get('orderId');
        const userName = searchParams.get('userName');
        const productName = searchParams.get('productName');

        const topic = state?.topics?.find(topic => topic.customFields?.order_id === orderId);
        if (topic) {
          middleware.redirect(routes.topicMessages(topic.id));
        } else {
          if (!state.sessionState?.tenantId || !userName || !productName || !orderId) return;
          //clean search params
          window.history.replaceState({}, '', window.location.pathname);
          const res = await middleware.onCreateTopic(
            'geekle',
            state.sessionState?.tenantId,
            userName,
            productName,
            orderId,
          );
          if (res.ok) middleware.redirect(routes.topicMessages(res.value.id));
        }
      } catch (error) {
        console.error(error);
      }
    };

    lookForTopic();
  }, [middleware, state?.topics, state.sessionState?.tenantId, state.isLoading]);

  useEffect(() => {
    const updateMessages = (message: Message) => {
      middleware.appendMessagesToState(message, 'prepend');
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

  useEffect(() => {
    const readMessages = async () => {
      if (!selectedTopic?.lastMessage?.id || !state.sessionState?.userId) return;
      await middleware.onUpdateMessageReadStatus({
        messageId: selectedTopic?.lastMessage?.id,
        userId: state.sessionState?.userId,
      });
    };
    readMessages();
  }, [middleware, selectedTopic, state.sessionState?.userId]);

  const onCommentInputChange = (value: string) => {
    const validationResult = validateMultiLineField(value);
    setCommentInputError(validationResult.errorMessage || '');
  };

  return {
    type: 'render',
    data: {
      messages: [...state.messages]?.reverse(),
      topics: state.topics,
      isMenuOpen: state.isMenuOpen,
      onMenuOpen: onActionToggleMenu,
      onSendMessage,
      selectedTopic,
      onRedirect,
      onLoadMoreMessages,
      onLoadMoreTopics,
      isLoading,
      loggedInUserName,
      onCommentInputChange,
      commentInputError,
    },
  };
};
