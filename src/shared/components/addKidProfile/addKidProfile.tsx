'use client';

import React, { /* useContext, */ useEffect, useState } from 'react';
import Image from 'next/image';

import add from '@public/add.svg';

// import { AccountContext } from '@/contexts/account/context';

import KidProfile from './_components/kidProfile/kidProfile';

import { NewProfileType } from './_lib/types';

import styles from './addKidProfile.module.scss';

// TODO Пока нигде не используется. Актуально или нет?
export default function AddKidProfile() {
  const [profiles, setProfiles] = useState<NewProfileType[]>([]);

  // const { account } = useContext(AccountContext);

  const addNewProfile = (name: string, age: number) => {
    let newProfile = {
      name,
      age,
    };
    setProfiles([...profiles, newProfile]);
  };

  const deleteProfile = (index: number) => {
    let newArray = [...profiles];
    newArray.splice(index, 1);

    setProfiles([]);

    setTimeout(() => {
      setProfiles(newArray);
    }, 1);

    // TODO Обязательно пофиксить!
    // @ts-ignore
    // if (userProfile?.id === index.toString()) {
    // setUserProfile(null);
    // localStorage.removeItem("userProfile");
    // }
  };

  useEffect(() => {
    const localData = JSON.parse(localStorage.getItem('childrenProfiles')!);

    if (localData === null) {
      setProfiles([{ name: '', age: 0 }]);
    } else {
      setProfiles(localData);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('childrenProfiles', JSON.stringify(profiles));
  }, [profiles]);

  let displayedProfiles = profiles.map((profile, key) => (
    <KidProfile
      key={key}
      id={key}
      age={profile.age}
      name={profile.name}
      onDelete={() => deleteProfile(key)}
      profiles={profiles}
      setProfiles={setProfiles}
    />
  ));

  return (
    <ul className={styles.profiles}>
      {displayedProfiles}
      <button
        className={styles.profile__add}
        onClick={() => addNewProfile('', 0)}
      >
        <Image src={add} alt="" />
        Добавить профиль
      </button>
    </ul>
  );
}
