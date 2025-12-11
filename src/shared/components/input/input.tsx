'use client';

import React, { useEffect, useState } from 'react';

import ShowValueButton from './_components/showValueButton/showValueButton';

import styles from './input.module.scss';

interface InputProps {
  value?: string | number;
  label?: string;
  id: string;
  type: string;
  name: string;
  className?: string;
  placeholder?: string;
  readOnly?: boolean;
  children?: React.ReactNode;
  events?: {
    blur?: (/* event: Event */) => void;
    focus?: (/* event: Event */) => void;
    change?: (/* event: React.ChangeEvent<HTMLInputElement> */) => string;
  };
  onChange?: any;
  showValueButton?: boolean;
  maxLength?: number;
  onClick?: any;
}

export default function Input(props: InputProps) {
  const {
    value,
    label,
    id,
    type,
    name,
    className,
    placeholder,
    onChange,
    readOnly,
    children,
    showValueButton,
    maxLength,
    onClick,
  } = props;

  const [inputType, setInputType] = useState<string>(type);
  const [showPassword, setShowPassword] = useState<boolean>(false);

  useEffect(() => {
    if (showPassword) {
      setInputType('text');
    } else {
      setInputType(type);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showPassword]);

  return (
    <div className={`${styles.wrap} ${className}`}>
      <label className={`${styles.label}`} htmlFor={id}>
        {label}
      </label>
      {children}
      {!showValueButton ? (
        <input
          id={id}
          type={inputType}
          readOnly={readOnly}
          value={value}
          placeholder={placeholder}
          name={name}
          className={`${styles.input}`}
          onChange={(e) => onChange(e.target.value)}
          maxLength={maxLength}
          onClick={onClick}
        />
      ) : (
        <div className={styles.password}>
          <input
            id={id}
            type={inputType}
            readOnly={readOnly}
            value={value}
            placeholder={placeholder}
            name={name}
            className={`${styles.input}`}
            onChange={(e) => onChange(e.target.value)}
            maxLength={maxLength}
            onClick={onClick}
          />
          <ShowValueButton
            showPassword={showPassword}
            setShowPassword={setShowPassword}
          />
        </div>
      )}
    </div>
  );
}
