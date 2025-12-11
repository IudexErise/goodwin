'use client';

import React from 'react';
import Image from 'next/image';

import hide from '@public/hide.svg';
import show from '@public/show.svg';

import styles from './showValueButton.module.scss';

interface ShowValueButtonProps {
  showPassword: boolean;
  setShowPassword: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function ShowValueButton(props: ShowValueButtonProps) {
  const { showPassword, setShowPassword } = props;

  return (
    <button
      onClick={() => setShowPassword(!showPassword)}
      className={styles.button}
      type="button"
    >
      {showPassword ? <Image src={show} alt="" /> : <Image src={hide} alt="" />}
    </button>
  );
}
