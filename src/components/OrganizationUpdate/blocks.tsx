import {InputDate, InputText, Select} from '@basaldev/blocks-frontend-framework';
import React, {useEffect} from 'react';

import {industriesOptions, industryCategoryOptions} from '../../constants';
import {keys} from '.';

export type OrganizationUpdateBlocksProps = {
  formErrors: Partial<Record<keys, string>>;
  formData: Partial<Record<keys, string>>;
  onChange: (name: keys) => (value: unknown) => void;
};

export const OrganizationUpdateBlocks = ({formErrors, formData, onChange}: OrganizationUpdateBlocksProps) => {
  useEffect(() => {
    console.log('full remount');
  }, []);

  return (
    <React.Fragment>
      <InputText
        key="description"
        name="description"
        label="会社概要"
        placeholder="テックコマース株式会社は、2005年に設立されたITサービス企業です。本社は東京にあり、従業員数は約300人。Eコマース業界において、革新的なデジタルソリューションを提供しています。経営理念は、技術を通じて顧客のビジネス成長を支援すること。"
        isRequired
        inputType="multiline"
        errorText={formErrors.description}
        value={formData.description}
        onChange={onChange('description')}
      />
      <InputText
        key="organization_summary"
        name="organization_summary"
        label="事業内容"
        placeholder="例 : 当社は、Eコマースプラットフォームの開発と運営を主軸に事業を展開しています。オンラインショッピングのユーザー体験を向上させるためのデザインと技術に注力。また、AIを活用した顧客分析やマーケティングツールも提供し、企業の売上増加と顧客満足度向上を実現しています。"
        isRequired
        inputType="multiline"
        errorText={formErrors.organization_summary}
        value={formData.organization_summary}
        onChange={onChange('organization_summary')}
      />
      <InputDate
        key="establishment_date"
        name="establishment_date"
        label="設立"
        placeholder="設立年月日を選択"
        datePicker="infer"
        isRequired
        errorText={formErrors.establishment_date}
        value={formData.establishment_date}
        onChange={onChange('establishment_date')}
      />
      <Select
        key="industry_category"
        name="industry_category"
        label="業種カテゴリ"
        placeholder="業種カテゴリを選択"
        selectOptionValues={industryCategoryOptions}
        isRequired
        errorText={formErrors.industry_category}
        value={formData.industry_category}
        onChange={onChange('industry_category')}
      />
      <Select
        key="industry"
        name="industry"
        label="業種"
        placeholder="業種を選択"
        selectOptionValues={industriesOptions}
        isRequired
        errorText={formErrors.industry}
        value={formData.industry}
        onChange={onChange('industry')}
      />
    </React.Fragment>
  );
};
