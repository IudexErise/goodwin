import React from 'react';
import Image from 'next/image';

import Footer from '@/shared/components/footer/footer';
import Header from '@/shared/components/header/header';

import star from '@public/orangeStar.svg';
import starsMob from '@public/BG-MOB.png';
import stars from '@public/BG.png';

import styles from './loading.module.scss';

export default function Loading() {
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
        <Header />
        <div className={styles.container}>
          <h1>Загрузка...</h1>
          <div className={styles.loader}>
            <Image src={star} alt="" />
            <Image src={star} alt="" />
            <Image src={star} alt="" />
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
