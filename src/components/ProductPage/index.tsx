import './styles.css';

import {ViewOrganization} from '@nodeblocks/frontend-view-organization-block';
import React from 'react';

import {CustomProduct} from '../../types/product';
import {HeaderBlock} from './blocks';

export type ProductPageProps = {
  product: CustomProduct;
};

export const ProductPage = ({product}: ProductPageProps) => {
  const Info = [
    {
      key: 'イメージ画像',
      value: product.name || '-',
    },
  ];

  return (
    <React.Fragment>
      <div className="organization-page-container">
        <HeaderBlock
          companyName={product?.name || ''}
          companyStatus={product.publication?.status || ''}
          color={product.publication?.status === 'ACTIVE' ? 'blue' : 'gray'}
          applicationDate={product.createdAt || ''}
          approvalDate={''}
        />
        <ViewOrganization gap="6XS" blockOrder={['corporateInformation']} defaultTagIcon={'hide_source'}>
          {({defaultBlocks, blockOrder}) => {
            //todo: fix type
            // eslint-disable-next-line @typescript-eslint/ban-ts-comment
            //@ts-ignore
            const defaultInfoBlock = defaultBlocks.corporateInformation;
            const corporateInformation = defaultInfoBlock
              ? {
                  ...defaultInfoBlock,
                  props: {
                    ...defaultInfoBlock.props,
                    icon: '',
                    data: Info,
                    label: '',
                  },
                }
              : {};

            return {
              blocks: {
                ...defaultBlocks,
                corporateInformation: corporateInformation,
              },
              blockOrder: blockOrder,
            };
          }}
        </ViewOrganization>
      </div>
    </React.Fragment>
  );
};
