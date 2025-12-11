'use client';

import React, { useState } from 'react';

import FilterRadio from '../filterRadio/filterRadio';

import styles from './radioGroup.module.scss';

interface RadioGroupProps {
  optionsList: { actionValue: string; label: string }[];
  className?: string;
}

export default function RadioGroup({
  optionsList,
  className,
}: RadioGroupProps) {
  const [selectedOption, setSelectedOption] = useState('');

  const handleClick = (selected: string) => {
    setSelectedOption(selected);
  };

  let radios = optionsList.map((option, index) => {
    return (
      <FilterRadio
        key={index}
        label={option.label}
        actionValue={option.actionValue}
        onClick={(selected) => handleClick(selected)}
        selectedOption={selectedOption}
      />
    );
  });

  return <div className={`${styles.radios} ${className}`}>{radios}</div>;
}
