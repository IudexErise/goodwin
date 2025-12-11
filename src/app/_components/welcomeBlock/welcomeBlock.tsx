'use client';

import React, { useContext } from 'react';
import { useRouter } from 'next/navigation';

import Button from '@/shared/components/button/button';
import { AccountContext } from '@/contexts/account/context';

import styles from './welcomeBlock.module.scss';

export default function WelcomeBlock() {
  const router = useRouter();

  const { account } = useContext(AccountContext);
  const { session } = account || {};

  return (
    <section className={`${styles.container} ${styles.main}`}>
      <h1>
        Безграничный <br /> мир воображения
      </h1>
      <p>Создавайте, читайте и слушайте необыкновенные истории</p>
      {session ? (
        <div className={styles.wrap}>
          <Button
            text="Создать"
            starred={true}
            onClick={() => router.push('/tales')}
          />
          <p>Сгенерируйте новую историю</p>
        </div>
      ) : (
        <div className={`${styles.wrap} `}>
          <Button
            text="Войти"
            starred={true}
            onClick={() => router.push('/auth')}
          />
          <p>Чтобы начать пользоваться</p>
        </div>
      )}
    </section>
  );
}
