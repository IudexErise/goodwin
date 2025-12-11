'use client';

import React, { useState } from 'react';

import styles from './buttonBookmark.module.scss';

interface ButtonBookmarkProps {
  onClick: () => void;
}

export default function ButtonBookmark({ onClick }: ButtonBookmarkProps) {
  const [bookmarked, setBookmarked] = useState(false);

  const handleClick = () => {
    onClick();
    setBookmarked(!bookmarked);
  };

  return (
    <button
      className={bookmarked ? styles.buttonBookmarked : styles.button}
      onClick={() => handleClick()}
    >
      {bookmarked ? (
        <svg
          width="16"
          height="20"
          viewBox="0 0 16 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M16 17.9555C16 19.6117 14.1021 20.5502 12.7859 19.5448L9.21408 16.8163C8.4973 16.2688 7.5027 16.2688 6.78592 16.8163L3.21408 19.5448C1.89792 20.5502 0 19.6117 0 17.9555V2.44444C0 1.79614 0.240816 1.17438 0.66947 0.715961C1.09812 0.257539 1.67951 0 2.28571 0H13.7143C14.3205 0 14.9019 0.257539 15.3305 0.715961C15.7592 1.17438 16 1.79614 16 2.44444V17.9555Z"
            fill="#2362F5"
          />
          <path
            d="M16 17.9555C16 19.6117 14.1021 20.5502 12.7859 19.5448L9.21408 16.8163C8.4973 16.2688 7.5027 16.2688 6.78592 16.8163L3.21408 19.5448C1.89792 20.5502 0 19.6117 0 17.9555V2.44444C0 1.79614 0.240816 1.17438 0.66947 0.715961C1.09812 0.257539 1.67951 0 2.28571 0H13.7143C14.3205 0 14.9019 0.257539 15.3305 0.715961C15.7592 1.17438 16 1.79614 16 2.44444V17.9555Z"
            fill="url(#paint0_radial_6859_10938)"
            fillOpacity="0.1"
          />
          <defs>
            <radialGradient
              id="paint0_radial_6859_10938"
              cx="0"
              cy="0"
              r="1"
              gradientUnits="userSpaceOnUse"
              gradientTransform="translate(8 11) rotate(90) scale(11 8)"
            >
              <stop stopColor="#FAFE26" />
              <stop offset="1" stopColor="#1B03AE" />
            </radialGradient>
          </defs>
        </svg>
      ) : (
        <svg
          width="18"
          height="22"
          viewBox="0 0 18 22"
          fill="currentColor"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M17 18.9555C17 20.6117 15.1021 21.5502 13.7859 20.5448L10.2141 17.8163C9.4973 17.2688 8.5027 17.2688 7.78592 17.8163L4.21408 20.5448C2.89792 21.5502 1 20.6117 1 18.9555V3.44444C1 2.79614 1.24082 2.17438 1.66947 1.71596C2.09812 1.25754 2.67951 1 3.28571 1H14.7143C15.3205 1 15.9019 1.25754 16.3305 1.71596C16.7592 2.17438 17 2.79614 17 3.44444V18.9555Z"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </button>
  );
}
