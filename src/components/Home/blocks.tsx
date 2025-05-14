import './styles.css';

import {Button} from '@basaldev/blocks-frontend-framework';
import {FAQ as FAQBlock} from '@nodeblocks/frontend-faq-block';
import {Hero as HeroBlock} from '@nodeblocks/frontend-hero-block';
import {HowToUse as HowToUseBlock} from '@nodeblocks/frontend-how-to-use-block';
import * as MeritBlock from '@nodeblocks/frontend-merits-block';

import heroImage from '../../assets/hero_image.png';
import MeritFirst from '../../assets/merit_first.svg';
import MeritSecond from '../../assets/merit_second.svg';
import MeritThird from '../../assets/merit_third.svg';
import {routes} from '../../routes';

export type MeritsProps = {
  onRedirect: () => void;
};

export const Merits = ({onRedirect}: MeritsProps) => {
  return (
    <MeritBlock.Root>
      <MeritBlock.Header>
        <MeritBlock.Subtitle className="sub-title">ABOUT</MeritBlock.Subtitle>
        <MeritBlock.Title>サービス概要</MeritBlock.Title>
      </MeritBlock.Header>
      <MeritBlock.Content>
        <MeritBlock.Item gapSize="M">
          <MeritBlock.Image imageUrl={MeritFirst} />
          <MeritBlock.Text size="2XL" type="heading">
            シンプルな<span className="blue-text">月額課金</span>システム
          </MeritBlock.Text>
          <MeritBlock.Text className="sub-text">
            Geekleの料金体系はシンプルかつ明瞭です。求人広告の掲載数にかかわらず、月額固定料金でご利用いただけます。
          </MeritBlock.Text>
        </MeritBlock.Item>
        <MeritBlock.Item>
          <MeritBlock.Image imageUrl={MeritSecond} />
          <MeritBlock.Text size="2XL" type="heading">
            <span className="blue-text">プロジェクト単位</span>で募集可能
          </MeritBlock.Text>
          <MeritBlock.Text className="sub-text">
            Geekleでは、プロジェクト単位での募集が可能です。短期プロジェクトから長期プロジェクトまで、様々な期間と要件に応じた専門スタッフを効率的に見つけることができます。
          </MeritBlock.Text>
        </MeritBlock.Item>
        <MeritBlock.Item>
          <MeritBlock.Image imageUrl={MeritThird} />
          <MeritBlock.Text size="2XL" type="heading">
            仕事内容を<span className="blue-text">チャット</span>で確認
          </MeritBlock.Text>
          <MeritBlock.Text className="sub-text">
            Geekleでは、チャット機能を通じて仕事内容の詳細をリアルタイムで確認できます。応募者と直接コミュニケーションを取りながら、疑問点を即座に解消することが可能です。
          </MeritBlock.Text>
        </MeritBlock.Item>
      </MeritBlock.Content>
      <MeritBlock.ActionBar>
        <div onClick={onRedirect}>
          <MeritBlock.Button className="merit-button">無料で利用申し込み</MeritBlock.Button>
        </div>
      </MeritBlock.ActionBar>
    </MeritBlock.Root>
  );
};

export type HeroProps = {
  onRedirect: () => void;
};

export const Hero = ({onRedirect}: HeroProps) => {
  return (
    <HeroBlock
      byline=""
      buttonText="無料で利用申し込み"
      secondaryText={
        <div>
          <h3 className="blue-text hero-description">
            Geekle<p> なら、</p>
          </h3>
          <h3>優秀な人材がすぐ見つかる</h3>
        </div>
      }
      onClickButton={onRedirect}
      imageUrl={heroImage}
      className={'hero-block'}
    >
      {blocks => {
        return {
          blocks: {
            ...blocks,
          },
        };
      }}
    </HeroBlock>
  );
};

export const HowToUse = () => {
  return (
    <HowToUseBlock
      subtitle="ご利用の流れ"
      title="STEPS"
      className="how-to-use"
      linkHref={routes.signUp}
      linkText="無料で利用申し込み"
      list={[
        {
          title: '利用申し込み',
          description:
            '「無料で利用申し込み」ボタンからお申し込みください。申し込み後、審査を行い、完了次第アカウント作成のためのメールをお送りします。',
          icon: 'edit',
        },
        {
          title: 'アカウント作成',
          description: 'ステップに従ってアカウントの作成を行なってください。',
          icon: 'account_box',
        },
        {
          title: '求人を登録',
          description: 'アカウント作成完了後、管理画面から求人の登録が可能になります。',
          icon: 'add_to_queue',
        },
      ]}
    >
      {defaultBlocks => {
        return {
          blocks: {
            ...defaultBlocks,
          },
          settings: {
            showArrows: true,
          },
        };
      }}
    </HowToUseBlock>
  );
};

export const FAQ = () => {
  return (
    <div className="faq-container">
      <FAQBlock
        subtitle="よくあるご質問"
        title="FAQ"
        questionsAndAnswers={[
          {
            question: 'どのようなプロジェクトが掲載されていますか？',
            answer: '1,000社を超える企業が、大手SI企業から中小企業に至るまで、プロジェクト案件情報を提供しています。',
          },
          {
            question: '登録できる求人数に制限はありますか？',
            answer: '登録できる求人数に制限はありません。',
          },
          {
            question: '気になる応募者がいた場合どのようにコミュニケーションを取れば良いですか？',
            answer: '気になる応募者とは、チャット機能を使って自由にコミュニケーションを取ることができます。',
          },
        ]}
      />
      <div className="faq-button-container">
        <Button className="faq-button" textEmphasis fill="fill">
          無料で利用申し込み
        </Button>
      </div>
    </div>
  );
};
