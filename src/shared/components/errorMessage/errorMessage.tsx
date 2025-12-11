'use client';

import Image from 'next/image';

import error from '@public/error.svg';

import styles from './errorMessage.module.scss';

type ErrorMessageProps = {
  errorText: string;
  className?: string;
};

export default function ErrorMessage({
  errorText,
  className,
}: ErrorMessageProps) {
  return (
    <div className={`${styles.container} ${className}`}>
      <Image alt="" src={error} priority={true} />
      <var className={styles.textContainer}>{errorText}</var>
    </div>
  );
}
