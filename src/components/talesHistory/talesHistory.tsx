'use client';

import React, { useState } from 'react';

// import TalesHistoryItem from '../talesHistoryItem/talesHistoryItem';
// import TalesHistoryItem from '@/app/tales/_components/talesHistory/_components/talesHistoryItem/talesHistoryItem';

import FilterPlaque from '../filterPlaque/filterPlaque';
import EmptySearch from '../emptySearch/emptySearch';
import ButtonFiltersMobile from '../buttonFiltersMobile/buttonFiltersMobile';
import ButtonTalesOrderMobile from '../buttonTalesOrderMobile/buttonTalesOrderMobile';
// import PaginationBar from '../paginationBar/paginationBar';

import Input from '@/shared/components/input/input';
import Button from '@/shared/components/button/button';

import styles from './talesHistory.module.scss';

export default function TalesHistory() {
  const [searchValue, setSearchValue] = useState('');
  const [showSearchResult, setShowSearchResult] = useState(false);
  const [currentExtended, setCurrentExtended] = useState('');
  // const [currentPage, setCurrentPage] = useState(1);

  const charArray = [
    'Девочка',
    'Мальчик',
    'Фея',
    'Эльф',
    'Гном',
    'Русалка',
    'Дракон',
    'Единорог',
    'Домовой',
    'Тролль',
    'Джинн',
    'Собака',
    'Кот',
    'Кролик',
    'Лиса',
    'Медведь',
    'Волк',
    'Ёжик',
    'Мышка',
    'Птица',
    'Ящерица',
    'Лягушка',
  ];

  const plotArray = [
    'Аладдин',
    'Золушка',
    'Русалочка',
    'Дюймовочка',
    'Кот в сапогах',
    'Маугли',
    'Белоснежка и семь гномов',
    'Бременские музыканты',
    'Винни-Пух',
    'Спящая красавица',
    'Снежная королева',
    'Гадкий утенок',
    'Красная шапочка',
    'Волк и семеро козлят',
    'Дикие лебеди',
    'Щелкунчик',
    'Рикки-Тикки-Тави',
    'Три поросенка',
    'Рапунцель',
    'Мальчик-с-пальчик',
    'Принцесса на горошине',
  ];

  const dateSortArray = [
    { actionValue: 'random', label: 'Случайно' },
    { actionValue: 'newFirst', label: 'Сначала новые' },
    { actionValue: 'oldFirst', label: 'Сначала старые' },
  ];

  return (
    <section className={styles.container}>
      <p className={styles.info}>
        Здесь можно посмотреть историю генераций сказок
      </p>
      {/* <p className={styles.info}>Чтобы увидеть историю просмотров, измените режим отображения в фильтре</p> */}
      <div className={styles.searchBar}>
        <Input
          id="talesSearch"
          name="talesSearch"
          type="text"
          placeholder="Поиск"
          value={searchValue}
          onChange={setSearchValue}
          className={styles.searchBar__input}
        />
        <Button
          text="Поиск"
          narrow={true}
          onClick={() => setShowSearchResult(!showSearchResult)}
          className={styles.searchBar__button}
          disabled={searchValue === ''}
        />
      </div>
      <div className={styles.filters}>
        <FilterPlaque
          name="Персонаж"
          listType="checkbox"
          checkboxData={charArray}
          radioData={[]}
          currentExtended={currentExtended}
          setCurrentExtended={setCurrentExtended}
          twoColumns={true}
        />
        <FilterPlaque
          name="Сюжет"
          listType="checkbox"
          checkboxData={plotArray}
          radioData={[]}
          currentExtended={currentExtended}
          setCurrentExtended={setCurrentExtended}
        />
        <FilterPlaque
          name="Сначала новые"
          special="date"
          listType="radio"
          checkboxData={[]}
          radioData={dateSortArray}
          currentExtended={currentExtended}
          setCurrentExtended={setCurrentExtended}
        />
      </div>
      <div className={styles.filters__mobile}>
        <ButtonTalesOrderMobile dataArray={dateSortArray} />
        <ButtonFiltersMobile plotsData={plotArray} charsData={charArray} />
      </div>
      {showSearchResult && <EmptySearch />}
    </section>
  );
}
