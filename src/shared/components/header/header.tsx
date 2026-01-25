"use client";

import { useContext, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, usePathname } from "next/navigation";

import logo from "../../../../public/Logo.svg";

import { AccountContext } from "@/contexts/account/context";
import { AvatarContext, AvatarContextProvider } from "@/contexts/avatar";

import { AppwriteImage } from "@/shared/components/AppwriteImage/AppwriteImage";

import ErrorMessage from "../errorMessage/errorMessage";

import styles from "./header.module.scss";

type HeaderProps = {
  hideContext?: boolean;
};

export default function Header({ hideContext = false }: HeaderProps) {
  return (
    <>
      {hideContext ? (
        <HeaderContents />
      ) : (
        <AvatarContextProvider>
          <HeaderContents />
        </AvatarContextProvider>
      )}
    </>
  );
}

function HeaderContents() {
  const { account } = useContext(AccountContext);
  const { session } = account || {};

  const pathname = usePathname();

  const [isAuth, setIsAuth] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const handleClick = () => {
    setIsOpen(!isOpen);
  };

  /*   useEffect(() => {
    console.log(session)
    if (session?.status === 'unauthenticated' && (window.location.pathname === '/tales' || window.location.pathname === '/account')) {
      redirect('/');
    }
    if (session?.status === 'authenticated' && (window.location.pathname === '/auth')) {
      redirect('/account');
    }
  }) */

  return (
    <>
      <header className={`${styles.header} ${styles.container}`}>
        <Link className={styles.header__logo} href="/">
          <Image
            src={logo}
            alt=""
            priority={true}
            onClick={() => setIsAuth(!isAuth)}
            className={styles.header__img}
            width="213"
            height="71"
          />
          <span className={styles.beta}>Beta</span>
        </Link>

        <nav className={` ${styles.nav} ${isOpen ? styles.nav_active : ""}`}>
          <ul className={styles.list}>
            <li className={`${styles.item_main}`}>
              <Link
                href="/"
                className={pathname === "/" ? styles.linkCurrent : styles.link}
              >
                Главная
              </Link>
            </li>

            <li className={`${styles.item_about}`}>
              <Link
                href="/about"
                className={
                  pathname === "/about" ? styles.linkCurrent : styles.link
                }
              >
                О проекте
              </Link>
            </li>

            {session && (
              <>
                <li className={`${styles.item_tales}`}>
                  <Link
                    href="/tales"
                    className={
                      pathname === "/tales" ? styles.linkCurrent : styles.link
                    }
                  >
                    Сказки
                  </Link>
                </li>
                <li className={`${styles.item_account}`}>
                  <Link
                    href="/account"
                    className={
                      pathname === "/account" ? styles.linkCurrent : styles.link
                    }
                  >
                    Аккаунт
                  </Link>
                </li>
                {/*                 <Avatar /> */}
              </>
            )}
            {!session && (
              <>
                <div className={styles.linkDisabledContainer}>
                  <div className={styles.linkDisabled}>Сказки</div>
                  <div className={styles.errorContainer}>
                    <ErrorMessage
                      errorText="Авторизуйтесь для доступа"
                      className={styles.error}
                    />
                  </div>
                </div>
                <li className={`${styles.item_auth}`}>
                  <Link
                    href="/auth"
                    className={
                      pathname === "/auth" ||
                      pathname === "/auth/reset" ||
                      pathname === "/auth/signup" ||
                      pathname === "/auth/recover"
                        ? styles.link_auth_current
                        : styles.link_auth
                    }
                  >
                    Войти
                  </Link>
                </li>
              </>
            )}
          </ul>
        </nav>
        <button
          className={`${styles.burger} ${isOpen ? styles.open : ""}`}
          onClick={handleClick}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </header>
      <div
        className={`${styles.overlap} ${isOpen ? styles.overlap_active : ""}`}
      ></div>
    </>
  );
}

function Avatar() {
  const router = useRouter();

  const { avatar } = useContext(AvatarContext)!;

  return (
    <div className={styles.avatar} onClick={() => router.push("/account")}>
      {avatar === null ? (
        <div className={styles.avatar} />
      ) : (
        <AppwriteImage
          name={`avatar${avatar}`}
          className={styles.avatar}
          alt=""
          width={84}
          height={84}
        />
      )}
    </div>
  );
}
