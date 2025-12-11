'use client';

import React, { useContext, useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

import { AccountContext } from '@/contexts/account/context';
import { AppwriteImage } from '@/shared/components/AppwriteImage/AppwriteImage';
import { TaleData } from '@/shared/types/tale';
import AudioTale from '@/app/tales/tale/_components/audioTale/audioTale';
import dragon from '@public/badNameDragon.png';

import TaleLoading from '../../loading';
import { getPrompt } from '../../_lib/utils';

import { TaleProps } from './_lib/types';

import styles from './taleView.module.scss';

export default function Tale(props: TaleProps) {
  const { heroName, story, character } = props;

  const [loading, setLoading] = useState(true);
  const [taleData, setTaleData] = useState<TaleData | null>(null);
  const { account } = useContext(AccountContext);

  const { user } = account || {};

  // Получаем персонажа, который будет на фоне сказки
  const randomCharacter = useMemo(() => {
    const randomItem = (Math.floor(Math.random() * 5) + 1).toString();
    return `${character}${randomItem}`;
  }, [character]);

  useEffect(() => {
    const getData = async () => {
      try {
        const options = { character, heroName, story, userID: user?.$id || '' };
        const prompt = getPrompt(character, heroName, story);

        const response = await fetch('/api/tale', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ prompt, options }),
        });

        const data = await response.json();

        setTaleData(data);
      } catch (error) {
        console.error('Произошла ошибка при обращении к /api/tale', error);
      } finally {
        setLoading(false);
      }
    };

    getData();

    // Эффект нужно вызвать только при маунте компонента
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (loading) {
    return <TaleLoading />;
  }

  if (
    !loading &&
    taleData?.warning === 'Ошибка: Вы ввели нецензуное имя персонажа'
  ) {
    return (
      <div className={styles.badName}>
        <h1>Кто-то задумал шалость?</h1>
        <Image src={dragon} alt="" />
        <p>Давай придумаем другое имя</p>
        <Link href="/tales">Попробовать ещё раз</Link>
      </div>
    );
  }

  return (
    <>
      <p className={styles.ready}>Ваша сказка готова!</p>

      <picture className={styles.tale__character_bg}>
        <AppwriteImage name={randomCharacter} width={500} height={500} />
      </picture>

      <div className={styles.tale__wrapper}>
        <h1 className={styles.tale__name}>{taleData?.taleName}</h1>
        <p className={styles.tale__synopsis}>{taleData?.synopsis}</p>

        {taleData ? <AudioTale tale={taleData} /> : null}

        {taleData?.chaptersTitle.map((title, index) => (
          <div className={styles.chapter} key={index}>
            <h2>{title}</h2>
            <p>{taleData?.chaptersText[index]}</p>
          </div>
        ))}

        <div className={styles.chapter}>
          <h2>Глава 4: Мораль сказки</h2>
          <p>{taleData?.moral}</p>
        </div>

        <AppwriteImage
          name={randomCharacter}
          className={styles.tale__character}
          width={500}
          height={500}
        />

        <h2 className={styles.tale__end}>Конец</h2>
      </div>

      <Link href="/tales" className={styles.end}>
        Завершить чтение
      </Link>
    </>
  );
}
