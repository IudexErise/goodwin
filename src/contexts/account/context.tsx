'use client';

import { createContext, useEffect, useReducer, useState } from 'react';

import { AccountActionTypes, ContextProps, AccountContextProps } from './types';
import { accountReducer } from './reducer';

export const AccountContext = createContext<AccountContextProps>({});

/**
 * Контекст для хранения данных о пользователе и его сессии
 *
 * session - сессия пользователя
 * user - данные о юзере
 */
export function AccountContextProvider({ children }: ContextProps) {
  const [account, dispatch] = useReducer(accountReducer, {});
  const { session, user } = account;
  const [userName, setUserName] = useState('');

  // Если при запуске приложения в локальном хранилище
  // уже есть данные, то диспатчим их в контекст
  useEffect(() => {
    const session = localStorage.getItem('session');
    const user = localStorage.getItem('user');

    if (session !== null) {
      dispatch({
        type: AccountActionTypes.SET_SESSION,
        payload: {
          session: JSON.parse(session),
        },
      });
    }

    if (user !== null) {
      dispatch({
        type: AccountActionTypes.SET_USER,
        payload: { user: JSON.parse(user) },
      });
    }
  }, []);

  // Триггер на изменение данных в сторе с локальным хранилищем
  useEffect(() => {
    if (session) {
      localStorage.setItem('session', JSON.stringify(session));
    }

    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
    }

    // Если очистили стор, то очищаем и локальное хранилище
    if (session === undefined && user === undefined) {
      localStorage.removeItem('user');
      localStorage.removeItem('session');
    }
  }, [session, user]);

  return (
    <AccountContext.Provider
      value={{
        account,
        dispatch,
        userName,
        setUserName,
      }}
    >
      {children}
    </AccountContext.Provider>
  );
}
