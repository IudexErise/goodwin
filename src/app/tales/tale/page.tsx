import React from 'react';
import Image from 'next/image';

import Header from '@/shared/components/header/header';
import Footer from '@/shared/components/footer/footer';

import stars from '@public/BG.png';
import starsMob from '@public/BG-MOB.png';

import { heroes, plots } from '../_lib/taleParamsList';

import TaleView from './_components/taleView/taleView';
import { getPromtParam } from './_lib/utils';

import styles from './page.module.scss';
import TaleViewContext from './_components/taleViewContext/taleViewContext';

interface TalePageProps {
  searchParams: {
    hero: string;
    heroName: string;
    plot: string;
    fromHistory: boolean;
  };
}

//
export default function Tale({ searchParams }: TalePageProps) {
  const { hero, heroName, plot, fromHistory = false } = searchParams;

  const character = hero ? getPromtParam(hero, heroes) : '';
  const story = plot ? getPromtParam(plot, plots) : '';

  return (
    <>
      <div className={`${styles.wrapper} ${styles.background}`}>
        <Image
          className={`${styles.bg__stars_desk} ${styles.bg__stars}`}
          src={stars}
          alt="Звёзды"
        />
        <Image
          className={`${styles.bg__stars_mob} ${styles.bg__stars}`}
          src={starsMob}
          alt="Звёзды"
        />
        <Header />
        <main className={styles.container}>
          {/* Если мы пришли со страницы истории, то получаем данные из Контекста, иначе из OpenAI */}
          {fromHistory ? (
            <TaleViewContext />
          ) : (
            <TaleView character={character} story={story} heroName={heroName} />
          )}
        </main>
      </div>
      <Footer />
    </>
  );
}
