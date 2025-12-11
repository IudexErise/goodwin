'use client';

import React from 'react';

import Header from '@/shared/components/header/header';
import Footer from '@/shared/components/footer/footer';

import Link from 'next/link';

import styles from './error.module.scss';

export default function TaleError() {
  return (
    <>
      <div className={styles.bg}>
        <div className={`${styles.wrapper}`}>
          <Header />
          <div className={styles.content}>
            <h1>
              Ой, <br /> что-то пошло не так
            </h1>
            <div>
              <p className={styles.errorText}>
                Попробуйте повторить действие позже
              </p>
              <Link className={styles.link} href="/tales">
                Попробовать ещё раз
              </Link>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
