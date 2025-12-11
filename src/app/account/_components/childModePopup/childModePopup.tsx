'use client';

import { Dispatch, SetStateAction, useEffect, useState } from 'react';

import { Equations } from '@/shared/data/Equations';

import Input from '@/shared/components/input/input';
import Button from '@/shared/components/button/button';
import ErrorMessage from '@/shared/components/errorMessage/errorMessage';

import styles from './childModePopup.module.scss';

interface ChildModePopupProps {
  className?: string;
  isSmall?: boolean;
  showModal: Dispatch<SetStateAction<boolean>>;
  preventedOnClick: () => any;
}

export default function ChildModePopup(props: ChildModePopupProps) {
  const { showModal, preventedOnClick } = props;

  const [equation, setEquation] = useState({ equation: '', answer: '' });
  const [equationAnswer, setEquationAnswer] = useState('');
  const [showError, setShowError] = useState(false);

  const handleClick = () => {
    if (equationAnswer === equation.answer) {
      preventedOnClick();
      showModal(false);
    } else {
      setShowError(true);
    }
  };

  useEffect(() => {
    const handleKeyboard = (event: any) => {
      if (event.key === 'Escape') {
        showModal(false);
      } else if (event.key === 'Enter') {
        handleClick();
      }
    };

    window.addEventListener('keydown', handleKeyboard);

    return () => {
      window.removeEventListener('keydown', handleKeyboard);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    setShowError(false);
  }, [equationAnswer]);

  useEffect(() => {
    let newEquation = Equations[Math.floor(Math.random() * Equations.length)];
    setEquation({ equation: newEquation.equation, answer: newEquation.answer });
  }, []);

  return (
    <>
      <h2 className={styles.modal__title}>Введите ответ</h2>
      <p className={styles.modal__text}>
        Чтобы перейти к действию, <br /> решите задачу
      </p>
      <span className={`${styles.modal__text} ${styles.modal__text_bold}`}>
        {equation.equation}
      </span>
      <Input
        id="answerCheck"
        type="number"
        name="answerCheck"
        readOnly={false}
        className={styles.modal__input}
        placeholder="Введите ответ"
        value={equationAnswer}
        onChange={setEquationAnswer}
      />
      <Button
        text="Подтвердить"
        starred={false}
        onClick={() => handleClick()}
        className={styles.modal__button}
        disabled={showError || !equationAnswer}
        narrow={true}
      />
      {showError && (
        <ErrorMessage
          errorText="неправильный ответ"
          className={styles.modal__error}
        />
      )}
    </>
  );
}
