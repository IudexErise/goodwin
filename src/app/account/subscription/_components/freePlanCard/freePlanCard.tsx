'use client';

import { AppwriteImage } from '@/shared/components/AppwriteImage/AppwriteImage';

import styles from './freePlanCard.module.scss';

export default function FreePlanCard() {
  return (
    <div className={styles.border}>
      <div className={styles.container}>
        <AppwriteImage
          className={styles.image}
          name="freeMagic"
          width={456}
          height={675}
          alt=""
        />
        <AppwriteImage
          className={styles.image__mobile}
          name="freeMagicMobile"
          width={350}
          height={304}
          alt=""
        />
        <h4 className={styles.headline}>
          Бесплатное <br /> волшебство
        </h4>
        <AppwriteImage
          className={styles.currency}
          name="currency"
          width={134}
          height={165}
          alt=""
        />
        <p className={styles.text}>2 чары за действия</p>
        <div className={styles.action}>
          <svg
            width="32"
            height="32"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect width="32" height="32" rx="10" fill="#FA731A" />
            <rect
              width="32"
              height="32"
              rx="10"
              fill="url(#paint0_radial_8774_49601)"
              fill-opacity="0.1"
            />
            <path
              d="M7 15.28L13.8205 22L26 10"
              stroke="white"
              stroke-width="3"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <defs>
              <radialGradient
                id="paint0_radial_8774_49601"
                cx="0"
                cy="0"
                r="1"
                gradientUnits="userSpaceOnUse"
                gradientTransform="translate(16 16) rotate(90) scale(16)"
              >
                <stop stop-color="#FAFE26" />
                <stop offset="1" stop-color="#1B03AE" />
              </radialGradient>
            </defs>
          </svg>
          <p className={styles.actionDetails}>зарегистрируйтесь на сайте</p>
        </div>
        <div className={styles.action}>
          <svg
            width="32"
            height="32"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect
              x="1"
              y="1"
              width="30"
              height="30"
              rx="9"
              stroke="white"
              stroke-width="2"
            />
          </svg>
          <p className={styles.actionDetails}>заполните имя пользователя</p>
        </div>
      </div>
    </div>
  );
}
