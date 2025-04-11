import './styles.css';

import {ViewOrder} from '@nodeblocks/frontend-view-order-block';
import React, {useMemo} from 'react';

import {compensationAmountValues, compensationTypeValues, NoImageUrl} from '../../constants';
import {ManageOrderModalType} from '../../hooks/order';
import {routes} from '../../routes';
import {translationsOrderStatus} from '../../translations';
import {Attribute, Category} from '../../types/common';
import {CustomOrder, OrderAction} from '../../types/order';
import {ManageOrderModal} from '../../ui-kit/ManageOrderModal';
import {parseOrderStatus} from '../../utils/orderFormatter';
import {ErrorPage} from '../Error';
import {ApplicationPageFooter} from './blocks';
export type OrderPageProps = {
  order: CustomOrder;
  attributes: Attribute[];
  categories: Category[];
  onOrderReject: OrderAction;
  onOrderAccept: OrderAction;
  onOrderProcess: OrderAction;
  onOrderUnprocess: OrderAction;
  onCloseModal: () => void;
  onOrderModalAccept: () => void;
  onOrderModalReject: () => void;
  onChatOpen: () => void;
  modal?: ManageOrderModalType;
};

export const OrderPage = ({
  order,
  attributes,
  categories,
  onOrderReject,
  onOrderAccept,
  onOrderProcess,
  onOrderUnprocess,
  modal,
  onCloseModal,
  onOrderModalAccept,
  onOrderModalReject,
  onChatOpen,
}: OrderPageProps) => {
  // product == job
  const product = order.lineItems[0].product;
  const customFields = order.customFields.demand_user_info;

  const getSkillsByGroup = useMemo(() => {
    if (!customFields?.skills || !attributes.length) return {};

    const skillsAttribute = attributes.find(attr => attr.name === 'skills');
    if (!skillsAttribute) return {};

    const skillsMap: Record<string, string[]> = {};

    // Group skills by their groupName
    customFields?.skills?.forEach(skillKey => {
      const skillItem = skillsAttribute.items?.find(item => item.key === skillKey);
      if (!skillItem?.groupName) return;
      if (skillItem) {
        if (!skillsMap[skillItem?.groupName]) {
          skillsMap[skillItem?.groupName] = [];
        }
        skillsMap[skillItem?.groupName].push(skillItem.value);
      }
    });

    return skillsMap;
  }, [customFields?.skills, attributes]);

  const formatYearsExperience = useMemo(() => {
    if (!customFields?.years_experience) return '-';

    const yearsExp = customFields.years_experience;
    const entries = Object.entries(yearsExp)
      .filter(([, years]) => years !== null)
      .map(([category, years]) => {
        const categoryObj = categories.find(cat => cat.name === category);
        const categoryName = categoryObj ? categoryObj.description : category;

        let yearsText = '';
        switch (years) {
          case 'lt1':
            yearsText = '1年';
            break;
          case '1-3':
            yearsText = '1-3年';
            break;
          case '3-5':
            yearsText = '3-5年';
            break;
          case '5-10':
            yearsText = '5-10年';
            break;
          case 'gt10':
            yearsText = '10年';
            break;
          default:
            yearsText = years;
        }

        return `${categoryName} (${yearsText})`;
      });

    return entries.join('　、');
  }, [customFields?.years_experience, categories]);

  const formatCompensation = useMemo(() => {
    if (!customFields?.compensation_type || !customFields?.compensation_amount) return {amount: '-'};

    const compensationType = compensationTypeValues?.find(type => type.value === customFields.compensation_type)?.label;
    const compensationAmount = compensationAmountValues[
      customFields.compensation_type as keyof typeof compensationAmountValues
    ]?.find(amount => amount.value === customFields.compensation_amount)?.label;

    return {
      amount: compensationAmount,
      type: compensationType,
    };
  }, [customFields?.compensation_type, customFields?.compensation_amount]);

  const orderStatus = translationsOrderStatus[parseOrderStatus(order.status)];

  if (!product || typeof product !== 'object') {
    return <ErrorPage />;
  }

  // customer == engineer
  const customer = order.customer;
  if (!customer) {
    return <ErrorPage />;
  }

  const infoRows = [
    {
      label: '氏名',
      value: (
        <div>
          {customer.name}
          <br />
          {customer.nameKana}
        </div>
      ),
    },
    {label: '住所', value: `${customer.addressLine1}${customer.addressLine2 || ''}${customer.addressLine3 || ''}`},
    {label: '連絡先電話番号', value: customer.phone},
    {label: '職歴', value: formatYearsExperience},
    {
      label: 'フロントエンド技術',
      value: getSkillsByGroup['frontend']?.join(', ') || '-',
    },
    {
      label: 'バックエンド技術',
      value: getSkillsByGroup['backend']?.join(', ') || '-',
    },
    {
      label: 'データベース技術',
      value: getSkillsByGroup['database']?.join(', ') || '-',
    },
    {
      label: 'DevOpsツール',
      value: getSkillsByGroup['devops']?.join(', ') || '-',
    },
    {
      label: 'インフラ',
      value: getSkillsByGroup['cloud_platform']?.join(', ') || '-',
    },
    {
      label: 'セキュリティ',
      value: getSkillsByGroup['security']?.join(', ') || '-',
    },
    {
      label: 'データサイエンス',
      value: getSkillsByGroup['data_science']?.join(', ') || '-',
    },
    {
      label: 'モバイルアプリ',
      value: getSkillsByGroup['mobile_app']?.join(', ') || '-',
    },
    {
      label: 'テスト/QA',
      value: getSkillsByGroup['test_qa']?.join(', ') || '-',
    },
    {
      label: '希望報酬タイプ',
      value: formatCompensation.type,
    },
    {
      label: '希望報酬額',
      value: formatCompensation.amount,
    },
  ].filter(row => row.value !== '-');

  return (
    <React.Fragment>
      <ViewOrder
        headerName={customer.name}
        titleLabel="応募求人"
        titleText={product.name}
        titleLink={routes.productById(product.id)}
        imageSrc={product.images[0]?.url || NoImageUrl}
        statusLabel="ステータス"
        statusText={orderStatus}
        infoRows={infoRows}
      />
      <ApplicationPageFooter
        order={order}
        onOrderModalReject={onOrderModalReject}
        onOrderModalAccept={onOrderModalAccept}
        onOrderProcess={onOrderProcess}
        onOrderUnprocess={onOrderUnprocess}
        onChatOpen={onChatOpen}
      />
      {modal && (
        <ManageOrderModal
          modal={modal}
          onCancel={onCloseModal}
          onSubmit={modal.type === 'accept' ? onOrderAccept : onOrderReject}
        />
      )}
    </React.Fragment>
  );
};
