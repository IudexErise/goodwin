'use client';
import React, { ReactElement, useState, useEffect } from 'react';

import Portal from '../portal/portal';

import styles from './modalSkeleton.module.scss';

type ModalProps = {
  isOpen: boolean;
  children: ReactElement;
  // title: string;
  onClose: () => void;
  className: string;
  openBottomPosition?: string;
};

export default function ModalSkeleton({
  isOpen,
  children,
  onClose,
  className,
  openBottomPosition,
}: // title,
ModalProps) {
  const [visible, setVisible] = useState(false);

  const handleClose = () => {
    setVisible(false);
    setTimeout(() => {
      onClose();
    }, 400);
  };

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        setVisible(true);
      }, 200);
      return () => clearTimeout(timer);
    } else {
      setVisible(false);
    }
  }, [isOpen]);

  return (
    <Portal>
      <>
        <div
          className={`${styles.overlap} ${isOpen ? styles.overlap_open : ''}`}
        ></div>
        <div
          className={`${styles.modal}  ${
            visible ? styles.modal_open : ''
          } ${className}`}
          style={{ bottom: visible ? openBottomPosition : '-100%' }}
        >
          <button className={styles.modal__close} onClick={handleClose}>
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
              <path className={styles.modal__close_path} d="M7 29L29 7" />
              <path className={styles.modal__close_path} d="M29 29L7 7" />
            </svg>
          </button>
          {children}
        </div>
      </>
    </Portal>
  );
}
