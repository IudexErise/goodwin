'use client';

import { useContext, useState } from 'react';

// import Image from 'next/image';

// import authYandex from '@public/authYandex.svg';
// import authGoogle from '@public/authGoogle.svg';
// import authVk from '@public/authVk.svg';

import Input from '@/shared/components/input/input';

import { AccountContext } from '@/contexts/account/context';
import { useTooltipContext } from '@/contexts/tooltips';

import AccountPopup from '../accountPopup/accountPopup';
import ExitModal from '../exitModal/exitModal';

import styles from './accountSettings.module.scss';

interface AccountSettingsProps {
  email: string;
  name: string;
  provider: string;
}

export default function AccountSettings(props: AccountSettingsProps) {
  const { email, provider, name } = props;

  const [showEdit, setShowEdit] = useState(false);
  const [showNameError, setShowNameError] = useState(false);

  const { account, userName, setUserName } = useContext(AccountContext);
  const { currentTooltip, isAnimationComplete } = useTooltipContext();

  const handleProfileChange = (value: string) => {
    setShowNameError(false);
    setUserName?.(value);
  };

  return (
    <div className={styles.settings}>
      <Input
        type="email"
        value={provider === 'vk' ? name : email}
        label="Почта"
        id="email-readOnly"
        name="email"
        className={styles.input}
        readOnly={true}
      >
        {/*         {provider === 'google' && (
          <Image
            src={authGoogle}
            alt=""
            className={styles.authService}
            title={provider}
          />
        )}
        {provider === 'yandex' && (
          <Image
            src={authYandex}
            alt=""
            className={styles.authService}
            title={provider}
          />
        )}
        {provider === 'vk' && (
          <Image
            src={authVk}
            alt=""
            className={styles.authService}
            title={provider}
          />
        )} */}
        {/* <AccountPopup
          formClassName={styles.form__settings}
          className={styles.button_profilesettings}
          popupTitle='Изменение почты'
          buttonText='Сохранить изменения'
        >
          <Input
            className={styles.popup__input}
            type='email'
            placeholder='Новая почта'
            readOnly={false}
            id='email'
            name='email'
          />
          <Input
            className={styles.popup__input}
            type='password'
            placeholder='Пароль для подтверждения'
            readOnly={false}
            id='password' name='password'>
          </Input>
        </AccountPopup> */}
      </Input>
      <Input
        type="text"
        value={account?.user?.name || ''}
        label="Профиль"
        id="profile-readOnly"
        name="profile"
        className={`${styles.input}  ${
          !isAnimationComplete && currentTooltip === 0
            ? styles.input_active
            : ''
        } `}
        readOnly={true}
        onClick={() => setShowEdit(true)}
      >
        <AccountPopup
          formClassName={styles.form__settings}
          className={styles.button_profilesettings}
          popupTitle="Изменение имя профиля"
          buttonText="Сохранить изменения"
          showEdit={showEdit}
          setShowEdit={setShowEdit}
          showError={showNameError}
          setShowError={setShowNameError}
        >
          <p className={styles.text}>
            от 2 до 20 символов, можно использовать только латинские буквы,
            цифры, дефис и нижнее подчеркивание
          </p>
          <Input
            className={`${styles.popup__input}`}
            type="text"
            placeholder="Придумайте имя профиля"
            readOnly={false}
            id="profile"
            name="profile"
            value={userName}
            onChange={handleProfileChange}
          />
        </AccountPopup>
      </Input>
      <p className={styles.notice}>
        Имя профиля будет видно другим пользователям при публикации ваших сказок
      </p>
      {/*       <Input
        type='password'
        value={password}
        label='Пароль'
        id='password-readOnly'
        name='password'
        className={childMode ? styles.input_blocked : styles.input}
        readOnly={true}>
        <AccountPopup
          formClassName={styles.form__settings}
          className={childMode ? styles.button_profilesettings_blocked : styles.button_profilesettings}
          popupTitle='Изменение пароля'
          buttonText='Сохранить изменения'
        >
          <Input
            className={styles.popup__input}
            type='password'
            placeholder='Старый пароль'
            readOnly={false}
            id='password-old'
            name='password'
            showValueButton={true}
          >
          </Input>
          <Input
            className={styles.popup__input}
            type='password'
            placeholder='Новый пароль'
            readOnly={false}
            id='password-new'
            name='password'
            showValueButton={true}
          >
          </Input>
          <Input
            className={styles.popup__input}
            type='password'
            placeholder='Повторите новый пароль'
            readOnly={false}
            id='password-new-repeat'
            name='password'
            showValueButton={true}
          >
          </Input>
        </AccountPopup>
      </Input> */}
      {/* <ToggleChildMode /> */}
      <ExitModal />
    </div>
  );
}
