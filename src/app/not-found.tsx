import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

import mainImg from '@public/404Desktop.png';
import mainImgMobile from '@public/404Mobile.png';
import stars from '@public/BG.png';
import starsMob from '@public/BG-MOB.png';

import Header from '@/shared/components/header/header';
import Footer from '@/shared/components/footer/footer';

import styles from './not-found.module.scss';

// import { AvatarContextProvider } from '@/context/avatar';

export default function Error404() {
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
        <Image src={mainImg} alt="" className={styles.error__img} />
        <Image
          src={mainImgMobile}
          alt=""
          className={styles.error__img__mobile}
        />
        <Header />
        <main className={`${styles.container} ${styles.error__content}`}>
          <h1 className={styles.error__title}>
            Ой, <br /> что-то пошло не так
          </h1>
          <div className={styles.error__details}>
            <p className={styles.error__text}>
              Попробуйте повторить действие позже
            </p>
            <Link href="/" className={styles.error__link}>
              На главную
            </Link>
          </div>
        </main>
      </div>
      <Footer />
    </>
  );
}
