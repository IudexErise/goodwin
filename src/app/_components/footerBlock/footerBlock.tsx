'use client';

import React, { useContext, useState } from 'react';
import { useRouter } from 'next/navigation';

import Button from '@/shared/components/button/button';
import PwaWindow from '@/shared/components/pwaWindow/pwaWindow';

import { AccountContext } from '@/contexts/account/context';

import styles from './footerBlock.module.scss';

export default function FooterBlock() {
  const [showModal, setShowModal] = useState(false);

  const router = useRouter();

  const { account } = useContext(AccountContext);
  const { session } = account || {};

  return (
    <div className={styles.container}>
      <h2>
        Безграничный <br /> мир воображения <br /> в вашем телефоне
      </h2>
      <div className={styles.specialText}>
        Сохраните Гудвина на смартфон <br /> как веб-приложение
      </div>
      <div className={styles.link} onClick={() => setShowModal(true)}>
        Инструкция
      </div>
      {session ? (
        <>
          <Button
            text="Создать"
            starred={true}
            onClick={() => router.push('/tales')}
            narrow={true}
          />
          <div className={styles.text}>Сгенерируйте новую историю</div>
        </>
      ) : (
        <>
          <Button
            text="Войти"
            starred={true}
            onClick={() => router.push('/auth')}
          />
          <div className={styles.text}>Чтобы начать пользоваться</div>
        </>
      )}
      {showModal && (
        <PwaWindow isOpen={showModal} onClose={() => setShowModal(false)} />
      )}
    </div>
  );
}
