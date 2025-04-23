import NoIcon from '../assets/no_icon.png';
import NoImage from '../assets/no_image.png';

export const MAX_IMAGE_SIZE_BASE64 = 70;
export const MIN_IMAGE_WIDTH = 80;

export const NoImageUrl = NoImage;
export const NoIconUrl = NoIcon;

export const links = {
  PRIVACY_POLICY: 'https://example.com/privacy-policy/',
  USER_AGREEMENT: 'https://example.com/user-agreement/',
};

export const errorMessages = {
  COMMON_ERROR: 'エラーが発生しました',
  ERROR_CREATING_INVITATION: 'メールアドレスはすでに存在します',
  PASSWORD_NOT_MATCH: 'パスワードが一致しません',
  ALL_FIELDS_REQUIRED: 'すべての欄にご記入ください',
  ERROR_ACCEPTING_INVITATION: 'アカウント作成に失敗しました',
  INVITATION_NOT_FOUND: '招待が見つかりません',
  FAILED_LOGIN: 'ログイン情報が正しくありません',
  ERROR_PASSWORD_CHANGE: 'パスワードの変更に失敗しました',
  ERROR_PHONE_CHANGE: '電話番号の変更に失敗しました',
  ERROR_EMAIL_CHANGE: 'メールアドレスの変更に失敗しました',
  ERROR_NAME_CHANGE: 'プロフィール名の変更に失敗しました',
  ALREADY_EXISTS: `メールアドレスはすでに存在します。`,
  ON_TOPIC_CREATION_ERROR: 'メッセージを送信できませんでした',
  ORDER_REJECT_ERROR: '不採用にできませんでした',
  ORDER_ACCEPT_ERROR: '採用にできませんでした',
  ORDER_PROCESS_ERROR: '検討中にできませんでした',
  ORDER_UNPROCESS_ERROR: '未対応にできませんでした',
  FILE_SIZE_TOO_LARGE: 'ファイルサイズが大きすぎます',
  FILE_WIDTH_HEIGHT_TOO_SMALL: `画像サイズが小さすぎます\n（横幅${MIN_IMAGE_WIDTH}px以上が必要です）`,
  PASSWORD_NOT_VALID: '数字とアルファベットを1文字以上含めてください',
};

export const successMessages = {
  ACCOUNT_CREATED: 'アカウント作成が完了しました',
  INVITATION_SENT: '招待メールの送信が完了しました',
  REJECT_APPLICATION: (organizationName: string) => `${organizationName}を却下しました`,
  APPROVE_APPLICATION: (organizationName: string) => `${organizationName}を承認しました`,
  USER_UNLOCKED: (name: string) => `${name}の利用を再開しました。`,
  USER_LOCKED: (name: string) => `${name}の利用を停止しました。`,
  NAME_CHANGED: 'プロフィール名の変更が完了しました。',
  EMAIL_CHANGED: '変更後のメールアドレスに確認メールを送信しました。',
  PHONE_CHANGED: '電話番号の変更が完了しました。',
  PASSWORD_CHANGED: 'パスワードの変更が完了しました。',
  PASSWORD_RESET_REQUESTED: '再設定用のURLを記載したメールを送信しました',
  VERIFY_EMAIL_SUCCESS: 'メールアドレスの変更が完了しました。',
  PRODUCT_CREATED: '求人の保存が完了しました。',
  PRODUCT_UPDATED: '変更内容を保存しました。',
  IMAGE_UPLOADED: '画像の追加が完了しました。',
  IMAGE_DELETED: '画像の削除が完了しました。',
  PRODUCT_ARCHIVED: '求人をアーカイブしました。',
  PRODUCT_UNARCHIVED: '求人を復元しました。',
  PRODUCT_SCHEDULED: '公開期間の設定が完了しました',
  PRODUCT_PRIVATE: '求人を非公開にしました。',
  PRODUCT_PUBLIC: '求人の公開日時の設定が完了しました。',
  ORDER_PROCESSING: (name: string) => `${name}を検討中にしました。`,
  ORDER_UNPROCESSING: (name: string) => `${name}を未対応にしました。`,
  ORDER_ACCEPTING: (name: string) => `${name}を採用にしました。`,
  ORDER_REJECTING: (name: string) => `${name}を不採用にしました。`,
  PAYMENT_COMPLETE: 'クレジットカードの登録が完了しました。',
  ORGANIZATION_UPDATED: '会社情報を保存しました。',
};

export const customMessages = {
  NO_PRODUCTS: '求人はまだ登録されていません',
  NO_ORDERS: '応募はまだありません',
};

export const pageSize = {
  ordersList: 20,
  organizationApplicationList: 20,
  organizationList: 20,
  productFilteredList: 20,
  topicMessagesList: 20,
  topicsList: 20,
  invitations: 20,
  productsList: 20,
  usersList: 20,
  organizationProducts: 20,
  categories: 100,
};

export const capitalRangeOptions = [
  {
    label: '100万円未満',
    value: 'lt1000000',
  },
  {
    label: '100万円以上300万円未満',
    value: '1000000-3000000',
  },
  {
    label: '300万円以上500万円未満',
    value: '3000000-5000000',
  },
  {
    label: '500万円以上1000万円未満',
    value: '5000000-10000000',
  },
  {
    label: '1000万円以上',
    value: 'gt10000000',
  },
];

export const companySizeOptions = [
  {
    label: '10人未満',
    value: '10人未満',
  },
  {
    label: '10人 - 99人',
    value: '10人 - 99人',
  },
  {
    label: '100人 - 999人',
    value: '100人 - 999人',
  },
  {
    label: '1000人以上',
    value: '1000人以上',
  },
];

export const compensationTypeValues = [
  {label: '時給', value: 'hour'},
  {label: '日給', value: 'day'},
  {label: '月給', value: 'month'},
];

export const compensationAmountValues = {
  day: [
    {label: '日 10000円未満', value: 'lt10000'},
    {label: '日 10000~20000円', value: '10000-20000'},
    {label: '日 20000~30000円', value: '20000-30000'},
    {label: '日 30000~40000円', value: '30000-40000'},
    {label: '日 40000~50000円', value: '40000-50000'},
    {label: '日 50000円以上', value: 'gt50000'},
  ],
  month: [
    {label: '月 20万円未満', value: 'lt200000'},
    {label: '月 20~40万円', value: '200000-400000'},
    {label: '月 40~60万円', value: '400000-600000'},
    {label: '月 60~80万円', value: '600000-800000'},
    {label: '月 80~100万円', value: '800000-1000000'},
    {label: '月 100万円以上', value: 'gt1000000'},
  ],
  hour: [
    {label: '時 2000円未満', value: 'lt2000'},
    {label: '時 2000~3000円', value: '2000-3000'},
    {label: '時 3000~4000円', value: '3000-4000'},
    {label: '時 4000~5000円', value: '4000-5000'},
    {label: '時 5000~6000円', value: '5000-6000'},
    {label: '時 6000円以上', value: 'gt6000'},
  ],
};

export const prefecturesOptions = [
  {label: '北海道', value: '北海道'}, // Hokkaido
  {label: '青森県', value: '青森県'}, // Aomori
  {label: '岩手県', value: '岩手県'}, // Iwate
  {label: '宮城県', value: '宮城県'}, // Miyagi
  {label: '秋田県', value: '秋田県'}, // Akita
  {label: '山形県', value: '山形県'}, // Yamagata
  {label: '福島県', value: '福島県'}, // Fukushima
  {label: '茨城県', value: '茨城県'}, // Ibaraki
  {label: '栃木県', value: '栃木県'}, // Tochigi
  {label: '群馬県', value: '群馬県'}, // Gunma
  {label: '埼玉県', value: '埼玉県'}, // Saitama
  {label: '千葉県', value: '千葉県'}, // Chiba
  {label: '東京都', value: '東京都'}, // Tokyo
  {label: '神奈川県', value: '神奈川県'}, // Kanagawa
  {label: '新潟県', value: '新潟県'}, // Niigata
  {label: '富山県', value: '富山県'}, // Toyama
  {label: '石川県', value: '石川県'}, // Ishikawa
  {label: '福井県', value: '福井県'}, // Fukui
  {label: '山梨県', value: '山梨県'}, // Yamanashi
  {label: '長野県', value: '長野県'}, // Nagano
  {label: '岐阜県', value: '岐阜県'}, // Gifu
  {label: '静岡県', value: '静岡県'}, // Shizuoka
  {label: '愛知県', value: '愛知県'}, // Aichi
  {label: '三重県', value: '三重県'}, // Mie
  {label: '滋賀県', value: '滋賀県'}, // Shiga
  {label: '京都府', value: '京都府'}, // Kyoto
  {label: '大阪府', value: '大阪府'}, // Osaka
  {label: '兵庫県', value: '兵庫県'}, // Hyogo
  {label: '奈良県', value: '奈良県'}, // Nara
  {label: '和歌山県', value: '和歌山県'}, // Wakayama
  {label: '鳥取県', value: '鳥取県'}, // Tottori
  {label: '島根県', value: '島根県'}, // Shimane
  {label: '岡山県', value: '岡山県'}, // Okayama
  {label: '広島県', value: '広島県'}, // Hiroshima
  {label: '山口県', value: '山口県'}, // Yamaguchi
  {label: '徳島県', value: '徳島県'}, // Tokushima
  {label: '香川県', value: '香川県'}, // Kagawa
  {label: '愛媛県', value: '愛媛県'}, // Ehime
  {label: '高知県', value: '高知県'}, // Kochi
  {label: '福岡県', value: '福岡県'}, // Fukuoka
  {label: '佐賀県', value: '佐賀県'}, // Saga
  {label: '長崎県', value: '長崎県'}, // Nagasaki
  {label: '熊本県', value: '熊本県'}, // Kumamoto
  {label: '大分県', value: '大分県'}, // Oita
  {label: '宮崎県', value: '宮崎県'}, // Miyazaki
  {label: '鹿児島県', value: '鹿児島県'}, // Kagoshima
  {label: '沖縄県', value: '沖縄県'}, // Okinawa
];

export const industryCategoryOptions = [
  {label: '農業と林業', value: '農業と林業'},
  {label: '水産業', value: '水産業'},
  {label: '石と砂利の採掘と採石', value: '石と砂利の採掘と採石'},
  {label: '建設業', value: '建設業'},
  {label: '製造業', value: '製造業'},
  {label: '電気、ガス、熱供給および水道', value: '電気、ガス、熱供給および水道'},
  {label: '情報通信', value: '情報通信'},
  {label: '運輸および郵便サービス', value: '運輸および郵便サービス'},
  {label: '卸売および小売業', value: '卸売および小売業'},
  {label: '金融および保険業', value: '金融および保険業'},
  {label: '不動産および物品の賃貸借およびリース', value: '不動産および物品の賃貸借およびリース'},
  {label: '科学研究、専門的および技術的サービス', value: '科学研究、専門的および技術的サービス'},
  {label: '宿泊施設、飲食サービス', value: '宿泊施設、飲食サービス'},
  {
    label: '生活関連サービスおよび個人サービス、娯楽サービス',
    value: '生活関連サービスおよび個人サービス、娯楽サービス',
  },
  {label: '教育、学習支援', value: '教育、学習支援'},
  {label: '医療、保健ケアおよび福祉', value: '医療、保健ケアおよび福祉'},
  {label: '複合サービス', value: '複合サービス'},
];

export const industriesOptions = [
  {label: 'ガラス・セラミック・コンクリート', value: 'ガラス・セラミック・コンクリート'},
  {label: '政府行政', value: '政府行政'},
  {label: '人材リソース', value: '人材リソース'},
  {label: '宗教機関', value: '宗教機関'},
  {label: '食品・飲料', value: '食品・飲料'},
  {label: '消費者サービス', value: '消費者サービス'},
  {label: '専門職研修', value: '専門職研修'},
  {label: '紙・森林製品', value: '紙・森林製品'},
  {label: '環境サービス', value: '環境サービス'},
  {label: 'プラスチック', value: 'プラスチック'},
  {label: '自動車', value: '自動車'},
  {label: '鉱業・金属', value: '鉱業・金属'},
  {label: '図書館', value: '図書館'},
  {label: 'バイオテクノロジー', value: 'バイオテクノロジー'},
  {label: '医療実践', value: '医療実践'},
  {label: 'アート・クラフト', value: 'アート・クラフト'},
  {label: '放送メディア', value: '放送メディア'},
  {label: 'レクリエーション', value: 'レクリエーション'},
  {label: '海事', value: '海事'},
  {label: '市民・社会組織', value: '市民・社会組織'},
  {label: '法執行', value: '法執行'},
  {label: '投資銀行/ベンチャー', value: '投資銀行/ベンチャー'},
  {label: '商業不動産', value: '商業不動産'},
  {label: '舞台芸術', value: '舞台芸術'},
  {label: '代替医療', value: '代替医療'},
  {label: '代替紛争解決', value: '代替紛争解決'},
  {label: 'マーケティング・広告', value: 'マーケティング・広告'},
  {label: '会計', value: '会計'},
  {label: 'スポーツ用品', value: 'スポーツ用品'},
  {label: 'セキュリティ・調査', value: 'セキュリティ・調査'},
  {label: '電気・電子製造', value: '電気・電子製造'},
  {label: 'アパレル・ファッション', value: 'アパレル・ファッション'},
  {label: '造船', value: '造船'},
  {label: '電気通信', value: '電気通信'},
  {label: 'プログラム開発', value: 'プログラム開発'},
  {label: '国際貿易・開発', value: '国際貿易・開発'},
  {label: '高級品・宝飾', value: '高級品・宝飾'},
  {label: '政府関係', value: '政府関係'},
  {label: '新聞', value: '新聞'},
  {label: '市場調査', value: '市場調査'},
  {label: '健康・ウェルネス・フィットネス', value: '健康・ウェルネス・フィットネス'},
  {label: '家具', value: '家具'},
  {label: '個人・家族サービス', value: '個人・家族サービス'},
  {label: 'メディア制作', value: 'メディア制作'},
  {label: 'オンライン出版', value: 'オンライン出版'},
  {label: 'コンピュータネットワーキング', value: 'コンピュータネットワーキング'},
  {label: '産業オートメーション', value: '産業オートメーション'},
  {label: '高等教育', value: '高等教育'},
  {label: '製薬', value: '製薬'},
  {label: 'イベントサービス', value: 'イベントサービス'},
  {label: '鉄道製造', value: '鉄道製造'},
  {label: '出版', value: '出版'},
  {label: 'メンタルヘルスケア', value: 'メンタルヘルスケア'},
  {label: 'たばこ', value: 'たばこ'},
  {label: 'ワイヤレス', value: 'ワイヤレス'},
  {label: '半導体', value: '半導体'},
  {label: '消費者エレクトロニクス', value: '消費者エレクトロニクス'},
  {label: '映画・映像', value: '映画・映像'},
  {label: 'シンクタンク', value: 'シンクタンク'},
  {label: '施設サービス', value: '施設サービス'},
  {label: '乳製品', value: '乳製品'},
  {label: '軍事', value: '軍事'},
  {label: '公共の安全', value: '公共の安全'},
  {label: '博物館・機関', value: '博物館・機関'},
  {label: '司法', value: '司法'},
  {label: '金融サービス', value: '金融サービス'},
  {label: 'コンピュータハードウェア', value: 'コンピュータハードウェア'},
  {label: '防衛・宇宙', value: '防衛・宇宙'},
  {label: '倉庫保管', value: '倉庫保管'},
  {label: 'ホスピタリティ', value: 'ホスピタリティ'},
  {label: 'エグゼクティブオフィス', value: 'エグゼクティブオフィス'},
  {label: '音楽', value: '音楽'},
  {label: 'アウトソーシング/オフショアリング', value: 'アウトソーシング/オフショアリング'},
  {label: '建設', value: '建設'},
  {label: '石油・エネルギー', value: '石油・エネルギー'},
  {label: '医療機器', value: '医療機器'},
  {label: '漁業', value: '漁業'},
  {label: '消費財', value: '消費財'},
  {label: '建築材料', value: '建築材料'},
  {label: '航空・航宙', value: '航空・航宙'},
  {label: '病院・ヘルスケア', value: '病院・ヘルスケア'},
  {label: '化粧品', value: '化粧品'},
  {label: '建築・計画', value: '建築・計画'},
  {label: '卸売', value: '卸売'},
  {label: 'インターネット', value: 'インターネット'},
  {label: '美術', value: '美術'},
  {label: '小売', value: '小売'},
  {label: 'ベンチャーキャピタル', value: 'ベンチャーキャピタル'},
  {label: '牧畜', value: '牧畜'},
  {label: '国際関係', value: '国際関係'},
  {label: 'Eラーニング', value: 'Eラーニング'},
  {label: '機械', value: '機械'},
  {label: '印刷', value: '印刷'},
  {label: '再生可能エネルギー・環境', value: '再生可能エネルギー・環境'},
  {label: '物流・サプライチェーン', value: '物流・サプライチェーン'},
  {label: '教育管理', value: '教育管理'},
  {label: '保険', value: '保険'},
  {label: '募金', value: '募金'},
  {label: '法律実務', value: '法律実務'},
  {label: '経営コンサルティング', value: '経営コンサルティング'},
];
