import './styles.css';

import {DesktopChat} from '@nodeblocks/frontend-chat-block';

import {routes} from '../../routes';
import {Message, Topic} from '../../types/common';
import {AsideBar} from '../../ui-kit/AsideBar';
import {messageFormatter, topicFormatter} from '../../utils/chatFormatter';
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
  loggedInUserName: string;
  onCommentInputChange: (value: string) => void;
  commentInputError: string;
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
  loggedInUserName,
  onCommentInputChange,
  commentInputError,
}: MessagesPageProps) => {
  const handleSendMessage = async (message: string) => {
    await onSendMessage(message);
  };

  const formattedMessages = messageFormatter(messages, loggedInUserName, selectedTopic);
  const formattedTopics = topicFormatter(topics, messages, selectedTopic);

  return (
    <div className="chat-block-container">
      <AsideBar isMenuOpen={isMenuOpen} onMenuOpen={onMenuOpen} currentPath={routes.messages} />
      <DesktopChat
        onInputChange={onCommentInputChange}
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
        messages={formattedMessages}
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
        topics={formattedTopics}
        commentSubmitButton={{
          isDisabled: !!commentInputError,
        }}
        commentInput={{
          errorText: commentInputError,
        }}
      />
    </div>
  );
};
