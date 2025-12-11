'use client';

import { Dispatch, SetStateAction } from 'react';

import styles from './paginationButton.module.scss';

interface PaginationButtonProps {
  currentPage: number;
  setCurrentPage: Dispatch<SetStateAction<number>>;
  additionalStep: number | '-1' | '+1';
}

export default function PaginationButton({
  currentPage,
  setCurrentPage,
  additionalStep,
}: PaginationButtonProps) {
  return (
    <>
      {additionalStep === '-1' && (
        <button
          className={styles.button}
          onClick={() => setCurrentPage(currentPage - 1)}
          disabled={currentPage === 1}
        >
          <svg
            width="10"
            height="18"
            viewBox="0 0 10 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M9.63388 0.376577C9.14573 -0.125526 8.35427 -0.125526 7.86612 0.376577L0.366118 8.09086C-0.122038 8.59296 -0.122038 9.40703 0.366118 9.90914L7.86612 17.6234C8.35427 18.1255 9.14573 18.1255 9.63388 17.6234C10.122 17.1213 10.122 16.3073 9.63388 15.8051L3.01777 9L9.63388 2.19485C10.122 1.69275 10.122 0.87868 9.63388 0.376577Z"
              fill="white"
            />
          </svg>
        </button>
      )}
      {additionalStep === '+1' && (
        <button
          className={styles.button}
          onClick={() => setCurrentPage(currentPage + 1)}
        >
          <svg
            width="10"
            height="18"
            viewBox="0 0 10 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0.366116 17.6234C0.854272 18.1255 1.64573 18.1255 2.13388 17.6234L9.63388 9.90914C10.122 9.40704 10.122 8.59297 9.63388 8.09086L2.13388 0.376578C1.64573 -0.125526 0.854273 -0.125526 0.366118 0.376577C-0.122037 0.878679 -0.122037 1.69275 0.366118 2.19485L6.98223 9L0.366117 15.8051C-0.122039 16.3073 -0.122039 17.1213 0.366116 17.6234Z"
              fill="white"
            />
          </svg>
        </button>
      )}
      {additionalStep !== '+1' && additionalStep !== '-1' && (
        <button
          className={
            currentPage + additionalStep === currentPage
              ? styles.buttonActive
              : styles.button
          }
          onClick={() => setCurrentPage(currentPage + additionalStep)}
        >
          {currentPage + additionalStep}
        </button>
      )}
    </>
  );
}
