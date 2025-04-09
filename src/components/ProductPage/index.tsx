import './styles.css';

import {Typography} from '@basaldev/blocks-frontend-framework';
import {ViewOrganization} from '@nodeblocks/frontend-view-organization-block';
import React, {useMemo} from 'react';

import {compensationAmountValues, compensationTypeValues, NoImageUrl} from '../../constants';
import {translations} from '../../translations';
import {CustomProduct} from '../../types/product';
import {ApplicationPageFooter, HeaderBlock, ImageBlock} from './blocks';

export type ProductPageProps = {
  product: CustomProduct;
  onRedirectToProductPage: () => void;
  onRedirectToProductUpdatePage: () => void;
  onProductUnarchive: (id: string) => void;
  onProductPrivate: (id: string) => void;
  onProductPublic: (id: string) => void;
  onProductArchive: (id: string) => void;
  onProductSchedule: (id: string) => void;
};

export const ProductPage = ({product, onRedirectToProductPage, ...props}: ProductPageProps) => {
  const formatCompensation = useMemo(() => {
    if (!product?.customFields?.compensation_type || !product?.customFields?.compensation_amount) return {amount: '-'};

    const compensationType = compensationTypeValues?.find(
      type => type.value === product?.customFields?.compensation_type,
    )?.label;
    const compensationAmount = compensationAmountValues[
      product?.customFields?.compensation_type as keyof typeof compensationAmountValues
    ]?.find(amount => amount.value === product?.customFields?.compensation_amount)?.label;

    return {
      amount: compensationAmount ?? '-',
      type: compensationType ?? '-',
    };
  }, [product?.customFields?.compensation_type, product?.customFields?.compensation_amount]);

  const skillRequirements = useMemo(() => {
    const skills = Array.isArray(product?.attributes?.[0]?.value)
      ? product?.attributes?.[0]?.value
      : [product?.attributes?.[0]?.value];

    const skillsByGroup = skills.reduce(
      (acc, skill) => {
        const group = product?.attributes?.[0]?.items?.find(item => item.key === skill);
        if (!group?.groupName) return acc;
        if (!acc[group?.groupName]) {
          acc[group?.groupName] = [];
        }
        acc[group?.groupName].push({
          label: group?.value,
          value: group?.key,
        });
        return acc;
      },
      {} as Record<string, {label: string; value: string}[]>,
    );

    return skillsByGroup;
  }, [product]);

  const mainInfo = [
    {
      key: '募集職種',
      value: translations.categories[product.category?.name as keyof typeof translations.categories],
    },
    {
      key: '報酬タイプ',
      value: formatCompensation.type,
    },
    {
      key: '報酬額',
      value: formatCompensation.amount,
    },
    {
      key: '契約期間',
      value: product.customFields?.contract_months ? `${product.customFields?.contract_months}ヶ月` : '-',
    },
    {
      key: '勤務地',
      value:
        `${product.addressLine1} ${product.addressLine2}` +
        (product.customFields?.supports_remote_work ? ` / フルリモート` : ''),
    },
    {
      key: '業務内容',
      value: product.description,
    },
    {
      key: '募集要項',
      value: product.customFields?.position_requirements,
    },
    {
      key: 'スキル要件',
      value: (
        <React.Fragment>
          {Object.entries(skillRequirements).map(([group, skills]) => (
            <div key={group} className="info-group">
              <div>
                <Typography weight="bold" key={group}>
                  {translations.skillGroups[group as keyof typeof translations.skillGroups]}
                </Typography>
              </div>
              {skills.map((skill, index) => (
                <Typography key={skill.value}>
                  {skill.label}
                  {index !== skills.length - 1 && <Typography> / </Typography>}
                </Typography>
              ))}
            </div>
          ))}
        </React.Fragment>
      ),
    },
  ];

  const conditionalInfo = [
    {
      key: '勤務地',
      value: (
        <React.Fragment>
          <div className="info-group">
            <div>
              <Typography weight="bold">
                ● <Typography weight="regular">勤務地詳細</Typography>
              </Typography>
            </div>
            <Typography>
              {product?.addressLine1} {product?.addressLine2}
            </Typography>
          </div>
          <div className="info-group">
            <div>
              <Typography weight="bold">
                ● <Typography weight="regular">アクセス</Typography>
              </Typography>
            </div>
            <Typography>{product?.additionalInformation}</Typography>
          </div>
        </React.Fragment>
      ),
    },
    {
      key: '勤務時間',
      value: product.customFields?.work_start_time + ' 〜 ' + product.customFields?.work_end_time,
    },
    {
      key: '待遇・福利厚生',
      value: (
        <React.Fragment>
          <div className="info-group">
            <div>
              <Typography weight="bold">
                ● <Typography weight="regular">諸手当</Typography>
              </Typography>
            </div>
            <Typography>{product?.customFields?.work_compensation}</Typography>
          </div>
        </React.Fragment>
      ),
    },
  ];

  return (
    <React.Fragment>
      <div className="product-page-container">
        <HeaderBlock
          name={product.name}
          status={product.publication.status}
          color={product.publication.status === 'ACTIVE' ? 'blue' : 'gray'}
          since={product.publication.since}
          until={product.publication.until}
          createdAt={product.createdAt}
          updatedAt={product.updatedAt}
          onRedirectToProductPage={onRedirectToProductPage}
        />
        <ViewOrganization
          gap="6XS"
          blockOrder={['companyBanner', 'mainInfo', 'conditionalInfo']}
          data={{
            companyLogoUrl: product.images?.[0]?.url || NoImageUrl,
          }}
          defaultTagIcon={'hide_source'}
        >
          {({defaultBlocks, blockOrder}) => {
            //todo: fix type
            // eslint-disable-next-line @typescript-eslint/ban-ts-comment
            //@ts-ignore
            const defaultInfoBlock = defaultBlocks.corporateInformation;
            const mainInfoBlock = defaultInfoBlock
              ? {
                  ...defaultInfoBlock,
                  props: {
                    ...defaultInfoBlock.props,
                    icon: '',
                    data: mainInfo,
                    label: '基本情報',
                  },
                }
              : {};

            const conditionalInfoBlock = defaultInfoBlock
              ? {
                  ...defaultInfoBlock,
                  props: {
                    ...defaultInfoBlock.props,
                    icon: '',
                    data: conditionalInfo,
                    label: '条件',
                  },
                }
              : {};

            return {
              blocks: {
                ...defaultBlocks,
                mainInfo: mainInfoBlock,
                conditionalInfo: conditionalInfoBlock,
                companyBanner: <ImageBlock imageUrl={product.images?.[0]?.url || NoImageUrl} />,
              },
              blockOrder: blockOrder,
            };
          }}
        </ViewOrganization>
      </div>
      <ApplicationPageFooter {...props} product={product} />
    </React.Fragment>
  );
};
