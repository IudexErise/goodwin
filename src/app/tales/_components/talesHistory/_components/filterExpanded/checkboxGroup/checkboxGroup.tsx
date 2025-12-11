'use client';

import React, { useState } from 'react';

import FilterCheckbox from '../filterCheckbox/filterCheckbox';

import styles from './checkboxGroup.module.scss';

interface CheckboxGroupProps {
  optionsList: string[];
  twoColumns?: boolean;
}

export default function CheckboxGroup({
  optionsList,
  twoColumns = false,
}: CheckboxGroupProps) {
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);

  const handleClick = (selected: string) => {
    if (!selectedOptions.includes(selected)) {
      let updArray = [...selectedOptions, selected];
      setSelectedOptions(updArray);
    } else {
      let updArray = selectedOptions.filter((option) => option !== selected);
      setSelectedOptions(updArray);
    }
  };

  let checkboxes = optionsList.map((option, index) => {
    return (
      <FilterCheckbox
        key={index}
        label={option}
        onClick={(selected) => handleClick(selected)}
        selectedOptions={selectedOptions}
      />
    );
  });

  return (
    <>
      <div
        className={`${styles.checkboxes} ${
          twoColumns ? styles.twoColumns : styles.oneColumn
        }`}
      >
        {checkboxes}
      </div>
    </>
  );
}
