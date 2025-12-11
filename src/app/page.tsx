import Image from 'next/image';
import { Metadata } from 'next';

import videoCover from '@public/videoCoverMain.png';
import videoCoverMobile from '@public/videoCoverMainMobile.png';
import stars from '@public/BG.png';
import starsMob from '@public/BG-MOB.png';

import Header from '@/shared/components/header/header';
import Footer from '@/shared/components/footer/footer';

import WelcomeBlock from './_components/welcomeBlock/welcomeBlock';
import GoodwinBlock from './_components/goodwinBlock/goodwinBlock';
import OurTalesBlock from './_components/ourTalesBlock/ourTalesBlock';
import DescriptionBlock from './_components/descriptionBlock/descriptionBlock';
import ParamsBlock from './_components/paramsBlock/paramsBlock';
import FooterBlock from './_components/footerBlock/footerBlock';

import styles from './page.module.scss';

export const metadata: Metadata = {
  title: 'Гудвин | Главная',
  openGraph: {
    title: 'Гудвин — уникальные сказки, созданные нейросетью',
    description:
      'Создавайте, читайте и слушайте необыкновенные истории для детей. Выбирайте героев и сюжеты, погружайтесь в волшебный мир вместе со своим ребёнком',
    url: 'https://goodwin-tales.com',
    images: [
      {
        url: 'https://goodwin-tales.com/heroOpenGraph.png',
        width: 1200,
        height: 630,
      },
    ],
  },
};

export default function Home() {
  return (
    <>
      <div className={`${styles.wrapper} ${styles.background}`}>
        <video className={styles.video__kids} muted loop autoPlay playsInline>
          <source src="./mainHeroVideo.webm" type="video/webm" />
          <source src="./mainHeroVideo.ogv" type="video/ogg" />
          <source src="./mainHeroVideo.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <Image
          src={videoCover}
          alt="cover blur"
          className={styles.video__cover}
          priority
        />
        <Image
          src={videoCoverMobile}
          alt="cover blur"
          className={styles.video__cover__mobile}
          priority
        />
        <video
          className={styles.video__kids__mobile}
          muted
          loop
          autoPlay
          playsInline
        >
          <source src="./mainHeroVideoMobile.webm" type="video/webm" />
          <source src="./mainHeroVideoMobile.ogv" type="video/ogg" />
          <source src="./mainHeroVideoMobile.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <Image
          className={`${styles.bg__stars_desk} ${styles.bg__stars}`}
          src={stars}
          alt=""
        />
        <Image
          className={`${styles.bg__stars_mob} ${styles.bg__stars}`}
          src={starsMob}
          alt=""
        />
        <Header />
        <main>
          <WelcomeBlock />
          <GoodwinBlock />
          <OurTalesBlock />
          <DescriptionBlock />
          <ParamsBlock />
          <FooterBlock />
        </main>
      </div>
      <Footer />
    </>
  );
}
