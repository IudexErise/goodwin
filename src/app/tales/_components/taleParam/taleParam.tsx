'use client';

import React from 'react';
import Image from 'next/image';

import { TaleParamProps } from './_lib/types';

import styles from './taleParam.module.scss';

export default function TaleParam(props: TaleParamProps) {
  const { name, className, label, imgSrc, checked, onChange } = props;

  return (
    <div className={`${styles.card} ${className}`}>
      <div className={`${styles.card__radio}`}>
        <input
          name={name}
          type="radio"
          id={label}
          value={label}
          checked={checked}
          onChange={onChange}
        />
        <Image src={imgSrc} alt={label} width={208} height={208} />
      </div>
      <label htmlFor={label}>{label}</label>
    </div>
  );
}
