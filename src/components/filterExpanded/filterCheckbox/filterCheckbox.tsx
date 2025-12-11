'use client';

import React, { useEffect, useState } from 'react';

import styles from './filterCheckbox.module.scss';

interface FilterCheckboxProps {
  className?: string;
  label: string;

  // TODO Нужно будет пофиксить ESLint в этом моменте
  // eslint-disable-next-line no-unused-vars
  onClick: (selected: string) => void;

  selectedOptions: string[];
}

export default function FilterCheckbox({
  className,
  label,
  onClick,
  selectedOptions,
}: FilterCheckboxProps) {
  const [checked, setChecked] = useState(false);

  const handleClick = () => {
    onClick(label);
  };

  useEffect(() => {
    if (selectedOptions.includes(label)) {
      setChecked(true);
    } else {
      setChecked(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedOptions]);

  return (
    <>
      <div
        className={`${styles.checkbox} ${className}`}
        onClick={() => handleClick()}
      >
        {checked ? (
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M9 11L12 14L22 4"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M21 12V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H16"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        ) : (
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect
              x="3"
              y="3"
              width="18"
              height="18"
              rx="2"
              stroke="currentColor"
              strokeWidth="2"
            />
          </svg>
        )}
        <label className={styles.label}>{label}</label>
      </div>
    </>
  );
}
