'use client';

import React, { useCallback, useContext } from 'react';
import { useRouter } from 'next/navigation';

import { TaleContext } from '@/contexts/tale/context';
import { TaleActionTypes } from '@/contexts/tale/types';
import { TaleDataDocument } from '@/shared/types/tale';

// import ButtonBookmark from './buttonBookmark/buttonBookmark';
// import ButtonDelete from './buttonDelete/buttonDelete';
import ItemTag from './itemTag/itemTag';

import styles from './talesHistoryItem.module.scss';

interface TalesHistoryItemProps {
  tale: TaleDataDocument;
  className?: string;
}

export default function TalesHistoryItem(props: TalesHistoryItemProps) {
  const { tale, className } = props;

  const router = useRouter();
  const { dispatch } = useContext(TaleContext);

  const timeStamp = new Date(tale.$createdAt);
  const time = timeStamp.toLocaleString([], {
    hourCycle: 'h23',
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  const handleOnClick = useCallback(() => {
    dispatch?.({
      type: TaleActionTypes.SET_TALE,
      payload: {
        selectedTale: tale,
      },
    });
    router.push('/tales/tale?fromHistory=true');
  }, [dispatch, router, tale]);

  return (
    <div className={styles.taleItem} onClick={handleOnClick}>
      <div className={`${styles.taleCard} ${className}`}>
        <div className={styles.info}>
          <p className={styles.headline}>{tale.taleName}</p>
          <p className={styles.synopsis}>{tale.synopsis}</p>
          <p className={styles.date}>{time}</p>
          <div>
            {/* <TalesHistoryButtonBookmark onClick={() => alert('Добавлено в закладки')} /> */}
            {/* <ButtonDelete onClick={() => alert('Удалено')} /> */}
          </div>
        </div>
        <div className={styles.tags}>
          <ItemTag tag="Имя" value={tale.heroName} />
          <ItemTag tag="Персонаж" value={tale.character} />
          <ItemTag tag="Сюжет" value={tale.story} />
        </div>
      </div>
      <div className={`${styles.taleCard__mobile} ${className}`}>
        <div className={styles.headlineDate}>
          <p className={styles.headline}>{tale.taleName}</p>
          {/* <ButtonDelete onClick={() => alert('Удалено')} /> */}
        </div>
        <p className={styles.synopsis}>{tale.synopsis}</p>
        <div className={styles.tags}>
          <ItemTag tag="Имя" value={tale.heroName} />
          <ItemTag tag="Персонаж" value={tale.character} />
          <ItemTag tag="Сюжет" value={tale.story} />
        </div>
        <p className={styles.date}>{tale.date}</p>
      </div>
    </div>
  );
}
