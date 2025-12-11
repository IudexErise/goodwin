'use client';

import Image from 'next/image';

import image from '@public/emptySearch.png';

import styles from './emptySearch.module.scss';

export default function EmptySearch() {
  return (
    <div className={styles.containerEmpty}>
      <p className={styles.text}>
        Ничего не нашлось, но не стоит расстриваться
      </p>
      <p className={styles.text}>Возможно, самое время создать новую сказку?</p>
      <Image
        src={image}
        alt=""
        width={997}
        height={746}
        className={styles.image}
      />
    </div>
  );
}
