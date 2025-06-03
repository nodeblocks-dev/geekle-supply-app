import {NoIconUrl} from '../constants';
import {routes} from '../routes';
import {Message, Topic} from '../types/common';
import {CustomOrganization} from '../types/organization';
import {getAvatarColor} from './common';

export const messageFormatter = (messages: Message[], loggedInUserName: string, selectedTopic?: Topic) => {
  return messages?.map(message => ({
    ...message,
    avatarColor: getAvatarColor(message?.topicId),
    avatarUrl: message?.organizationId
      ? (selectedTopic?.owners?.[0] as CustomOrganization)?.iconImageUri || NoIconUrl
      : undefined,
    isOwnMessage: !!message?.organizationId,
    title: message?.organizationId ? loggedInUserName : selectedTopic?.name?.split('/')?.[0],
  }));
};

export const topicFormatter = (topics: Topic[], messages: Message[], selectedTopic?: Topic) => {
  return topics?.map(topic => {
    let content =
      selectedTopic?.id === topic.id ? messages?.slice(-1)?.[0]?.content || '-' : topic?.lastMessage?.content || '-';
    if (content?.length > 150) {
      content = content?.slice(0, 150) + '...';
    }
    return {
      id: topic.id || '',
      title: topic?.name || '-',
      avatar: {
        avatarColor: getAvatarColor(topic?.id || ''),
        avatarSize: 'medium' as const,
      },
      href: routes.topicMessages(topic.id),
      dateTime: new Date(
        topic?.lastMessage?.createdAt || topic?.createdAt || new Date()?.toISOString(),
      ).toLocaleString(),
      content: content,
      unreadCount: selectedTopic?.id === topic.id ? 0 : topic?.unreadCount || 0,
    };
  });
};
