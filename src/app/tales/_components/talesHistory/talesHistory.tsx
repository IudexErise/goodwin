'use client';

import React /* useState */ from 'react';

// import Input from '@/shared/components/input/input';
// import Button from '@/shared/components/button/button';

// import FilterPlaque from './_components/filterPlaque/filterPlaque';
// import EmptySearch from './_components/emptySearch/emptySearch';
// import ButtonFiltersMobile from './_components/buttonFiltersMobile/buttonFiltersMobile';
// import ButtonTalesOrderMobile from './_components/buttonTalesOrderMobile/buttonTalesOrderMobile';
// import PaginationBar from './_components/paginationBar/paginationBar';
import TalesHistoryList from './_components/talesHistoryList/talesHistoryList';

// import { charArray, dateSortArray, plotArray } from './_lib/constants';

import styles from './talesHistory.module.scss';

export default function TalesHistory() {
  // const [searchValue, setSearchValue] = useState('');
  // const [showSearchResult, setShowSearchResult] = useState(false);
  // const [currentExtended, setCurrentExtended] = useState('');
  // const [currentPage, setCurrentPage] = useState(1);

  return (
    <section className={styles.container}>
      <p className={styles.info}>
        Здесь можно посмотреть историю генераций собственных сказок
      </p>

      {/* <p className={styles.info}>Чтобы увидеть историю просмотров, измените режим отображения в фильтре</p> */}

      {/** TODO Поиск пока скрыл, так как он не работает полноценно */}
      {/* <div className={styles.searchBar}>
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
      </div> */}

      {/** TODO Фильтры пока скрыл, так как они не работают полноценно */}
      {/* <div className={styles.filters}>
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
      </div> */}

      {/* <div className={styles.filters__mobile}>
        <ButtonTalesOrderMobile dataArray={dateSortArray} />
        <ButtonFiltersMobile plotsData={plotArray} charsData={charArray} />
      </div> */}

      <TalesHistoryList />

      {/** TODO Пагинацию пока скрыл, так как она не работают полноценно */}
      {/* {showSearchResult ? (
        <EmptySearch />
      ) : (
        <>
          <TalesHistoryList />
          <PaginationBar
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
          />
        </>
      )} */}
    </section>
  );
}
