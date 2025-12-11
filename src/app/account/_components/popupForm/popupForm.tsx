'use client';

import React, { FormEvent } from 'react';

import Button from '@/shared/components/button/button';
import ErrorMessage from '@/shared/components/errorMessage/errorMessage';

import styles from './popupForm.module.scss';

interface PopupFormProps {
  title?: string;
  className?: string;
  buttonText: string;
  children: React.ReactNode | React.ReactNode[];
  onSubmit: () => void;
  showError?: boolean;
}

export default function PopupForm(props: PopupFormProps) {
  const { title, className, onSubmit, children, buttonText, showError } = props;

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    onSubmit();
  };
  return (
    <form className={`${styles.form} ${className}`}>
      <h3 className={styles.form__title}>{title}</h3>
      {children}
      <Button
        className={styles.form__button}
        text={buttonText}
        starred={false}
        type="submit"
        onClick={(e) => handleSubmit(e)}
        disabled={showError}
      />
      {showError && (
        <ErrorMessage
          errorText="имя не соответствует критериям"
          className={styles.error}
        />
      )}
    </form>
  );
}
