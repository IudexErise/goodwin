'use client';

import React, { useState } from 'react';

import RadioGroup from '@/app/tales/_components/talesHistory/_components/filterExpanded/radioGroup/radioGroup';
import Button from '@/shared/components/button/button';
import ModalSkeleton from '@/shared/components/modalSkeleton/modalSkeleton';
import styles from './buttonTalesOrderMobile.module.scss';

export default function ButtonTalesOrderMobile({ dataArray }: any) {
  const [showModal, setShowModal] = useState(false);

  const handleClick = () => {};

  return (
    <>
      {showModal && (
        <ModalSkeleton
          isOpen={showModal}
          onClose={() => setShowModal(false)}
          className={styles.modal}
        >
          <>
            <h2 className={styles.modal__title}>Сортировка</h2>
            <RadioGroup optionsList={dataArray} className={styles.radios} />
            <Button
              text="Применить"
              starred={false}
              onClick={() => handleClick()}
              className={styles.button}
              disabled={false}
              narrow={true}
            />
          </>
        </ModalSkeleton>
      )}
      <button onClick={() => setShowModal(true)} className={styles.showModal}>
        <svg
          width="32"
          height="32"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M6 23C6 23.5523 6.44772 24 7 24H11.6667C12.219 24 12.6667 23.5523 12.6667 23V22.3333C12.6667 21.781 12.219 21.3333 11.6667 21.3333H7C6.44771 21.3333 6 21.781 6 22.3333V23ZM7 8C6.44772 8 6 8.44772 6 9V9.66667C6 10.219 6.44772 10.6667 7 10.6667H25C25.5523 10.6667 26 10.219 26 9.66667V9C26 8.44772 25.5523 8 25 8H7ZM6 16.3333C6 16.8856 6.44772 17.3333 7 17.3333H18.3333C18.8856 17.3333 19.3333 16.8856 19.3333 16.3333V15.6667C19.3333 15.1144 18.8856 14.6667 18.3333 14.6667H7C6.44771 14.6667 6 15.1144 6 15.6667V16.3333Z"
            fill="white"
          />
        </svg>
      </button>
    </>
  );
}
