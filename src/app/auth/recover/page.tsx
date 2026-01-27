"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import stars from "@public/BG.png";
import starsMob from "@public/BG-MOB.png";

import Header from "@/shared/components/header/header";
import Footer from "@/shared/components/footer/footer";
import Input from "@/shared/components/input/input";
import Button from "@/shared/components/button/button";
import ErrorMessage from "@/shared/components/errorMessage/errorMessage";

import styles from "./page.module.scss";

export default function Recover() {
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  const [email, setEmail] = useState("");
  const [validEmail, setValidEmail] = useState(true);
  const [successfulRecover, setSuccessfulRecover] = useState(false);

  const onSubmit = (e: any) => {
    e.preventDefault();

    let emailTest = emailRegex.test(email);
    setValidEmail(emailTest);

    if (emailTest) {
      setSuccessfulRecover(true);
    }
  };

  useEffect(() => {
    setValidEmail(true);
  }, [email]);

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
        <main className={styles.wrapper}>
          <div className={`${styles.container} ${styles.content}`}>
            <h2 className={styles.title}>
              {successfulRecover ? "Письмо отправлено" : "Забыли пароль?"}
            </h2>
            <Image
              src="https://fra.cloud.appwrite.io/v1/storage/buckets/697755ed000e9dafb3c5/files/6978c5a7000763366a53/view?project=69775586003a91cac182&mode=admin"
              width={456}
              height={235}
              alt=""
              className={styles.image}
            />
            {successfulRecover ? (
              <>
                <p className={styles.text}>
                  Сова уже в пути! <br /> Скоро письмо будет в почтовом ящике.
                </p>
                <p className={styles.text}>
                  Для восстановления доступа следуйте <br /> инструкции из
                  письма.
                </p>
                <Link href="/" className={styles.link}>
                  На главную
                </Link>
              </>
            ) : (
              <>
                <p className={styles.text}>
                  На указанный email будет отправлена <br /> информация по
                  восстановлению доступа.
                </p>
                <form className={styles.form} onSubmit={onSubmit} noValidate>
                  <Input
                    id="resetEmail"
                    name="resetEmail"
                    type="email"
                    placeholder="Почта"
                    className={styles.input}
                    value={email}
                    onChange={setEmail}
                  />
                  <Button
                    text="Отправить"
                    type="submit"
                    disabled={!validEmail}
                  />
                  {!validEmail && (
                    <ErrorMessage
                      errorText="введена некорректная почта"
                      className={styles.error}
                    />
                  )}
                </form>
                <div className={styles.flexContainer}>
                  <Link href="/auth/" className={styles.link}>
                    Войти в аккаунт
                  </Link>
                  <Link href="/auth/signup" className={styles.link}>
                    Создать аккаунт
                  </Link>
                </div>
              </>
            )}
          </div>
        </main>
      </div>
      <Footer />
    </>
  );
}
