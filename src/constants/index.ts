import NoIcon from '../assets/no_icon.png';
import NoImage from '../assets/no_image.png';

export const MAX_IMAGE_SIZE_BASE64 = 70;
export const MIN_IMAGE_WIDTH = 80;
export const SUPPORTED_IMAGE_TYPES = ['jpg', 'jpeg', 'png', 'svg'];

export const NoImageUrl = NoImage;
export const NoIconUrl = NoIcon;

export const links = {
  PRIVACY_POLICY: 'https://example.com/privacy-policy/',
  USER_AGREEMENT: 'https://example.com/user-agreement/',
};

export const errorMessages = {
  COMMON_ERROR: 'エラーが発生しました',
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
  NO_SINGLE_EMAIL_ADDRESS: 'メールアドレスが存在しません',
  LOGIN_ERROR: 'ログイン情報が正しくありません',
  PASSWORD_RESET_INVALID: 'パスワードの再設定に失敗しました',
  PASSWORD_REQUIRED: 'パスワードを入力してください',
  LINK_EXPIRED: 'リンクが期限切れです。',
  IMAGE_UPLOAD_ERROR: '画像のアップロードに失敗しました',
  IMAGE_TYPE_NOT_ACCEPTED: '画像の形式が無効です',
  IMAGE_SIZE_TOO_LARGE: '画像のサイズが無効です',
};

export const successMessages = {
  ACCOUNT_CREATED: 'アカウント作成が完了しました',
  INVITATION_SENT: '招待メールの送信が完了しました',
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
  PRODUCT_PUBLIC: '求人を公開しました。',
  ORDER_PROCESSING: (name: string) => `${name}を検討中にしました。`,
  ORDER_UNPROCESSING: (name: string) => `${name}を未対応にしました。`,
  ORDER_ACCEPTING: (name: string) => `${name}を採用にしました。`,
  ORDER_REJECTING: (name: string) => `${name}を不採用にしました。`,
  PAYMENT_COMPLETE: 'クレジットカードの登録が完了しました。',
  ORGANIZATION_UPDATED: '会社情報を保存しました。',
  LOGOUT_SUCCESS: 'ログアウトしました',
};

export const validationErrors = {
  ALL_FIELDS_REQUIRED: 'すべての欄にご記入ください',
  PASSWORD_TOO_SHORT: (limit: number) => `パスワードは${limit}文字以上で入力してください`,
  PASSWORD_TOO_LONG: (limit: number) => `パスワードは${limit}文字以下で入力してください`,
  PASSWORD_INVALID: 'パスワードは小文字、大文字、数字、記特殊文字(!@#$%^&*()_+\\-=)を含めてください',
  PASSWORD_NOT_MATCH: 'パスワードが一致しません',
  STRING_TOO_SHORT: (limit: number) => `文字数は${limit}文字以上で入力してください`,
  STRING_TOO_LONG: (limit: number) => `文字数は${limit}文字以下で入力してください`,
  INVALID_STRING: '文字列を入力してください',
  PASSWORD_REQUIRED: 'パスワードを入力してください',
  NAME_TOO_LONG: (limit: number) => `名前は${limit}文字以内で入力してください`,
  NAME_INVALID: '名前に無効な文字が含まれています',
  NAME_REQUIRED: '名前を入力してください',
  NUMBER_REQUIRED: '数値を入力してください',
  EMAIL_REQUIRED: 'メールアドレスを入力してください',
  EMAIL_INVALID: '有効なメールアドレスを入力してください',
  PHONE_NUMBER_REQUIRED: '電話番号を入力してください',
  PHONE_NUMBER_INVALID: '有効な電話番号を入力してください',
  URL_REQUIRED: 'URLを入力してください',
  URL_INVALID: '有効なURLを入力してください',
  POSTAL_CODE_REQUIRED: '郵便番号を入力してください',
  POSTAL_CODE_INVALID: '有効な郵便番号を入力してください（例：123-4567）',
  ADDRESS_REQUIRED: '住所を入力してください',
  ADDRESS_TOO_LONG: (limit: number) => `住所は${limit}文字以内で入力してください`,
  ADDRESS_INVALID: '住所に無効な文字が含まれています',
  COMPANY_NAME_REQUIRED: '会社名を入力してください',
  COMPANY_NAME_INVALID: '正しい会社名を入力してください',
  SELECTED_OPTION_REQUIRED: 'オプションを選択してください',
  REQUIRED_FIELD: '必須項目です',
  DESCRIPTION_REQUIRED: '説明を入力してください',
  SUMMARY_REQUIRED: '概要を入力してください',
  DATE_REQUIRED: '日付を入力してください',
  TEXT_TOO_LONG: (limit: number) => `文字数は${limit}文字以内で入力してください`,
  CONTRACT_MONTHS_MIN: '契約期間は1ヶ月以上で入力してください',
  CONTRACT_MONTHS_MAX: (limit: number) => `契約期間は${limit}ヶ月以内で入力してください`,
  EMAIL_TOO_LONG: (limit: number) => `文字数は${limit}文字以内で入力してください`,
};

export const pageSize = {
  ordersList: 20,
  organizationApplicationList: 20,
  organizationList: 20,
  productFilteredList: 20,
  topicMessagesList: 20,
  topicsList: 999,
  invitations: 20,
  productsList: 20,
  usersList: 20,
  organizationProducts: 20,
  myPageProductsList: 10,
  homeProductsList: 5,
  categories: 100,
};

export const capitalRangeOptions = [
  {
    label: '100万円未満',
    value: 'lt1000000',
  },
  {
    label: '100万円 - 999万円',
    value: '1000000-9990000',
  },
  {
    label: '1000万円 - 9999万円',
    value: '10000000-99990000',
  },
  {
    label: '1億円以上',
    value: 'gt100000000',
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
  {label: '金融', value: '金融'},
  {label: '不動産・建設', value: '不動産・建設'},
  {label: 'メーカー', value: 'メーカー'},
  {label: '商社・小売', value: '商社・小売'},
  {label: 'サービス', value: 'サービス'},
  {label: '情報通信', value: '情報通信'},
  {label: '物流・運輸・エネルギー', value: '物流・運輸・エネルギー'},
  {label: '医療・福祉', value: '医療・福祉'},
  {label: 'メディア・広告', value: 'メディア・広告'},
  {label: '行政・教育・農水産', value: '行政・教育・農水産'},
];

export const industriesOptions = [
  {label: '銀行・信用金庫', value: '銀行・信用金庫', category: '金融'},
  {label: '証券', value: '証券', category: '金融'},
  {label: '保険', value: '保険', category: '金融'},
  {label: 'ファンド・資産運用', value: 'ファンド・資産運用', category: '金融'},
  {label: 'クレジット・信販', value: 'クレジット・信販', category: '金融'},
  {label: 'その他', value: 'その他', category: '金融'},

  {label: '不動産開発', value: '不動産開発', category: '不動産・建設'},
  {label: '不動産管理・仲介', value: '不動産管理・仲介', category: '不動産・建設'},
  {label: '土木・建築・建設', value: '土木・建築・建設', category: '不動産・建設'},
  {label: '住宅・設備', value: '住宅・設備', category: '不動産・建設'},
  {label: 'プラント', value: 'プラント', category: '不動産・建設'},
  {label: 'その他', value: 'その他', category: '不動産・建設'},

  {label: '電気・電子部品', value: '電気・電子部品', category: 'メーカー'},
  {label: '機械', value: '機械', category: 'メーカー'},
  {label: '自動車・自動車部品', value: '自動車・自動車部品', category: 'メーカー'},
  {label: '石油・科学', value: '石油・科学', category: 'メーカー'},
  {label: '素材', value: '素材', category: 'メーカー'},
  {label: '食品・飲料', value: '食品・飲料', category: 'メーカー'},
  {label: 'その他', value: 'その他', category: 'メーカー'},

  {label: '総合商社', value: '総合商社', category: '商社・小売'},
  {label: '専門商社', value: '専門商社', category: '商社・小売'},
  {label: '小売', value: '小売', category: '商社・小売'},
  {label: '卸・流通', value: '卸・流通', category: '商社・小売'},
  {label: 'その他', value: 'その他', category: '商社・小売'},

  {label: '人材・アウトソーシング', value: '人材・アウトソーシング', category: 'サービス'},
  {label: '旅行・観光', value: '旅行・観光', category: 'サービス'},
  {label: '飲食・ブライダル', value: '飲食・ブライダル', category: 'サービス'},
  {label: 'コンサルティング', value: 'コンサルティング', category: 'サービス'},
  {label: 'リサーチ・シンクタンク', value: 'リサーチ・シンクタンク', category: 'サービス'},
  {label: '監査・税・会計', value: '監査・税・会計', category: 'サービス'},
  {label: '法律', value: '法律', category: 'サービス'},
  {label: 'その他', value: 'その他', category: 'サービス'},

  {label: 'インターネットサービス', value: 'インターネットサービス', category: '情報通信'},
  {label: 'SI・ソフトウェア開発', value: 'SI・ソフトウェア開発', category: '情報通信'},
  {label: '通信', value: '通信', category: '情報通信'},
  {label: 'ゲーム', value: 'ゲーム', category: '情報通信'},
  {label: 'その他', value: 'その他', category: '情報通信'},

  {label: '旅客運送', value: '旅客運送', category: '物流・運輸・エネルギー'},
  {label: '倉庫・物流', value: '倉庫・物流', category: '物流・運輸・エネルギー'},
  {label: '電力・ガス・水道', value: '電力・ガス・水道', category: '物流・運輸・エネルギー'},
  {label: '石油', value: '石油', category: '物流・運輸・エネルギー'},
  {label: 'その他', value: 'その他', category: '物流・運輸・エネルギー'},

  {label: '医薬品・バイオ', value: '医薬品・バイオ', category: '医療・福祉'},
  {label: '医療・検査機器', value: '医療・検査機器', category: '医療・福祉'},
  {label: '病院・クリニック', value: '病院・クリニック', category: '医療・福祉'},
  {label: '大学・研究施設', value: '大学・研究施設', category: '医療・福祉'},
  {label: '福祉', value: '福祉', category: '医療・福祉'},
  {label: 'その他', value: 'その他', category: '医療・福祉'},

  {label: '広告・PR', value: '広告・PR', category: 'メディア・広告'},
  {label: 'テレビ・放送', value: 'テレビ・放送', category: 'メディア・広告'},
  {label: '新聞・出版印刷', value: '新聞・出版印刷', category: 'メディア・広告'},
  {label: '音楽・映画・映像', value: '音楽・映画・映像', category: 'メディア・広告'},
  {label: 'その他', value: 'その他', category: 'メディア・広告'},

  {label: '官公庁・自治体', value: '官公庁・自治体', category: '行政・教育・農水産'},
  {label: '教育', value: '教育', category: '行政・教育・農水産'},
  {label: '農林・水産', value: '農林・水産', category: '行政・教育・農水産'},
  {label: 'その他', value: 'その他', category: '行政・教育・農水産'},
];
