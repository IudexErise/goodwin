import React, { Dispatch, SetStateAction } from 'react';

import { AppwriteModels } from '@/lib/appwrite/appwrite';

// TODO Разобраться почему ту ошибка
export enum AccountActionTypes {
  // eslint-disable-next-line no-unused-vars
  SET_SESSION = 'SET_SESSION',
  // eslint-disable-next-line no-unused-vars
  SET_USER = 'SET_USER',
  // eslint-disable-next-line no-unused-vars
  CLEAR = 'CLEAR',
}

export type AccountAction = {
  type: AccountActionTypes;
  payload: AccountData;
};

export type AccountData = {
  session?: AppwriteModels.Session;
  user?: AppwriteModels.User<{}>;
};

export type AccountContextProps = {
  account?: AccountData;
  dispatch?: Dispatch<any>;
  userName?: string;
  setUserName?: Dispatch<SetStateAction<string>>;
};

export type ContextProps = {
  children: React.ReactNode | React.ReactNode[];
};
