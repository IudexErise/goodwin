import React, { createContext, useState, useContext, ReactNode } from 'react';

interface TooltipContextType {
  isAnimationComplete: boolean;
  // TODO Разобраться почему тут ошибка
  // eslint-disable-next-line no-unused-vars
  setIsAnimationComplete: (value: boolean) => void;
  currentTooltip: number;
  setCurrentTooltip: any;
}

const TooltipContext = createContext<TooltipContextType | undefined>(undefined);

export const TooltipProvider = ({ children }: { children: ReactNode }) => {
  const [currentTooltip, setCurrentTooltip] = useState<number>(0);
  const [isAnimationComplete, setIsAnimationComplete] =
    useState<boolean>(false);

  return (
    <TooltipContext.Provider
      value={{
        currentTooltip,
        setCurrentTooltip,
        isAnimationComplete,
        setIsAnimationComplete,
      }}
    >
      {children}
    </TooltipContext.Provider>
  );
};

export const useTooltipContext = () => {
  const context = useContext(TooltipContext);
  if (!context) {
    throw new Error('Error');
  }

  return context;
};
