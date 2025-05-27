import './styles.css';

import {Icon} from '@basaldev/blocks-frontend-framework';

export const LoadingIcon = () => {
  // @ts-expect-error todo: fix backend types
  return <Icon icon="progress_activity" className="loading-icon" />;
};
