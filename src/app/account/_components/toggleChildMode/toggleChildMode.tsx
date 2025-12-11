'use client';

import React, { useContext, useState } from 'react';

import { ChildModeContext } from '@/contexts/childMode';

import ChildModePopup from '@/app/account/_components/childModePopup/childModePopup';

import ChildModeCreatePopup from '../childModeCreatePopup/childModeCreatePopup';

import styles from './toggleChildMode.module.scss';

export default function ToggleChildMode() {
  const [modalPurpose, setModalPurpose] = useState<
    'turnModeOn' | 'turnModeOff' | 'childCheck' | null
  >(null);
  const [showChildModeCreate, setShowChildModeCreate] = useState(false);
  const [showChildModePopup, setShowChildModePopup] = useState(false);
  const { childMode, setChildMode } = useContext(ChildModeContext)!;

  const handleClick = () => {
    if (
      localStorage.getItem('childModePassword') &&
      localStorage.getItem('childMode') === 'false'
    ) {
      setShowChildModePopup(true);
      setModalPurpose('turnModeOn');
    } else if (localStorage.getItem('childMode') === 'true') {
      setShowChildModePopup(true);
      setModalPurpose('turnModeOff');
    } else {
      setShowChildModeCreate(true);
    }
  };

  return (
    <div>
      <label className={styles.label} htmlFor="kidsmode-toggle">
        Детский режим
      </label>
      <div className={styles.wrap}>
        <div className={childMode ? styles.toggle_blocked : styles.toggle}>
          <input
            type="checkbox"
            id="kidsmode-toggle"
            onChange={() => handleClick()}
            checked={childMode}
          />
          <span></span>
        </div>
        <p className={styles.text}>{childMode ? 'Включен' : 'Выключен'}</p>
        {showChildModeCreate && (
          <ChildModeCreatePopup
            showModal={setShowChildModeCreate}
            setChildMode={setChildMode}
          />
        )}
        {showChildModePopup && (
          <ChildModePopup
            // TODO Обязательно пофиксить
            // @ts-ignore
            setChildMode={setChildMode}
            showModal={setShowChildModePopup}
            purpose={modalPurpose}
          />
        )}
      </div>
    </div>
  );
}
