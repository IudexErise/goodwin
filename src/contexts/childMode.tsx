'use client';

import React from 'react';

import { useState, createContext, useEffect } from 'react';

export const ChildModeContext = createContext<StateContextProps | undefined>(
  undefined
);

interface StateContextProps {
  childMode: boolean;
  setChildMode: React.Dispatch<React.SetStateAction<boolean>>;
}

type ContextProps = {
  children: React.ReactNode | React.ReactNode[];
};

export function ChildModeContextProvider({ children }: ContextProps) {
  const [childMode, setChildMode] = useState(false);

  useEffect(() => {
    setChildMode(localStorage.getItem('childMode') === 'true');
  }, []);

  return (
    <ChildModeContext.Provider value={{ childMode, setChildMode }}>
      {children}
    </ChildModeContext.Provider>
  );
}
