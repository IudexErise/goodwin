'use client';

import React, { useContext, useEffect, useState } from 'react';

import { TaleDataDocument } from '@/shared/types/tale';
import { AccountContext } from '@/contexts/account/context';
import { getTales } from '@/app/_actions/tale/getTales';
import { AppwriteModels } from '@/lib/appwrite/appwrite';

import TalesHistoryItem from '../talesHistoryItem/talesHistoryItem';

import styles from './talesHistoryList.module.scss';

const TalesHistoryList = () => {
  const [loading, setLoading] = useState(true);
  const [tales, setTales] =
    useState<AppwriteModels.DocumentList<TaleDataDocument> | null>(null);

  const { account } = useContext(AccountContext);
  const { user } = account || {};

  useEffect(() => {
    async function fetchHistoryTales() {
      if (user?.$id) {
        const tales = await getTales(user?.$id);
        setTales(tales);
        setLoading(false);
      }
    }

    fetchHistoryTales();

    // Запускаем эффект только при маунте компонента
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (loading) {
    return <h1>Загружаем историю...</h1>;
  }

  return (
    <>
      {tales?.documents?.length ? (
        <>
          {tales.documents.map((tale, index) => (
            <TalesHistoryItem key={index} tale={tale} />
          ))}
        </>
      ) : (
        <p className={styles.text}>Вы еще не сгенерировали ни одной сказки</p>
      )}
    </>
  );
};

export default TalesHistoryList;
