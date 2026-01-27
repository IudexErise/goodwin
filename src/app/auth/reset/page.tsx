"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import stars from "@public/BG.png";
import starsMob from "@public/BG-MOB.png";

import ErrorMessage from "@/shared/components/errorMessage/errorMessage";
import Header from "@/shared/components/header/header";
import Footer from "@/shared/components/footer/footer";
import Input from "@/shared/components/input/input";
import Button from "@/shared/components/button/button";

import styles from "./page.module.scss";

export default function Reset() {
  const [password1, setPassword1] = useState("");
  const [password2, setPassword2] = useState("");
  const [errorStatus, setErrorStatus] = useState("");
  const [successfulReset, setSuccessfulReset] = useState(false);

  const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

  const onSubmit = (e: any) => {
    e.preventDefault();

    let checkPassword1 = regex.test(password1);
    let checkPassword2 = regex.test(password2);

    if (checkPassword1 && checkPassword2) {
      if (password1 === password2) {
        setErrorStatus("");
        setSuccessfulReset(true);
      } else {
        setErrorStatus("пароли должны совпадать");
      }
    } else {
      setErrorStatus(
        "пароль должен содержать: не менее 8 символов, латинские прописные и строчные буквы",
      );
    }
  };

  useEffect(() => {
    setErrorStatus("");
  }, [password1, password2]);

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
            <h2 className={styles.title}>
              {successfulReset ? "Пароль изменён" : "Сброс пароля"}
            </h2>
            <Image
              src="https://fra.cloud.appwrite.io/v1/storage/buckets/697755ed000e9dafb3c5/files/6978c5ae002ac1da94ee/view?project=69775586003a91cac182&mode=admin"
              width={456}
              height={235}
              alt=""
              className={styles.image}
            />
            {successfulReset ? (
              <>
                <p className={styles.text}>
                  Вы установили новый пароль для входа.
                </p>
                <Link href="/auth" className={styles.link}>
                  Войти в аккаунт
                </Link>
              </>
            ) : (
              <>
                <form className={styles.form} onSubmit={onSubmit}>
                  <Input
                    id="recoverPassword"
                    name="recoverPassword"
                    type="password"
                    placeholder="Новый пароль"
                    className={styles.input}
                    showValueButton={true}
                    value={password1}
                    onChange={setPassword1}
                  />
                  <Input
                    id="recoverPasswordRepeat"
                    name="recoverPasswordRepeat"
                    type="password"
                    placeholder="Повторите пароль"
                    className={styles.input}
                    showValueButton={true}
                    value={password2}
                    onChange={setPassword2}
                  />
                  <Button
                    text="Сохранить"
                    type="submit"
                    disabled={errorStatus !== "" ? true : false}
                  />
                  {errorStatus !== "" && (
                    <ErrorMessage
                      errorText={errorStatus}
                      className={styles.error}
                    />
                  )}
                </form>
              </>
            )}
          </div>
        </main>
      </div>
      <Footer />
    </>
  );
}
