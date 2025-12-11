'use client';

import Image from 'next/image';
import Link from 'next/link';

import stars from '@public/BG.png';
import starsMob from '@public/BG-MOB.png';

import { AvatarContextProvider } from '@/contexts/avatar';

import Header from '@/shared/components/header/header';
import Footer from '@/shared/components/footer/footer';
import { AppwriteImage } from '@/shared/components/AppwriteImage/AppwriteImage';

import FreePlanCard from './_components/freePlanCard/freePlanCard';
import PlanCard from './_components/planCard/planCard';

import styles from './page.module.scss';

export default function Subscription() {
  return (
    <>
      <div className={`${styles.wrapper} ${styles.background}`}>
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
        <AvatarContextProvider>
          <Header hideContext={true} />
          <main>
            <div className={`${styles.container} ${styles.content}`}>
              <h2 className={`${styles.title}`}>Аккаунт</h2>
              <div className={styles.sections}>
                <Link href="/account">
                  <h3 className={styles.section__inactive}>Настройки</h3>
                </Link>
                <h3 className={`${styles.section__active} `}>Чары</h3>
              </div>
              <div className={styles.plans}>
                <FreePlanCard />
                <PlanCard
                  planName="Магический сундук"
                  imageName="magicChest"
                  discount={10}
                  currencyAmount="20"
                  details="В течение месяца вы сможете потратить 20 чар на создание и озвучивание сказок"
                  initialPrice={360}
                  finalPrice={324}
                />
                <PlanCard
                  planName="Сила Гудвина"
                  imageName="goodwinPower"
                  discount={15}
                  currencyAmount="Большой запас"
                  details="В течение месяца вы сможете создать и озвучить любое количество сказок"
                  initialPrice={720}
                  finalPrice={612}
                  active={true}
                  endDate="31.12.2024"
                />
              </div>
              <div className={styles.info}>
                <AppwriteImage
                  className={styles.info__currency}
                  name="currency"
                  alt=""
                  width={134}
                  height={165}
                />
                <p className={styles.info__text}>
                  Чары можно тратить на создание и озвучивание сказок.
                  <br />
                  Одна чара – одна созданная или озвученная история.
                </p>
                <p className={styles.info__subtext}>
                  Приобретая подписку, вы соглашаетесь с нашими
                  <br />
                  <Link
                    href="https://docs.google.com/document/d/1w78B7UTONuHOUWVuuJS392xTi_4MWiiR-WRVNC6YIlw"
                    className={styles.info__link}
                    target="_blank"
                  >
                    Условиями пользования
                  </Link>{' '}
                  и{' '}
                  <Link
                    href="https://docs.google.com/document/d/10KO7afWj1iWhcqcvYJhgv0gYo9CqWCkJl9pEG2BfXLM"
                    className={styles.info__link}
                    target="_blank"
                  >
                    Политикой конфиденциальности
                  </Link>
                </p>
              </div>
            </div>
          </main>
        </AvatarContextProvider>
      </div>
      <Footer />
    </>
  );
}
