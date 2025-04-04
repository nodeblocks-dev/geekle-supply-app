import {Button, Typography} from '@basaldev/blocks-frontend-framework';

import {translationsStatus} from '../../translations';
import {CustomProduct} from '../../types/product';
import cx from '../../utils/cx';
import {formatDate} from '../../utils/dateFormatter';

export type HeaderBlockProps = {
  name: string;
  status: CustomProduct['publication']['status'];
  color: 'blue' | 'gray';
  since: string;
  until: string;
  createdAt: string;
  updatedAt: string;
  onRedirectToProductPage: () => void;
};

export const HeaderBlock = ({
  name,
  status,
  color,
  since,
  until,
  createdAt,
  updatedAt,
  onRedirectToProductPage,
}: HeaderBlockProps) => {
  return (
    <div className={'product-header-container'}>
      <div className="product-header-status-container">
        <Typography weight="bold" size="2XL" type="heading">
          {name}
        </Typography>
        <div>
          <div>
            <Typography weight="bold" size="S">
              ステータス
            </Typography>
          </div>
          <div className={cx('product-status-block', color)}>
            <Typography size="S">{translationsStatus[status]}</Typography>
          </div>
        </div>
      </div>
      <div className="product-header-row">
        <div className="product-header-row-item">
          <Typography size="S" color="low-emphasis">
            <Typography weight="bold">公開期間</Typography> : {formatDate(since, true)} 〜 {formatDate(until, true)}
          </Typography>
          {status === 'ACTIVE' && (
            <Button width="L" icon="link" onClick={onRedirectToProductPage}>
              求人ページを確認
            </Button>
          )}
        </div>
      </div>
      <div className="product-header-row">
        <div className="product-header-row-item">
          <Typography size="S" color="low-emphasis">
            作成 : {formatDate(createdAt, true)}
          </Typography>
          <Typography size="S" color="low-emphasis">
            最終更新 : {formatDate(updatedAt, true)}
          </Typography>
        </div>
      </div>
    </div>
  );
};

export const ImageBlock = ({imageUrl}: {imageUrl: string}) => {
  return (
    <div key={'product-image-block'} className="product-image-block">
      <Typography weight="bold" size="S" color="low-emphasis">
        タイトル画像
      </Typography>
      <img src={imageUrl} alt="product" />
    </div>
  );
};
