'use client';

import React, {
  Dispatch,
  SetStateAction,
  // useContext,
  useEffect,
  useState,
} from 'react';
import Image from 'next/image';

// import { AccountContext } from '@/contexts/account/context';

import remove from '@public/delete.svg';

import { NewProfileType } from '../../_lib/types';

import styles from './kidProfile.module.scss';

type KidProfileProps = {
  id: number;
  name: string;
  age: number;
  onDelete: () => void;
  profiles: NewProfileType[];
  setProfiles: Dispatch<SetStateAction<NewProfileType[]>>;
};

export default function KidProfile({
  id,
  age,
  name,
  onDelete,
  profiles,
  setProfiles,
}: KidProfileProps) {
  const [kidName, setKidName] = useState(name);
  const [kidAge, setKidAge] = useState(age);

  // const [current, setCurrent] = useState(false);
  const current = false;

  // const { account } = useContext(AccountContext)!;

  useEffect(() => {
    let newArray = [...profiles];
    newArray[id] = { name: kidName, age: kidAge };
    setProfiles(newArray);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [kidAge, kidName]);

  // useEffect(() => {
  //   if (selectedProfile?.age === age) {
  //     setCurrent(true);
  //   } else {
  //     setCurrent(false);
  //   }
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [selectedProfile]);

  return (
    <li
      className={
        current ? `${styles.profile} ${styles.current}` : ` ${styles.profile}`
      }
    >
      <h4
        className={styles.profile__title}
        // onClick={() =>
        //   setSelectedProfile({ id: id.toString(), age: age, name: name })
        // }
      >
        Профиль {id + 1}
      </h4>
      <input
        className={`${styles.profile__input} ${styles.profile__input_name}`}
        type="text"
        placeholder="Введите имя ребенка"
        name="kid-name"
        value={kidName}
        onChange={(e) => setKidName(e.target.value)}
      />
      <input
        className={`${styles.profile__input}  ${styles.profile__input_age}`}
        type="number"
        name="kid-age"
        placeholder="Возраст"
        value={kidAge}
        onChange={(e) => setKidAge(Number(e.target.value))}
      />
      <label className={`${styles.profile__label}`}>года/лет</label>
      <button className={styles.profile_remove} onClick={onDelete}>
        <Image src={remove} alt="" />
      </button>
    </li>
  );
}
