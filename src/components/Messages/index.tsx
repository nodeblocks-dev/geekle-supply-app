import './styles.css';

import {DesktopChat} from '@nodeblocks/frontend-chat-block';

import {NoIconUrl} from '../../constants';
import {routes} from '../../routes';
import {Message, Topic} from '../../types/common';
import {AsideBar} from '../../ui-kit/AsideBar';
import {getAvatarColor} from '../../utils/common';

export type MessagesPageProps = {
  messages: Message[];
  topics: Topic[];
  isMenuOpen: boolean;
  onMenuOpen: (isMenuOpen: boolean) => void;
  onSendMessage: (message: string) => Promise<void>;
  selectedTopic?: Topic;
  onRedirect: (url: string) => void;
  onLoadMoreMessages: () => Promise<void>;
  onLoadMoreTopics: () => Promise<void>;
  isLoading: {
    topics: boolean;
    messages: boolean;
  };
};

export const MessagesPage = ({
  messages,
  topics,
  isMenuOpen,
  onMenuOpen,
  onSendMessage,
  selectedTopic,
  onRedirect,
  onLoadMoreMessages,
  onLoadMoreTopics,
  isLoading,
}: MessagesPageProps) => {
  const handleSendMessage = async (message: string) => {
    await onSendMessage(message);
  };

  return (
    <div className="chat-block-container">
      <AsideBar isMenuOpen={isMenuOpen} onMenuOpen={onMenuOpen} />
      <DesktopChat
        chatView={{
          heading: {
            avatar: {
              avatarColor: getAvatarColor(selectedTopic?.id || ''),
              avatarSize: 'medium',
            },
            buttonHref: selectedTopic?.customFields?.order_id
              ? `${routes.applicationById(selectedTopic?.customFields?.order_id)}`
              : '',
          },
          isLoading: isLoading.messages,
          onScrollTop: onLoadMoreMessages,
        }}
        onMessage={handleSendMessage}
        messages={messages?.map(message => ({
          ...message,
          avatarColor: getAvatarColor(message?.topicId),
          avatarUrl: message?.organizationId ? NoIconUrl : undefined,
          isOwnMessage: !!message?.organizationId,
        }))}
        labels={{
          chatViewHeadingButtonText: '応募詳細',
          chatViewHeadingText: selectedTopic?.name || '-',
          noTopicsEmptyStateText: 'メッセージがありません',
          pageTitleText: 'メッセージ',
          selectTopicText: '読むアイテムを選択してください',
        }}
        selectedTopicId={selectedTopic?.id}
        onNavigate={onRedirect}
        placeholders={{
          commentInput: 'メッセージを入力',
        }}
        topicsList={{
          isLoading: isLoading.topics,
          onScrollBottom: onLoadMoreTopics,
        }}
        topics={topics?.map(topic => ({
          id: topic.id || '',
          title: topic?.name || '-',
          avatar: {
            avatarColor: getAvatarColor(topic?.id || ''),
            avatarSize: 'medium',
          },
          href: routes.topicMessages(topic.id),
          dateTime: new Date(topic?.lastMessage?.createdAt || topic?.createdAt || '').toLocaleString() || '-',
          content: selectedTopic?.id === topic.id ? messages?.[0]?.content : topic?.lastMessage?.content,
          unreadCount: selectedTopic?.id === topic.id ? 0 : topic?.unreadCount || 0,
        }))}
      />
    </div>
  );
};
