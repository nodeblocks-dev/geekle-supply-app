import {ErrorBlock} from '@nodeblocks/frontend-error-block';

export type ErrorPageProps = {
  redirectUrl: string;
  isBlocked?: boolean;
};

export function ErrorPage({isBlocked, redirectUrl}: ErrorPageProps) {
  return (
    <ErrorBlock
      title={isBlocked ? '権限がないため閲覧できません' : '404エラー\nお探しのページが見つかりませんでした'}
      subtitle={
        isBlocked
          ? `指定されたページは権限がないため\n閲覧することができません。\n管理者に閲覧権限をリクエストしてください。`
          : '指定されたページは\n削除されたか、移動された可能性があります。'
      }
      href={redirectUrl}
      buttonText="トップページへ戻る"
    />
  );
}
