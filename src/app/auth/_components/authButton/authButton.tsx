'use client';

import React from 'react';

import { AppwriteImage } from '@/shared/components/AppwriteImage/AppwriteImage';

import styles from './authButton.module.scss';

type AuthButtonProps = {
  logoSrc: string;
  label: string;
  className?: string;
  onClick: React.ReactEventHandler;
};

export default function AuthButton(props: AuthButtonProps) {
  const { logoSrc, label, className, onClick } = props;

  return (
    <button
      className={`${styles.button} ${className}`}
      onClick={onClick}
      title={`Войти используя ${label}`}
    >
      <AppwriteImage
        name={logoSrc}
        alt={label}
        width={50}
        height={50}
        className={styles.icon}
      />
    </button>
  );
}
