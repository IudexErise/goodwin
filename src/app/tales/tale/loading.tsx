import React from 'react';
import Image from 'next/image';

import star from '@public/orangeStar.svg';

import styles from './loading.module.scss';

export default function TaleLoading() {
  return (
    <div className={`${styles.wrapper} ${styles.background}`}>
      <div className={styles.container}>
        <h1>Создание новой сказки</h1>
        <div className={styles.text}>Не закрывайте данную страницу</div>
        <div className={styles.loader}>
          <Image src={star} alt="" />
          <Image src={star} alt="" />
          <Image src={star} alt="" />
        </div>
        <div className={styles.text}>Примерное время ожидания:</div>
        <div className={styles.text}>1 минута</div>
      </div>
    </div>
  );
}
