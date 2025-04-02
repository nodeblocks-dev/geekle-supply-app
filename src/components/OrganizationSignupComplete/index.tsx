import './styles.css';

import {ErrorBlock as SuccessBlock} from '@nodeblocks/frontend-error-block';

import {routes} from '../../routes';

export const OrganizationSignupCompletePage = () => {
  return (
    <SuccessBlock
      href={routes.home}
      buttonText="トップに戻る"
      subtitle={`Geekleをお申込みいただきありがとうございます。\nお申し込み完了のメールを、ご登録のメールアドレス宛に送信しました。\nアカウント作成に関するご案内は、もう少々お待ちください。`}
      title="お申込みの受付が完了しました"
    />
  );
};
