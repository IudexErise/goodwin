'use client';

import React, { useEffect, useState } from 'react';

import styles from './filterRadio.module.scss';

interface FilterRadioProps {
  className?: string;
  label: string;
  actionValue: string;

  // TODO Нужно будет пофиксить ESLint в этом моменте
  // eslint-disable-next-line no-unused-vars
  onClick: (selected: string) => void;

  selectedOption: string;
}

export default function FilterRadio({
  className,
  label,
  actionValue,
  onClick,
  selectedOption,
}: FilterRadioProps) {
  const [checked, setChecked] = useState(false);

  const handleClick = () => {
    onClick(actionValue);
  };

  useEffect(() => {
    if (selectedOption === actionValue) {
      setChecked(true);
    } else {
      setChecked(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedOption]);

  return (
    <div>
      <div
        className={`${className} ${styles.radio}`}
        onClick={() => handleClick()}
      >
        <div className={styles.radioSvg}>
          {checked ? (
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
                rx="9"
                stroke="black"
                strokeWidth="2"
              />
              <rect x="6" y="6" width="12" height="12" rx="6" fill="black" />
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
                rx="9"
                stroke="black"
                strokeWidth="2"
              />
            </svg>
          )}
        </div>
        <div className={styles.radioSvg__mobile}>
          {checked ? (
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
                rx="9"
                stroke="white"
                strokeWidth="2"
              />
              <rect x="6" y="6" width="12" height="12" rx="6" fill="white" />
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
                rx="9"
                stroke="white"
                strokeWidth="2"
              />
            </svg>
          )}
        </div>
        <label className={styles.label}>{label}</label>
      </div>
    </div>
  );
}
