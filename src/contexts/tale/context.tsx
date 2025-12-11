'use client';

import { createContext, useReducer } from 'react';

import { ContextProps, TaleContextProps } from './types';
import { taleReducer } from './reducer';

export const TaleContext = createContext<TaleContextProps>({});

/**
 * Контекст для хранения данных о выбранной в Истории,
 * сказки пользователем
 *
 * selectedTale - сессия пользователя
 */
export function TaleContextProvider({ children }: ContextProps) {
  const [tale, dispatch] = useReducer(taleReducer, {});
  const { selectedTale } = tale;

  return (
    <TaleContext.Provider
      value={{
        tale,
        dispatch,
        selectedTale,
      }}
    >
      {children}
    </TaleContext.Provider>
  );
}
