import {FAQ, Hero, HowToUse, Merits} from './blocks';

type HomePageProps = {
  onRedirect: () => void;
};

export const HomePage = ({onRedirect}: HomePageProps) => {
  return (
    <>
      <Hero onRedirect={onRedirect} />
      <Merits onRedirect={onRedirect} />
      <HowToUse />
      <FAQ />
    </>
  );
};
