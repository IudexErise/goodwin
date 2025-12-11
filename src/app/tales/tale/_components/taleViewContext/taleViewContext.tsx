'use client';

import React, { useContext, useMemo } from 'react';
import Link from 'next/link';

import { AppwriteImage } from '@/shared/components/AppwriteImage/AppwriteImage';
import AudioTale from '@/app/tales/tale/_components/audioTale/audioTale';
import { TaleContext } from '@/contexts/tale/context';
import styles from './taleViewContext.module.scss';

// TODO Временный костыль, чтобы корректная работали
// страницы из истории и со страницы генерации сказки
export default function Tale() {
  const { selectedTale } = useContext(TaleContext);
  const { character } = selectedTale || {};

  // Получаем персонажа, который будет на фоне сказки
  const randomCharacter = useMemo(() => {
    const randomItem = (Math.floor(Math.random() * 5) + 1).toString();
    return `${character}${randomItem}`;
  }, [character]);

  return (
    <>
      <picture className={styles.tale__character_bg}>
        <AppwriteImage name={randomCharacter} width={500} height={500} />
      </picture>

      <div className={styles.tale__wrapper}>
        <h1 className={styles.tale__name}>{selectedTale?.taleName}</h1>
        <p className={styles.tale__synopsis}>{selectedTale?.synopsis}</p>
        {selectedTale ? <AudioTale tale={selectedTale} /> : null}

        {selectedTale?.chaptersTitle.map((title, index) => (
          <div className={styles.chapter} key={index}>
            <h2>{title}</h2>
            <p>{selectedTale?.chaptersText[index]}</p>
          </div>
        ))}

        <div className={styles.chapter}>
          <h2>Глава 4: Мораль сказки</h2>
          <p>{selectedTale?.moral}</p>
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
