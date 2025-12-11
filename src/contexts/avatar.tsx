'use client';

import React from 'react';

import { useState, createContext, useEffect } from 'react';

export const AvatarContext = createContext<StateContextProps | undefined>(
  undefined
);

interface StateContextProps {
  avatar: string | null;
  setAvatar: React.Dispatch<React.SetStateAction<string | null>>;
}

type ContextProps = {
  children: React.ReactNode | React.ReactNode[];
};

export function AvatarContextProvider({ children }: ContextProps) {
  const [avatar, setAvatar] = useState<string | null>(null);

  useEffect(() => {
    if (localStorage.getItem('avatar') === null) {
      setAvatar('0');
    } else {
      setAvatar(localStorage.getItem('avatar'));
    }
  }, []);

  return (
    <AvatarContext.Provider value={{ avatar, setAvatar }}>
      {children}
    </AvatarContext.Provider>
  );
}
