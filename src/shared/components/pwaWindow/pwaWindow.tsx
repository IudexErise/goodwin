'use client';

import React from 'react';
import Image from 'next/image';

import moreVertical from '@public/moreVertical.svg';
import toHomeScreen from '@public/toHomeScreen.svg';

import ModalSkeleton from '../modalSkeleton/modalSkeleton';
import styles from './pwaWindow.module.scss';

type PWAProps = {
  onClose: () => void;
  isOpen: boolean;
};

export default function PwaWindow({ onClose, isOpen }: PWAProps) {
  return (
    <ModalSkeleton isOpen={isOpen} onClose={onClose} className={styles.modal}>
      <>
        <p className={`${styles.modal__text} ${styles.modal__text_first}`}>
          Мы используем технологию Progressive Web App (PWA) , которая позволяет
          установить сайт на смартфон как приложение.
        </p>
        <p className={styles.modal__text}>
          Откройте наш сайт в браузере мобильного устройства и выполните
          следующие шаги:
        </p>
        <p className={styles.modal__subtitle}>Установка на Android</p>
        <p className={styles.modal__text}>
          Вызовите меню действий, нажав на соответствующую кнопку, и выберите
          пункт “Добавить на Табло”.
        </p>
        <Image src={moreVertical} alt="" className={styles.modal__image} />

        <p className={styles.modal__subtitle}>Установка на iOS</p>
        <p className={styles.modal__text}>
          Вызовите меню действий, нажав на соответствующую кнопку, и выберите
          пункт “На экран Домой”.
        </p>
        <Image src={toHomeScreen} alt="" className={styles.modal__image} />
      </>
    </ModalSkeleton>
  );
}
