'use client';

import React from 'react';

import styles from './itemTag.module.scss';

interface ItemTagProps {
  tag: string;
  value: string;
}

export default function TalesHistoryItemTag(props: ItemTagProps) {
  const { tag, value } = props;

  return (
    <div className={styles.tagContainer}>
      <span className={styles.tag}>{tag}</span>
      <span className={styles.value}>{value}</span>
    </div>
  );
}
