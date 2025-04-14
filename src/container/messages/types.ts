import {Message, Topic} from '../../types/common';

export type MessagesPageResultData = {
  messages: Message[];
  topics: Topic[];
  isMenuOpen: boolean;
  selectedTopic?: Topic;
  onMenuOpen: (isMenuOpen: boolean) => void;
  onSendMessage: (message: string) => Promise<void>;
  onRedirect: (url: string) => void;
  onLoadMore: () => Promise<void>;
};
