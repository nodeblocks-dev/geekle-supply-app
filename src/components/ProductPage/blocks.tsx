import {Button, Typography} from '@basaldev/blocks-frontend-framework';
import React, {useEffect, useState} from 'react';

import {CustomProduct, PublicationStatus} from '../../types/product';
import {SelectWithIcons} from '../../ui-kit/SelectWithIcons';
import cx from '../../utils/cx';
import {formatDate} from '../../utils/dateFormatter';
import {getPublicationStatus} from '../../utils/productFormatter';

export type ApplicationPageFooterProps = {
  onProductUnarchive: (id: string) => void;
  onProductPrivate: (id: string) => void;
  onProductPublic: (id: string) => void;
  onProductArchive: (id: string) => void;
  onProductSchedule: (id: string) => void;
  onRedirectToProductUpdatePage: () => void;
  product: CustomProduct;
};

export const ApplicationPageFooter = ({
  onProductUnarchive,
  onProductPrivate,
  onProductPublic,
  onProductArchive,
  onProductSchedule,
  onRedirectToProductUpdatePage,
  product,
}: ApplicationPageFooterProps) => {
  const [status, setStatus] = useState<PublicationStatus>(product.publication.status);

  useEffect(() => {
    setStatus(product.publication.status);
  }, [product.publication.status]);

  const onUnarchive = () => {
    onProductUnarchive(product.id);
  };

  const onSchedule = () => {
    onProductSchedule(product.id);
  };

  const handleChangeStatus = (newStatus: string) => {
    if (newStatus === status) return;
    if (newStatus === 'ACTIVE') {
      onProductPublic(product.id);
    } else if (newStatus === 'DRAFT') {
      onProductPrivate(product.id);
    } else if (newStatus === 'ARCHIVED') {
      onProductArchive(product.id);
    }
  };

  return (
    <form className="product-page-footer">
      {product?.publication?.status !== 'ARCHIVED' ? (
        <React.Fragment>
          <Button width="XL" fill="fill0" icon="calendar_month" onClick={onSchedule}>
            公開期間を編集
          </Button>
          <SelectWithIcons
            name="status"
            style={{width: '296px'}}
            prefixText="ステータス :"
            value={product.publication.status}
            onChange={handleChangeStatus}
            options={[
              {label: '公開', value: 'ACTIVE', icon: 'public'},
              {label: '非公開', value: 'DRAFT', icon: 'public_off'},
              {label: 'アーカイブ', value: 'ARCHIVED', icon: 'archive'},
            ]}
            position="top"
          />
          <Button width="XL" fill="fill" icon="task_alt" onClick={onRedirectToProductUpdatePage}>
            求人内容を編集
          </Button>
        </React.Fragment>
      ) : (
        //todo: add type for this icon
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        //@ts-ignore
        <Button width="XL" fill="fill0" onClick={onUnarchive} icon="unarchive">
          アーカイブから復元
        </Button>
      )}
    </form>
  );
};

export type HeaderBlockProps = {
  name: string;
  status: CustomProduct['publication']['status'];
  since: string;
  until: string;
  createdAt: string;
  updatedAt: string;
  onRedirectToProductPage: () => void;
};

export const HeaderBlock = ({
  name,
  status,
  since,
  until,
  createdAt,
  updatedAt,
  onRedirectToProductPage,
}: HeaderBlockProps) => {
  const {isActive, text} = getPublicationStatus(status, since, until);

  const dates = `${formatDate(since, true)} 〜 ${formatDate(until, true)}`;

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
          <div className={cx('product-status-block', isActive ? 'blue' : 'gray')}>
            <Typography size="S">{text}</Typography>
          </div>
        </div>
      </div>
      <div className="product-header-row">
        <div className="product-header-row-item">
          <Typography size="S" color="low-emphasis">
            <Typography weight="bold">公開期間</Typography> : {!since && !until ? '未設定' : dates}
          </Typography>
          {isActive && (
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
      <img key={imageUrl + new Date().getTime()} src={imageUrl} alt="product" />
    </div>
  );
};
