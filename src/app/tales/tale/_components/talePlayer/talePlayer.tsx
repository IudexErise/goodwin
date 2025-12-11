'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import ReactPlayer from 'react-player';

import pause from '@public/pause.svg';
import play from '@public/play.svg';
import forward from '@public/forward.svg';
import back from '@public/back.svg';

import style from './talePlayer.module.scss';

interface TalePlayerProps {
  json: any;
}

export default function TalePlayer({ json }: TalePlayerProps) {
  const player = useRef<any>(null);
  const [playing, setPlaying] = useState<boolean>(false);
  const [played, setPlayed] = useState<number>(0);
  const [playedDisplayed, setPlayedDisplayed] = useState<string>('0');
  const [duration, setDuration] = useState<number>(0);
  const [durationDisplayed, setDurationDisplayed] = useState<string>('0');
  const [seek, setSeek] = useState<number>(0);
  const [enlarge, setEnlarge] = useState<boolean>(false);
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [audio, setAudio] = useState<string | null>(null);

  useEffect(() => {
    const buff = Buffer.from(json);
    const blob = new Blob([buff], { type: 'audio/mpeg' });
    const audioURL = URL.createObjectURL(blob);

    setAudio(audioURL);
  }, [json]);

  const handleRewind = (time: string) => {
    if (time === '+15') {
      player.current?.seekTo(played + 15, 'seconds');
      setPlaying(true);
    } else {
      player.current?.seekTo(played - 15, 'seconds');
      setPlaying(true);
    }
  };

  const handleSeekChange = (e: any) => {
    setSeek(e.target.value);
    player.current?.seekTo(Math.floor(e.target.value * duration), 'seconds');
    setPlayed(Math.floor(e.target.value * duration));
  };

  useEffect(() => {
    let playedMinutes = Math.floor(played / 60);
    let playedSeconds: number | string = played % 60;

    if (playedSeconds < 10) {
      playedSeconds = '0' + playedSeconds.toString();
    }

    setPlayedDisplayed(`${playedMinutes}:${playedSeconds}`);
  }, [played]);

  useEffect(() => {
    let durationMinutes = Math.floor(duration / 60);
    let durationSeconds: number | string = duration % 60;

    if (durationSeconds < 10) {
      durationSeconds = '0' + durationSeconds.toString();
    }

    setDurationDisplayed(`${durationMinutes}:${durationSeconds}`);
  }, [duration]);

  useEffect(() => {
    if (played === duration) {
      setPlaying(false);
      player.current?.seekTo(0, 'seconds');
    }
  }, [duration, played]);

  useEffect(() => {
    setEnlarge(true);
  }, []);

  return (
    <>
      {audio && (
        <div className={enlarge ? style.player__container : style.mock}>
          <div className={style.player}>
            <ReactPlayer
              ref={player}
              url={audio}
              playing={playing}
              playbackRate={playbackRate}
              onProgress={(progress) => {
                setPlayed(Math.floor(progress.playedSeconds));
                setSeek(progress.played);
              }}
              onDuration={(duration) => {
                setDuration(Math.floor(duration));
              }}
              width="0px"
              height="0px"
            />
            <button
              className={style.button}
              onClick={() => handleRewind('-15')}
            >
              <Image alt="" src={back} />
            </button>
            <span className={style.time}>{playedDisplayed}</span>
            <button
              className={style.button}
              onClick={() => setPlaying(!playing)}
            >
              {playing ? (
                <Image src={pause} alt="" />
              ) : (
                <Image src={play} alt="" />
              )}
            </button>
            <span className={style.time}>{durationDisplayed}</span>
            <button
              className={style.button}
              onClick={() => handleRewind('+15')}
            >
              <Image src={forward} alt="" />
            </button>
          </div>
          <input
            type="range"
            min={0}
            max={0.999999}
            step="any"
            value={seek}
            onChange={(e) => handleSeekChange(e)}
            className={style.seek}
          />
          <div className={style.speedButtons}>
            <button
              className={
                playbackRate === 0.5
                  ? style.speedButtonActive
                  : style.speedButton
              }
              onClick={() => setPlaybackRate(0.5)}
            >
              x0.5
            </button>
            <button
              className={
                playbackRate === 0.75
                  ? style.speedButtonActive
                  : style.speedButton
              }
              onClick={() => setPlaybackRate(0.75)}
            >
              x0.75
            </button>
            <button
              className={
                playbackRate === 1 ? style.speedButtonActive : style.speedButton
              }
              onClick={() => setPlaybackRate(1)}
            >
              x1
            </button>
            <button
              className={
                playbackRate === 1.25
                  ? style.speedButtonActive
                  : style.speedButton
              }
              onClick={() => setPlaybackRate(1.25)}
            >
              x1.25
            </button>
            <button
              className={
                playbackRate === 1.5
                  ? style.speedButtonActive
                  : style.speedButton
              }
              onClick={() => setPlaybackRate(1.5)}
            >
              x1.5
            </button>
          </div>
        </div>
      )}
    </>
  );
}
