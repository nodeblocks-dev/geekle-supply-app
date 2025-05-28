import {OrderStatus} from './types/order';

export const translations = {
  categories: {
    backend_engineer: 'バックエンドエンジニア',
    data_scientist: 'データサイエンティスト',
    database_engineer: 'データベースエンジニア',
    devops_engineer: 'DevOpsエンジニア',
    frontend_engineer: 'フロントエンドエンジニア',
    full_stack_engineer: 'フルスタックエンジニア',
    mobile_engineer: 'モバイルエンジニア',
    qa_engineer: 'QAエンジニア',
    security_engineer: 'セキュリティエンジニア',
  },
  skillGroups: {
    backend: 'バックエンド',
    frontend: 'フロントエンド',
    database: 'データベース',
    devops: 'DevOps',
    cloud_platform: 'クラウドプラットフォーム',
    security: 'セキュリティ',
    test_qa: 'テスト・QA',
    mobile_app: 'モバイルアプリ',
    data_science: 'データサイエンス',
  },
};

export const translationsOrderStatus: Record<OrderStatus, string> = {
  [OrderStatus.PENDING]: '未対応',
  [OrderStatus.ACCEPTED]: '選考通過',
  [OrderStatus.CLOSED]: '不採用',
  [OrderStatus.PROCESSING]: '検討中',
  [OrderStatus.CANCELED]: '不採用',
};

export const jobStatus = {
  active: '公開中',
  archived: 'アーカイブ',
  draft: '非公開',
  beforePublish: '公開前',
  afterPublish: '公開終了',
};
