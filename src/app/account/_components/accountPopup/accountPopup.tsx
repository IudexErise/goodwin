'use client';

import React, {
  Dispatch,
  SetStateAction,
  useContext,
  useEffect,
  useState,
} from 'react';
import ModalSkeleton from '@/shared/components/modalSkeleton/modalSkeleton';
import ChildModePopup from '@/app/account/_components/childModePopup/childModePopup';

import { AccountContext } from '@/contexts/account/context';
import { AccountActionTypes } from '@/contexts/account/types';

import styles from './accountPopup.module.scss';
import PopupForm from '../popupForm/popupForm';
import { updateAccountName } from '@/app/_actions/account/updateAccountName';
import { NAME_REGEX } from '../../_lib/constants';

interface AccountPopupProps {
  popupTitle: string;
  buttonText: string;
  className?: string;
  formClassName?: string;
  children?: React.ReactNode;
  showEdit?: boolean;
  setShowEdit?: Dispatch<SetStateAction<boolean>>;
  showError: boolean;
  setShowError: Dispatch<SetStateAction<boolean>>;
  dispatch?: any;
}

export default function AccountPopup(props: AccountPopupProps) {
  const {
    className,
    children,
    popupTitle,
    buttonText,
    formClassName,
    showEdit,
    setShowEdit,
    showError,
    setShowError,
  } = props;

  const [isOpen, setIsOpen] = useState(false);
  const [showCheck, setShowCheck] = useState(false);

  const { userName, setUserName, dispatch } = useContext(AccountContext);

  const handleSubmit = () => {
    if (popupTitle === 'Изменение имя профиля') {
      if (userName && NAME_REGEX.test(userName)) {
        setIsOpen(false);
        updateAccountName(userName);

        let newData = JSON.parse(localStorage.getItem('user') || '{}');
        newData.name = userName;

        localStorage.setItem('user', JSON.stringify(newData));

        dispatch?.({
          type: AccountActionTypes.SET_USER,
          payload: {
            user: JSON.parse(localStorage.getItem('user') || '{}'),
          },
        });

        setUserName?.('');
      } else {
        setShowError(true);
      }
    }
  };

  /*   const handleClose = () => {
    if (popupTitle === 'Изменение имя профиля') {
      setUserName('');
    }
    setIsOpen(false);
  }; */

  const handleClick = () => {
    setIsOpen(true);
    setShowCheck(true);
  };

  useEffect(() => {
    const handleKeyboard = (event: any) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      } else if (event.key === 'Enter') {
        handleSubmit();
      }
    };

    window.addEventListener('keydown', handleKeyboard);

    return () => {
      window.removeEventListener('keydown', handleKeyboard);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (showEdit) {
      setShowCheck(true);
    }
  }, [showEdit]);

  useEffect(() => {
    if ((showCheck === false || isOpen === false) && setShowEdit) {
      setShowEdit(false);
    }
  });

  return (
    <>
      <button className={`${styles.button} ${className}`} onClick={handleClick}>
        <svg fill="none">
          <path
            d="M19.6238 0.320788C19.4209 0.115391 19.1458
            0 18.8589 0C18.572 0 18.2969 0.115391 18.0941 
            0.320788L9.10141 9.42628C8.9504 9.57917 8.84748
            9.77391 8.8056 9.98594L8.04075 13.8582C7.96982 14.2173 
            8.08082 14.5885 8.33655 14.8474C8.59229 15.1064 8.9589 
            15.2188 9.31354 15.1469L13.1378 14.3725C13.3472 14.3301 
            13.5395 14.2259 13.6905 14.073L22.6832 4.96749C23.1056 
            4.53977 23.1056 3.84631 22.6832 3.41859L19.6238 
            0.320788ZM10.8627 10.7407L18.8589 2.64414L20.3886 
            4.19304L12.3924 12.2896L10.4803 12.6768L10.8627 
            10.7407ZM2.16333 4.38095C2.16333 3.77607 2.64761 3.28571 
            3.245 3.28571H10.8167C11.4141 3.28571 11.8983 2.79536 
            11.8983 2.19048C11.8983 1.58559 11.4141 1.09524 10.8167 
            1.09524H3.245C1.45284 1.09524 0 2.5663 0 4.38095V19.7143C0 
            21.5289 1.45284 23 3.245 23H18.3883C20.1805 23 21.6333 
            21.5289 21.6333 19.7143V12.0476C21.6333 11.4427 21.1491 
            10.9524 20.5517 10.9524C19.9543 10.9524 19.47 11.4427 
            19.47 12.0476V19.7143C19.47 20.3192 18.9857 20.8095 18.3883 
            20.8095H3.245C2.64761 20.8095 2.16333 20.3192 2.16333 
            19.7143V4.38095Z"
          />
        </svg>
      </button>
      {isOpen && (
        <ModalSkeleton
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          className={styles.modal}
        >
          {showCheck ? (
            <ChildModePopup
              showModal={setShowCheck}
              preventedOnClick={() => setIsOpen(true)}
            />
          ) : (
            <PopupForm
              className={formClassName}
              buttonText={buttonText}
              title={popupTitle}
              onSubmit={() => handleSubmit()}
              showError={showError}
            >
              {children}
            </PopupForm>
          )}
        </ModalSkeleton>
      )}
    </>
  );
}
