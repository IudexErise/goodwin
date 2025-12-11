'use client';

import React from 'react';

import Button from '@/shared/components/button/button';

import RadioGroup from './radioGroup/radioGroup';
import CheckboxGroup from './checkboxGroup/checkboxGroup';

import styles from './filterExpanded.module.scss';

interface FilterExpandedProps {
  className?: string;
  listName: string;
  // TODO Типизировать грамотно
  // listType: 'radio' | 'checkbox',
  listType: string;
  checkboxData: string[];
  radioData: { actionValue: string; label: string }[];
  twoColumns?: boolean;
}

export default function FilterExpanded({
  className,
  listType,
  listName,
  checkboxData,
  radioData,
  twoColumns,
}: FilterExpandedProps) {
  return (
    <div className={`${styles.containerExpanded} ${className}`}>
      <div
        className={`${listType === 'checkbox' && styles.checkboxes} ${
          listType === 'radio' && styles.radio
        }`}
      >
        <div
          className={`${listType === 'checkbox' && styles.headline} ${
            listType === 'radio' && styles.headline__radio
          }`}
        >
          {listName}
        </div>
        {listType === 'radio' && <RadioGroup optionsList={radioData} />}
        {listType === 'checkbox' && (
          <CheckboxGroup optionsList={checkboxData} twoColumns={twoColumns} />
        )}
      </div>
      <Button
        text="Применить"
        narrow={false}
        onClick={() => alert('Фильтры применены')}
        className={`${listType === 'checkbox' && styles.buttonCheckbox} ${
          listType === 'radio' && styles.buttonRadio
        }`}
      />
    </div>
  );
}
