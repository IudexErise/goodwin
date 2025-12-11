'use client';

import React, { useState } from 'react';

import Button from '@/shared/components/button/button';

import TalePlayer from '@/app/tales/tale/_components/talePlayer/talePlayer';
import Loader from '@/app/tales/tale/_components/loader/loader';

import styles from './getAudio.module.scss';

interface GetAudioProp {
  text: string;
}
export default function GetAudio({ text }: GetAudioProp) {
  const [isLoad, setIsLoad] = useState(false);
  const [isWaiting, setIsWaiting] = useState(false);
  const [response, setResponse] = useState<null | string>();
  const handleClick = async () => {
    setIsWaiting(true);
    try {
      const response = await fetch('api/textToSpeech', {
        method: 'POST',
        headers: {
          'Content-type': 'application/json',
        },
        body: JSON.stringify(text),
      });

      const result = await response.json();

      setIsWaiting(false);
      setResponse(result);
      setIsLoad(true);
    } catch (error) {
      setIsWaiting(false);
      setResponse(null);
      setIsLoad(false);

      alert(`Что-то пошле не так, попробуйте снова`);
      console.log(`Error: ${error}`);

      return 'Ошибка';
    }
  };
  return (
    <>
      {isLoad ? (
        <TalePlayer json={response} />
      ) : (
        <Button
          className={styles.speech}
          starred={false}
          text={isWaiting ? <Loader /> : 'Озвучить'}
          onClick={handleClick}
        />
      )}
    </>
  );
}
