import {ErrorBlock} from '@nodeblocks/frontend-error-block';

export type ErrorPageProps = {
  redirectUrl: string;
  status: 'blocked' | 'unexpected' | 'notFound';
};

const titleMap = {
  blocked: '権限がないため閲覧できません',
  unexpected: '予期しないエラーが発生しました',
  notFound: '404エラー\nお探しのページが見つかりませんでした',
};

const subtitleMap = {
  blocked: '指定されたページは権限がないため\n閲覧することができません。\n管理者に閲覧権限をリクエストしてください。',
  unexpected: '時間を空けてから再度お試しください。',
  notFound: '指定されたページは\n削除されたか、移動された可能性があります。',
};

export function ErrorPage({status, redirectUrl}: ErrorPageProps) {
  return (
    <ErrorBlock
      title={titleMap[status]}
      subtitle={subtitleMap[status]}
      href={redirectUrl}
      buttonText="トップページへ戻る"
    />
  );
}
