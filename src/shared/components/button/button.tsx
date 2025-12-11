'use client';

import React from 'react';
import Image from 'next/image';

import star from '@public/whiteStar.svg';

import styles from './button.module.scss';

type ButtonContentType = string | React.ReactNode;

interface ButtonProps {
  text: ButtonContentType;
  starred?: boolean;
  className?: string;
  disabled?: boolean;
  type?: 'submit' | 'reset' | 'button';
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  narrow?: boolean;
}

export default function Button({
  text,
  starred = false,
  onClick,
  className,
  type,
  disabled,
  narrow = false,
}: ButtonProps) {
  return (
    <>
      {starred ? (
        <button
          disabled={disabled}
          type={type}
          className={`${styles.starred} ${className}`}
          onClick={onClick}
        >
          {starred && <Image src={star} alt="" />}
          {text}
          {starred && <Image src={star} alt="" />}
        </button>
      ) : (
        <button
          disabled={disabled}
          type={type}
          className={
            narrow
              ? `${styles.narrow} ${className}`
              : `${styles.normal} ${className}`
          }
          onClick={onClick}
        >
          {text}
        </button>
      )}
    </>
  );
}
