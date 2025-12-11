"use client"
import React from 'react';
import styles from './talesHistoryItemTag.module.scss';

interface TalesHistoryItemTagProps {
  tag: string,
  value: string,
}

export default function TalesHistoryItemTag({ tag, value }: TalesHistoryItemTagProps) {

  return (
    <div className={styles.tagContainer}>
      <span className={styles.tag}>{tag}</span>
      <span className={styles.value}>{value}</span>
    </div>
  )
}
