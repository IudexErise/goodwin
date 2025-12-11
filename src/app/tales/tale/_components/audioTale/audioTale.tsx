'use client';

import React, { useState } from 'react';

import Button from '@/shared/components/button/button';

import { TaleData } from '@/shared/types/tale';

import Loader from '../loader/loader';
import TalePlayer from '../talePlayer/talePlayer';
import ChooseVoice from '../chooseVoice/chooseVoice';

import styles from './audioTale.module.scss';

interface GetAudioProp {
  tale: TaleData;
}

export default function AudioTale(props: GetAudioProp) {
  const { tale } = props;
  const { taleName, chaptersTitle, chaptersText, moral } = tale;

  const [isLoad, setIsLoad] = useState(false);
  const [isWaiting, setIsWaiting] = useState(false);
  const [response, setResponse] = useState<null | string>();

  const ttsText = `
    ${taleName}.
    ${chaptersTitle[0]}. ${chaptersText[0]}.
    ${chaptersTitle[1]}. ${chaptersText[1]}.
    ${chaptersTitle[2]}. ${chaptersText[2]}.
    Мораль сказки. ${moral}.
    Вот и сказочке конец, а кто слушал молодец!
  `;

  const voice = localStorage.getItem('savedVoiceId');

  const handleClick = async () => {
    setIsWaiting(true);

    try {
      const response = await fetch('api/textToSpeech', {
        method: 'POST',
        headers: {
          'Content-type': 'application/json',
        },
        body: JSON.stringify({
          tale: ttsText,
          voice: voice,
        }),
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
      <ChooseVoice isLoading={isWaiting} isChosen={isLoad} />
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
