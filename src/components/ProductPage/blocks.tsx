import {Typography} from '@basaldev/blocks-frontend-framework';

import cx from '../../utils/cx';
import {formatDate} from '../../utils/dateFormatter';

export type HeaderBlockProps = {
  companyName: string;
  companyStatus: string;
  color: 'blue' | 'gray';
  since: string;
  until: string;
  createdAt: string;
  updatedAt: string;
};

export const HeaderBlock = ({
  companyName,
  companyStatus,
  color,
  since,
  until,
  createdAt,
  updatedAt,
}: HeaderBlockProps) => {
  return (
    <div className={'product-header-container'}>
      <div className="product-header-status-container">
        <Typography weight="bold" size="2XL" type="heading">
          {companyName}
        </Typography>
        <div>
          <div>
            <Typography weight="bold" size="S">
              ステータス
            </Typography>
          </div>
          <div className={cx('product-status-block', color)}>
            <Typography size="S">{companyStatus}</Typography>
          </div>
        </div>
      </div>
      <div className="product-header-row">
        <div className="product-header-row-item">
          <Typography size="S" color="low-emphasis">
            <Typography weight="bold">公開期間</Typography> : {formatDate(since, true)} 〜 {formatDate(until, true)}
          </Typography>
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
