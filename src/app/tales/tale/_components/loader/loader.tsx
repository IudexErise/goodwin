'use client';

import React from 'react';
import Image from 'next/image';

import star from '@public/whiteStar.svg';

import styles from './loader.module.scss';

export default function Loader() {
  return (
    <div className={styles.wrapper}>
      <Image src={star} alt="" />
      <Image src={star} alt="" />
      <Image src={star} alt="" />
    </div>
  );
}
