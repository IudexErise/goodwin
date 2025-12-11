'use client';

import React, { Dispatch, SetStateAction } from 'react';

import PaginationButton from '../paginationButton/paginationButton';

import styles from './paginationBar.module.scss';

interface PaginationBarProps {
  currentPage: number;
  setCurrentPage: Dispatch<SetStateAction<number>>;
}

export default function PaginationBar({
  currentPage,
  setCurrentPage,
}: PaginationBarProps) {
  return (
    <div className={styles.pagination}>
      <PaginationButton
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        additionalStep="-1"
      />
      <PaginationButton
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        additionalStep={0}
      />
      <PaginationButton
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        additionalStep={1}
      />
      <PaginationButton
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        additionalStep={2}
      />
      <svg
        width="40"
        height="48"
        viewBox="0 0 40 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M9.608 30.368C9.608 29.76 9.824 29.24 10.256 28.808C10.688 28.376 11.224 28.16 11.864 28.16C12.536 28.16 13.08 28.376 13.496 28.808C13.912 29.24 14.12 29.76 14.12 30.368C14.12 30.976 13.912 31.496 13.496 31.928C13.08 32.36 12.536 32.576 11.864 32.576C11.224 32.576 10.688 32.36 10.256 31.928C9.824 31.496 9.608 30.976 9.608 30.368ZM17.3424 30.368C17.3424 29.76 17.5584 29.24 17.9904 28.808C18.4224 28.376 18.9584 28.16 19.5984 28.16C20.2704 28.16 20.8144 28.376 21.2304 28.808C21.6464 29.24 21.8544 29.76 21.8544 30.368C21.8544 30.976 21.6464 31.496 21.2304 31.928C20.8144 32.36 20.2704 32.576 19.5984 32.576C18.9584 32.576 18.4224 32.36 17.9904 31.928C17.5584 31.496 17.3424 30.976 17.3424 30.368ZM25.0768 30.368C25.0768 29.76 25.2928 29.24 25.7248 28.808C26.1568 28.376 26.6928 28.16 27.3328 28.16C28.0048 28.16 28.5488 28.376 28.9648 28.808C29.3808 29.24 29.5888 29.76 29.5888 30.368C29.5888 30.976 29.3808 31.496 28.9648 31.928C28.5488 32.36 28.0048 32.576 27.3328 32.576C26.6928 32.576 26.1568 32.36 25.7248 31.928C25.2928 31.496 25.0768 30.976 25.0768 30.368Z"
          fill="white"
        />
      </svg>
      <PaginationButton
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        additionalStep={7}
      />
      <PaginationButton
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        additionalStep="+1"
      />
    </div>
  );
}
