'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useCallback, useContext, useState } from 'react';

import stars from '@public/BG.png';
import starsMob from '@public/BG-MOB.png';

import Header from '@/shared/components/header/header';
import Footer from '@/shared/components/footer/footer';
import Input from '@/shared/components/input/input';
import Button from '@/shared/components/button/button';

import { AccountActionTypes } from '@/contexts/account/types';
import { AccountContext } from '@/contexts/account/context';
import { AppwriteAccount } from '@/lib/appwrite/appwrite';

import { EMAIL_REGEXP, PASSWORD_REGEXP } from './_lib/constants';

import styles from './page.module.scss';

export default function Auth() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const router = useRouter();

  const { dispatch } = useContext(AccountContext);

  const signInFlow = useCallback(async () => {
    try {
      // Пробуем получить данные о пользователе из SDK
      const user = await AppwriteAccount.get();

      // Если юзер есть и он активный, то восстанавливаем его данные
      if (user.status) {
        const userSessions = await AppwriteAccount.listSessions();
        const currentSession = userSessions.sessions.find(
          (session) => session.current
        );

        // Если сессию нашли, то сохраняем в локальное хранилище
        // и редиректим пользователя в личный кабинет
        if (currentSession) {
          dispatch?.({
            type: AccountActionTypes.SET_SESSION,
            payload: {
              session: currentSession,
            },
          });
          dispatch?.({
            type: AccountActionTypes.SET_USER,
            payload: { user },
          });

          router.push('/');
        }
      }
    } catch (error) {
      try {
        // Если получили ошибку, значит пользователь не логинился ни разу с этого устройства.
        // Поэтому создаем сессию и запрашиваем данные о пользователе.
        const session = await AppwriteAccount.createEmailPasswordSession(
          email,
          password
        );
        dispatch?.({
          type: AccountActionTypes.SET_SESSION,
          payload: {
            session,
          },
        });

        const user = await AppwriteAccount.get();
        dispatch?.({
          type: AccountActionTypes.SET_USER,
          payload: { user },
        });

        router.push('/');
      } catch (error) {
        // Если получили ошибку при создании сессси, то это значит
        // что у пользователя неверные логин/пароль
        alert(
          'Неверный email или пароль. Или такого пользователя не существует.'
        );
      }
    }
  }, [dispatch, email, password, router]);

  const handleClickSignIn = useCallback(async () => {
    const emailTest = EMAIL_REGEXP.test(email);

    if (!emailTest) {
      alert('Введена некорректная почта');
    } else {
      const checkPassword = PASSWORD_REGEXP.test(password);
      if (checkPassword) {
        await signInFlow();
      } else {
        alert('Пароль не удовлетворяет условиям');
      }
    }
  }, [email, signInFlow, password]);

  return (
    <>
      <div className={`${styles.wrapper} ${styles.background}`}>
        <Image
          className={`${styles.bg__stars_desk} ${styles.bg__stars}`}
          src={stars}
          alt=""
        />
        <Image
          className={`${styles.bg__stars_mob} ${styles.bg__stars}`}
          src={starsMob}
          alt=""
        />
        <Header />
        <main className={`${styles.wrapper}`}>
          <div className={`${styles.container} ${styles.content}`}>
            <h2 className={`${styles.title}`}>Вход</h2>
            <Input
              id="loginEmail"
              name="loginEmail"
              type="email"
              placeholder="Почта"
              className={styles.input}
              value={email}
              onChange={setEmail}
            />
            <Input
              id="passwordEmail"
              name="passwordEmail"
              type="password"
              placeholder="Пароль"
              showValueButton={true}
              className={styles.input}
              value={password}
              onChange={setPassword}
            />
            <Button text="Войти" onClick={handleClickSignIn} />
            <div className={styles.flexContainer}>
              <Link href="/auth/recover" className={styles.link}>
                Забыли пароль?
              </Link>
              <Link href="/auth/signup" className={styles.link}>
                Создать аккаунт
              </Link>
            </div>
            {/*             <div className={styles.flexContainer}>
              <div className={styles.line} />
              <div className={styles.loginOptions}>Или войдите при помощи</div>
              <div className={styles.line} />
            </div>
            <div className={styles.buttons}>
              <AuthButton
                logoSrc="yandex-auth"
                label={'Yandex'}
                onClick={() => {}}
              />
              <AuthButton logoSrc="vk-auth" label={'VK'} onClick={() => {}} />
              <AuthButton
                logoSrc="google-auth"
                label={'Google'}
                onClick={() => {}}
              />
            </div> */}
          </div>
        </main>
      </div>
      <Footer />
    </>
  );
}
