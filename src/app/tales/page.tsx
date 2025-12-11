'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import cx from 'clsx';

import stars from '@public/BG.png';
import starsMob from '@public/BG-MOB.png';

import Header from '@/shared/components/header/header';
import Footer from '@/shared/components/footer/footer';

import TalesCreate from '@/app/tales/_components/talesCreate/talesCreate';
import TalesHistory from '@/app/tales/_components/talesHistory/talesHistory';

import styles from './page.module.scss';

export default function Tales() {
  const [currentSection, setCurrentSection] = useState('create');

  const wrapperStyles = cx(styles.wrapper, styles.tales__wrapper);
  const imageDeskStyles = cx(styles.bg__stars_desk, styles.bg__stars);
  const imageMobStyles = cx(styles.bg__stars_mob, styles.bg__stars);
  const popularAndLikesTaleStyles = cx(styles.item, styles.disabled);
  const createTaleStyles = cx(styles.item, {
    [styles.current]: currentSection === 'create',
  });
  const historyTaleStyles = cx(styles.item, {
    [styles.current]: currentSection === 'history',
  });

  return (
    <>
      <div className={wrapperStyles}>
        <Image className={imageDeskStyles} src={stars} alt="Звезда" />
        <Image className={imageMobStyles} src={starsMob} alt="Звезда" />
        <Header />
        <main>
          <div className={styles.container}>
            <h2 className={styles.title}>Сказки</h2>
            <ul className={styles.list}>
              <li
                className={createTaleStyles}
                onClick={() => setCurrentSection('create')}
              >
                Создать
              </li>
              <li className={popularAndLikesTaleStyles}>Популярные</li>
              <li className={popularAndLikesTaleStyles}>Любимые</li>
              <li
                className={historyTaleStyles}
                onClick={() => setCurrentSection('history')}
              >
                История
              </li>
            </ul>
            {currentSection === 'create' && <TalesCreate />}
            {currentSection === 'history' && <TalesHistory />}
          </div>
        </main>
      </div>
      <Footer />
    </>
  );
}
