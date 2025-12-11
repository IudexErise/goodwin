'use client';

import { useRouter } from 'next/navigation';
import { useCallback, useContext, useState } from 'react';

import Button from '@/shared/components/button/button';
import ModalSkeleton from '@/shared/components/modalSkeleton/modalSkeleton';
import ChildModePopup from '@/app/account/_components/childModePopup/childModePopup';

import { AppwriteAccount } from '@/lib/appwrite/appwrite';

import { AccountContext } from '@/contexts/account/context';
import { AccountActionTypes } from '@/contexts/account/types';

import styles from './exitModal.module.scss';

export default function ExitModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [showCheck, setShowCheck] = useState(false);

  const router = useRouter();

  const { account, dispatch } = useContext(AccountContext);
  const { session } = account || {};

  const handleLogOut = useCallback(async () => {
    if (session?.$id) {
      // TODO Обязательно добавить обработку ошибок
      await AppwriteAccount.deleteSession(session?.$id);
    }

    dispatch?.({
      type: AccountActionTypes.CLEAR,
      payload: null,
    });

    router.push('/');
  }, [dispatch, router, session?.$id]);

  const handleExit = () => {
    setIsOpen(true);
    setShowCheck(true);
  };

  return (
    <>
      <Button
        className={styles.button}
        text="Выйти из аккаунта"
        starred={false}
        onClick={handleExit}
        narrow={true}
      />
      {isOpen && (
        <ModalSkeleton
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          className={styles.modal}
          openBottomPosition="20%"
        >
          {showCheck ? (
            <ChildModePopup
              showModal={setShowCheck}
              preventedOnClick={() => setIsOpen(true)}
            />
          ) : (
            <>
              <h3 className={styles.modal__title}>Выход из аккаунта</h3>
              <p className={styles.modal__text}>
                Для повторной авторизации потребуется вновь указать данные для
                входа
              </p>
              <p className={`${styles.modal__text} ${styles.modal__text_bold}`}>
                Выйти?
              </p>
              <div className={styles.modal__buttons}>
                <button
                  className={`${styles.modal__button}`}
                  onClick={() => handleLogOut()}
                >
                  Да, выйти
                </button>
                <button
                  className={`${styles.modal__button} ${styles.modal__button_bold}`}
                  onClick={() => setIsOpen(false)}
                >
                  Нет, остаться
                </button>
              </div>
            </>
          )}
        </ModalSkeleton>
      )}
    </>
  );
}
