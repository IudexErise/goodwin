'use client';

import React, { Dispatch, SetStateAction, useEffect, useState } from 'react';

import Input from '@/shared/components/input/input';
import Button from '@/shared/components/button/button';

import styles from './childModeCreatePopup.module.scss';

interface ChildModeCreatePopupProps {
  showModal: Dispatch<SetStateAction<boolean>>;
  setChildMode: Dispatch<SetStateAction<boolean>>;
}

export default function ChildModeCreatePopup(props: ChildModeCreatePopupProps) {
  const { showModal, setChildMode } = props;
  const [validPasswords, setValidPasswords] = useState(false);
  const [childModePassword, setChildModePassword] = useState({
    value: '',
    repeatValue: '',
  });
  const [accountPassword, setAccountPassword] = useState('');

  const handleClick = () => {
    showModal(false);
    setChildMode(true);
    localStorage.setItem('childMode', 'true');
    localStorage.setItem('childModePassword', childModePassword.value);
  };

  useEffect(() => {
    if (
      childModePassword.value === childModePassword.repeatValue &&
      childModePassword.value !== '' &&
      childModePassword.value.length === 4
    ) {
      setValidPasswords(true);
    } else {
      setValidPasswords(false);
    }
  }, [childModePassword.value, childModePassword.repeatValue]);

  return (
    <div className={styles.wrapper}>
      <div className={styles.container}>
        <button
          className={styles.buttonClose}
          onClick={() => showModal(false)}
        />
        <h2>Детский режим</h2>
        <p>
          Настройте детский режим, чтобы ваш ребёнок мог использовать «Гудвина»
          самостоятельно. Пароль из 4-x цифр будет запрашиваться сервисом для
          изменения настроек аккаунта (кроме аватара профиля)
        </p>
        <Input
          id="newPassword"
          type="password"
          name="newPassword"
          readOnly={false}
          showValueButton={true}
          className={styles.input}
          placeholder="Придумайте пароль"
          value={childModePassword.value}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setChildModePassword({
              ...childModePassword,
              value: e.target.value,
            })
          }
          maxLength={4}
        />
        <Input
          id="repeatPassword"
          type="password"
          name="repeatPassword"
          readOnly={false}
          showValueButton={true}
          className={styles.input}
          placeholder="Повторите пароль"
          value={childModePassword.repeatValue}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setChildModePassword({
              ...childModePassword,
              repeatValue: e.target.value,
            })
          }
          maxLength={4}
        />
        <Input
          id="accountPassword"
          type="password"
          name="accountPassword"
          readOnly={false}
          showValueButton={true}
          className={styles.input}
          placeholder="Введите пароль от аккаунта"
          value={accountPassword}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setAccountPassword(e.target.value)
          }
        />
        <Button
          text="Подтвердить"
          starred={false}
          onClick={() => handleClick()}
          className={styles.button}
          disabled={!validPasswords}
        />
      </div>
    </div>
  );
}
