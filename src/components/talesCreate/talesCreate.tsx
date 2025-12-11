'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

import whiteStar from '@public/whiteStar.svg';

import Button from '@/shared/components/button/button';
import Input from '@/shared/components/input/input';

import TaleParamsBlock from '@/app/tales/_components/taleParamsBlock/taleParamsBlock';
import { heroes, plots } from '@/app/tales/_lib/taleParamsList';

import styles from './talesCreate.module.scss';

export default function TalesCreate() {
  const [heroValue, setHeroValue] = useState('');
  const [plotValue, setPlotValue] = useState('');
  const [nameValue, setNameValue] = useState('Динозаврус');

  const handleHeroChange = (value: string) => {
    setHeroValue(value);
  };
  const handleNameChange = (value: string) => {
    setNameValue(value);
  };
  const handlePlotChange = (value: string) => {
    setPlotValue(value);
  };

  return (
    <section>
      <p
        className={`${styles.note} 
        ${
          heroValue && plotValue && nameValue !== ''
            ? styles.hidden
            : styles.show
        }`}
      >
        Заполните параметры и создайте новую сказку!
      </p>
      <form>
        <h3 className={styles.subtitle}>Персонаж</h3>
        <p className={styles.text}>
          Выберите персонажа, про которого хотите создать историю
        </p>
        <TaleParamsBlock
          slides={heroes}
          selectedOption={heroValue}
          className={styles.param}
          onOptionChange={handleHeroChange}
          wideItems={false}
        />
        <Input
          type="text"
          label="Имя"
          readOnly={false}
          value={nameValue}
          name="hero-name"
          id="hero-name"
          className={styles.input}
          onChange={handleNameChange}
        >
          <p className={styles.text}>Укажите, как будут звать главного героя</p>
        </Input>
        <div className={styles.text}>
          <h3 className={styles.subtitle}>Основа сюжета</h3>
          <p className={styles.text}>
            Сказка будет создана по мотивам выбранной, в ней могут фигурировать
            герои оригинальной сказки, заимствованы отдельные элементы или
            ситуации
          </p>
          <TaleParamsBlock
            slides={plots}
            selectedOption={plotValue}
            className={styles.param_wide}
            onOptionChange={handlePlotChange}
            wideItems={true}
          />
        </div>
        {heroValue && plotValue && nameValue !== '' ? (
          <Link
            className={styles.create}
            href={{
              pathname: '/tales/tale',
              query: {
                hero: heroValue,
                heroName: nameValue,
                plot: plotValue,
              },
            }}
          >
            <Image src={whiteStar} alt="" />
            <span>Создать</span>
            <Image src={whiteStar} alt="" />
          </Link>
        ) : (
          <Button
            text="Создать"
            type="submit"
            starred={true}
            className={styles.button}
            disabled={true}
          />
        )}
      </form>
    </section>
  );
}
