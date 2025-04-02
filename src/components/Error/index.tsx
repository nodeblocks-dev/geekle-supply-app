import {ErrorBlock} from '@nodeblocks/frontend-error-block';

import {routes} from '../../routes';

export function ErrorPage() {
  return (
    <ErrorBlock
      title={'404エラー\nお探しのページが見つかりませんでした'}
      subtitle={'指定されたページは\n削除されたか、移動された可能性があります。'}
      href={routes.login}
      buttonText="トップページへ戻る"
    />
  );
}
