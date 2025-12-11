import { useState, useEffect, useRef } from 'react';
import ReactPlayer from 'react-player';

import Image from 'next/image';

import cx from 'clsx';

import forward from '@public/arrow-right.svg';
import back from '@public/arrow-left.svg';
import play from '@public/play.svg';
import pause from '@public/pause.svg';
import styles from './chooseVoice.module.scss';
import star from '@public/whiteStar.svg';
import chosen from '@public/chosen.svg';

const voices = [
  {
    id: 'nova',
    name: 'Элли',
    voiceSample:
      'https://api.goodwin-tales.com/v1/storage/buckets/6714f40a0037cbb78ff3/files/6714f4f600339559d591/view?project=655d1b45714fe1760cc6&mode=admin',
  },
  {
    id: 'fable',
    name: 'Тотошка',
    voiceSample:
      'https://api.goodwin-tales.com/v1/storage/buckets/6714f40a0037cbb78ff3/files/6714f4e5003d9e00f0d2/view?project=655d1b45714fe1760cc6&mode=admin',
  },
  {
    id: 'onyx',
    name: 'Страшила',
    voiceSample:
      'https://api.goodwin-tales.com/v1/storage/buckets/6714f40a0037cbb78ff3/files/6714f5070037444d5e36/view?project=655d1b45714fe1760cc6&mode=admin',
  },
  {
    id: 'echo',
    name: 'Дровосек',
    voiceSample:
      'https://api.goodwin-tales.com/v1/storage/buckets/6714f40a0037cbb78ff3/files/6714f4bd001fd243e105/view?project=655d1b45714fe1760cc6&mode=admin',
  },
  {
    id: 'alloy',
    name: 'Лев',
    voiceSample:
      'https://api.goodwin-tales.com/v1/storage/buckets/6714f40a0037cbb78ff3/files/6714f42100284f44af73/view?project=655d1b45714fe1760cc6&mode=admin',
  },
  {
    id: 'shimmer',
    name: 'Стелла',
    voiceSample:
      'https://api.goodwin-tales.com/v1/storage/buckets/6714f40a0037cbb78ff3/files/6714f512003210dc7bd3/view?project=655d1b45714fe1760cc6&mode=admin',
  },
];

const buttonSelectVoice = cx(
  styles.chooseVoice__button,
  styles.chooseVoice__button_choose
);

const buttonVoice = cx(
  styles.chooseVoice__button_play,
  styles.chooseVoice__button
);

type TProps = {
  isChosen: boolean;
  isLoading: boolean;
};
const ChooseVoice = ({ isChosen, isLoading }: TProps) => {
  const [voice, setVoice] = useState<number>(0);
  const [voiceSample, setVoiceSample] = useState<string>('');
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [duration, setDuration] = useState<number>(0);
  const [played, setPlayed] = useState<number>(0);

  const player = useRef<any>(null);

  const handleNextVoice = () => {
    let newIndex = voice === voices.length - 1 ? 0 : voice + 1;
    setVoice(newIndex);
    setVoiceSample(voices[newIndex].voiceSample);
    localStorage.setItem('savedVoiceIndex', newIndex.toString());
    localStorage.setItem('savedVoiceId', voices[newIndex].id);
  };

  const handlePrevVoice = () => {
    let newIndex = voice === 0 ? voices.length - 1 : voice - 1;
    setVoice(newIndex);
    setVoiceSample(voices[newIndex].voiceSample);
    localStorage.setItem('savedVoiceIndex', newIndex.toString());
    localStorage.setItem('savedVoiceId', voices[newIndex].id);
  };

  const handlePlay = () => {
    setIsPlaying(!isPlaying);
  };

  useEffect(() => {
    const savedVoiceIndex = localStorage.getItem('savedVoiceIndex');
    if (savedVoiceIndex) {
      setVoice(+savedVoiceIndex);
      setVoiceSample(voices[+savedVoiceIndex].voiceSample);
    } else {
      setVoiceSample(voices[0].voiceSample);
    }
    if (!localStorage.getItem('savedVoiceId')) {
      localStorage.setItem('savedVoiceId', 'nova');
    }
  }, []);

  useEffect(() => {
    if (played === duration) {
      setIsPlaying(false);
      player.current?.seekTo(0, 'seconds');
    }
  }, [duration, played]);

  return (
    <div className={styles.chooseVoice}>
      <div
        className={`${styles.chooseVoice__select} ${
          isChosen || isLoading ? styles.centered : ''
        }`}
      >
        <button
          onClick={handlePrevVoice}
          className={`${buttonSelectVoice} ${styles.left} ${
            isChosen || isLoading ? styles.hidden : ''
          }`}
        >
          <Image src={back} alt="назад" />
        </button>
        Голос: {voices[voice].name}
        <button
          onClick={handleNextVoice}
          className={`${buttonSelectVoice} ${styles.right} ${
            isChosen || isLoading ? styles.hidden : ''
          }`}
        >
          <Image src={forward} alt="вперед" />
        </button>
      </div>
      {isChosen || isLoading ? (
        <div className={`${buttonVoice}`}>
          <Image
            src={isLoading ? star : chosen}
            alt={'выбран'}
            className={`${isLoading ? styles.loading : ''}`}
          />
        </div>
      ) : (
        <button onClick={handlePlay} className={`${buttonVoice}`}>
          <ReactPlayer
            ref={player}
            url={voiceSample}
            playing={isPlaying}
            onDuration={(duration) => {
              setDuration(Math.floor(duration));
            }}
            onProgress={(progress) => {
              setPlayed(Math.floor(progress.playedSeconds));
            }}
            width="0px"
            height="0px"
          />
          <Image
            src={isPlaying ? pause : play}
            alt={isPlaying ? 'пауза' : 'включить'}
          />
        </button>
      )}
    </div>
  );
};
export default ChooseVoice;
