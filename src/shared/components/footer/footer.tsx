"use client";

import React, { useContext, useState } from "react";
import Link from "next/link";
import Image from "next/image";

import { AccountContext } from "@/contexts/account/context";

import PwaWindow from "../pwaWindow/pwaWindow";
import ErrorMessage from "../errorMessage/errorMessage";

import styles from "./footer.module.scss";

export default function Footer() {
  const [showModal, setShowModal] = useState(false);

  const { account } = useContext(AccountContext);
  const { session } = account || {};

  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`${styles.container}`}>
        <div className={styles.footer__header}>
          <Link href="/" className={styles.footer__logo}>
            <Image
              src="/logo.svg"
              alt=""
              priority={true}
              width="213"
              height="71"
            />
            <span className={styles.beta}>Beta</span>
          </Link>
        </div>
        <div className={`${styles.footer__main}`}>
          <div className={`${styles.footer__pwa}`}>
            <p>
              Сохраните Гудвина на смартфон <br />
              как веб-приложение
            </p>
            <div
              className={`${styles.footer__instructions}`}
              onClick={() => setShowModal(true)}
            >
              Инструкция
            </div>
            <Image src="/PWA-Logo.png" alt="pwa logo" width="94" height="34" />
          </div>
          <nav className={`${styles.footer__nav}`}>
            <ul>
              <li className={`${styles.footer__item}`}>
                <Link href="/">Главная</Link>
              </li>
              <li className={`${styles.footer__item}`}>
                <Link href="/about">О проекте</Link>
              </li>
              {session ? (
                <>
                  <li className={`${styles.footer__item}`}>
                    <Link href="/tales">Сказки</Link>
                  </li>
                  <li className={`${styles.footer__item}`}>
                    <Link href="/account">Аккаунт</Link>
                  </li>
                </>
              ) : (
                <>
                  <li className={`${styles.footer__itemDisabled}`}>
                    Сказки
                    <div className={styles.errorContainer}>
                      <ErrorMessage
                        errorText="Авторизуйтесь для доступа"
                        className={styles.errorMessage}
                      />
                    </div>
                  </li>
                  <li className={`${styles.footer__item}`}>
                    <Link href="/auth">Войти</Link>
                  </li>
                </>
              )}
            </ul>
          </nav>
          <div className={`${styles.footer__feedback}`}>
            <p className={`${styles.footer__text}`}>
              Есть вопросы или <br />
              предложения?
            </p>
            <p className={`${styles.footer__text_bold}`}>
              Напишите нам на почту
            </p>
            <Link
              className={`${styles.footer__email}`}
              href="mailto:admin@goodwin-tales.com"
            >
              admin@goodwin-tales.com
            </Link>
          </div>
        </div>
        <div className={`${styles.footer__footer}`}>
          <div className={`${styles.footer__copyright}`}>
            <div
              className={`${styles.footer__restriction} ${styles.frame} ${styles.frame_desc}`}
            >
              4+
            </div>
            <div className={styles.footer__documents}>
              <Link
                href="https://docs.google.com/document/d/10KO7afWj1iWhcqcvYJhgv0gYo9CqWCkJl9pEG2BfXLM"
                target="_blank"
              >
                Политика конфиденциальности
              </Link>
              <Link
                href="https://docs.google.com/document/d/1w78B7UTONuHOUWVuuJS392xTi_4MWiiR-WRVNC6YIlw"
                target="_blank"
              >
                Условия использования
              </Link>
            </div>
          </div>
          <p className={styles.footer__year}>{currentYear}, Гудвин-Сказки</p>
          <div className={`${styles.footer__contacts}`}>
            <Link
              href="https://t.me/Goodwintales"
              target="_blank"
              className={`${styles.frame} ${styles.footer__socialmedia}`}
            >
              <Image
                src="/telegram.svg"
                alt="telegram logo"
                width="50"
                height="50"
              ></Image>
            </Link>
            <Link
              href="https://vk.com/goodwin_skazki"
              target="_blank"
              className={`${styles.frame} ${styles.footer__socialmedia}`}
            >
              <Image src="/vk.svg" alt="vk logo" width="50" height="50" />
            </Link>
            <div
              className={`${styles.footer__restriction} ${styles.frame} ${styles.frame_mob}`}
            >
              4+
            </div>
          </div>
        </div>
      </div>
      {showModal && (
        <PwaWindow isOpen={showModal} onClose={() => setShowModal(false)} />
      )}
    </footer>
  );
}
