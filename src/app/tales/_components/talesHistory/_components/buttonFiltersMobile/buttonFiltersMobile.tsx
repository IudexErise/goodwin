'use client';

import React, { useState } from 'react';

import CheckboxGroup from '@/app/tales/_components/talesHistory/_components/filterExpanded/checkboxGroup/checkboxGroup';
import Button from '@/shared/components/button/button';
import ModalSkeleton from '@/shared/components/modalSkeleton/modalSkeleton';

import styles from './buttonFiltersMobile.module.scss';

interface ButtonFiltersMobileProps {
  plotsData: string[];
  charsData: string[];
}

export default function ButtonFiltersMobile({
  plotsData,
  charsData,
}: ButtonFiltersMobileProps) {
  const [showModal, setShowModal] = useState(false);

  const handleClick = () => {};

  return (
    <>
      {showModal ? (
        <ModalSkeleton
          isOpen={showModal}
          onClose={() => setShowModal(false)}
          className={styles.modal}
        >
          <>
            <h2 className={styles.modal__title}>Фильтры</h2>
            <div className={styles.sectionName}>Персонаж</div>
            <CheckboxGroup optionsList={charsData} />
            <div className={styles.sectionName}>Сюжет</div>
            <CheckboxGroup optionsList={plotsData} />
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
      ) : (
        <button onClick={() => setShowModal(true)} className={styles.showModal}>
          <svg
            width="32"
            height="32"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M10 5C10.5523 5 11 5.44772 11 6V15.126C12.7252 15.5701 14 17.1362 14 19C14 20.8638 12.7252 22.4299 11 22.874V26C11 26.5523 10.5523 27 10 27C9.44772 27 9 26.5523 9 26V22.874C7.27477 22.4299 6 20.8638 6 19C6 17.1362 7.27477 15.5701 9 15.126V6C9 5.44772 9.44772 5 10 5ZM22 5C22.5523 5 23 5.44772 23 6V9.12602C24.7252 9.57006 26 11.1362 26 13C26 14.8638 24.7252 16.4299 23 16.874V26C23 26.5523 22.5523 27 22 27C21.4477 27 21 26.5523 21 26V16.874C19.2748 16.4299 18 14.8638 18 13C18 11.1362 19.2748 9.57006 21 9.12602V6C21 5.44772 21.4477 5 22 5ZM22 11C20.8954 11 20 11.8954 20 13C20 14.1046 20.8954 15 22 15C23.1046 15 24 14.1046 24 13C24 11.8954 23.1046 11 22 11ZM10 17C8.89543 17 8 17.8954 8 19C8 20.1046 8.89543 21 10 21C11.1046 21 12 20.1046 12 19C12 17.8954 11.1046 17 10 17Z"
              fill="white"
            />
          </svg>
        </button>
      )}
    </>
  );
}
