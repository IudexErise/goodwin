'use client';

import { useContext, useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

import stars from '@public/BG.png';
import starsMob from '@public/BG-MOB.png';

import Header from '@/shared/components/header/header';
import Footer from '@/shared/components/footer/footer';
// import AuthButton from '@/app/auth/_components/authButton/authButton';
import ErrorMessage from '@/shared/components/errorMessage/errorMessage';
import Input from '@/shared/components/input/input';
import Button from '@/shared/components/button/button';

import { AccountActionTypes } from '@/contexts/account/types';
import { AccountContext } from '@/contexts/account/context';
import { ID, AppwriteAccount } from '@/lib/appwrite/appwrite';

import { EMAIL_REGEXP, PASSWORD_REGEXP } from '../_lib/constants';

import styles from './page.module.scss';

export default function SignUp() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirm, setPasswordConfirm] = useState('');
  const [errorStatus, setErrorStatus] = useState('');

  const router = useRouter();

  const { dispatch } = useContext(AccountContext);

  const singnUpFlow = async () => {
    try {
      const user = await AppwriteAccount.create(ID.unique(), email, password);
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
      dispatch?.({
        type: AccountActionTypes.SET_USER,
        payload: { user },
      });

      router.push('/account');
    } catch (error: any) {
      if (error?.type === 'user_already_exists') {
        setErrorStatus('Такой пользователь уже существует');
      } else {
        setErrorStatus(
          'Произошла ошибка при регистрации аккаунта. Попробуйте позже'
        );
      }
    }
  };

  const handleClickSignUp = async (e: any) => {
    e.preventDefault();

    const emailTest = EMAIL_REGEXP.test(email);

    if (!emailTest) {
      setErrorStatus('Введена некорректная почта');
    } else {
      const checkPassword = PASSWORD_REGEXP.test(password);
      const checkPasswordConfirm = PASSWORD_REGEXP.test(passwordConfirm);

      if (checkPassword && checkPasswordConfirm) {
        if (password === passwordConfirm) {
          setErrorStatus('');
          singnUpFlow();
        } else {
          setErrorStatus('Пароли должны совпадать');
        }
      } else {
        setErrorStatus(
          'Пароль должен содержать: не менее 8 символов, латинские прописные и строчные буквы'
        );
      }
    }
  };

  useEffect(() => {
    setErrorStatus('');
  }, [email, password, passwordConfirm]);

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
            <h2 className={`${styles.title}`}>Регистрация</h2>
            <form className={styles.form}>
              <Input
                id="signUpEmail"
                name="signUpEmail"
                type="email"
                placeholder="Почта"
                className={styles.input}
                value={email}
                onChange={setEmail}
              />
              <Input
                id="signUpPassword"
                name="signUpPassword"
                type="password"
                placeholder="Пароль"
                showValueButton={true}
                className={styles.input}
                value={password}
                onChange={setPassword}
              />
              <Input
                id="signUpPasswordRepeat"
                name="signUpPasswordRepeat"
                type="password"
                placeholder="Повторите пароль"
                showValueButton={true}
                className={styles.input}
                value={passwordConfirm}
                onChange={setPasswordConfirm}
              />
              <Button
                text="Создать аккаунт"
                type="submit"
                onClick={handleClickSignUp}
                disabled={errorStatus === '' ? false : true}
              />
            </form>
            <p className={styles.consent}>
              Нажимая на кнопку «Создать аккаунт», вы соглашаетесь с{' '}
              <Link
                href="https://docs.google.com/document/d/10KO7afWj1iWhcqcvYJhgv0gYo9CqWCkJl9pEG2BfXLM"
                target="_blank"
              >
                Политикой конфиденциальности
              </Link>{' '}
              и{' '}
              <Link
                href="https://docs.google.com/document/d/1w78B7UTONuHOUWVuuJS392xTi_4MWiiR-WRVNC6YIlw"
                target="_blank"
              >
                Условиями пользования
              </Link>
            </p>
            {errorStatus !== '' ? (
              <ErrorMessage errorText={errorStatus} className={styles.error} />
            ) : (
              <Link href="/auth" className={styles.link}>
                У меня уже есть аккаунт
              </Link>
            )}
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
