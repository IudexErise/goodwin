import React, { Dispatch, SetStateAction } from 'react';

import { TaleDataDocument } from '@/shared/types/tale';

// TODO Разобраться почему ту ошибка
export enum TaleActionTypes {
  // eslint-disable-next-line no-unused-vars
  SET_TALE = 'SET_TALE',
  // eslint-disable-next-line no-unused-vars
  CLEAR = 'CLEAR',
}

export type TaleAction = {
  type: TaleActionTypes;
  payload: TaleData;
};

export type TaleData = {
  selectedTale?: TaleDataDocument;
};

export type TaleContextProps = {
  tale?: TaleData;
  dispatch?: Dispatch<any>;
  selectedTale?: TaleDataDocument;
  setSelectedTale?: Dispatch<SetStateAction<TaleDataDocument>>;
};

export type ContextProps = {
  children: React.ReactNode | React.ReactNode[];
};
