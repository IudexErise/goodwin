import React, { useEffect, useState } from 'react';

import { useTooltipContext } from '@/contexts/tooltips';

import styles from './tooltip.module.scss';

type TooltipType = {
  text: string;
  className: string;
};

interface TooltipsProps {
  tooltips: TooltipType[];
}

const Tooltip = ({ tooltips }: TooltipsProps) => {
  const [isShowTooltip, setIsShowTooltip] = useState(false);
  const {
    currentTooltip,
    setCurrentTooltip,
    // isAnimationComplete,
    setIsAnimationComplete,
  } = useTooltipContext();

  useEffect(() => {
    const hasSeenTooltips = localStorage.getItem('hasSeenTooltips');

    if (hasSeenTooltips) return;

    setCurrentTooltip(0);
    setIsShowTooltip(true);
  }, [setCurrentTooltip, setIsShowTooltip]);

  const handleTooltipClose = () => {
    setIsAnimationComplete(false);
    setTimeout(() => {
      setCurrentTooltip((prevIndex: number) => prevIndex + 1);
      if (currentTooltip === tooltips.length - 1) {
        localStorage.setItem('hasSeenTooltips', 'true');
        setIsShowTooltip(false);
      }
    }, 200);
  };

  if (!isShowTooltip) {
    return null;
  }

  return (
    <div
      className={`
        ${styles.tooltip__overlap} 
        ${
          isShowTooltip
            ? styles.tooltip__overlap_active
            : styles.tooltip__overlap_hidden
        }
      `}
    >
      {tooltips.map((tooltip, index) => (
        <div
          key={tooltip.text}
          className={`
            ${styles.tooltip} 
            ${tooltip.className} 
            ${currentTooltip === index ? styles.tooltip_active : ''}
          `}
        >
          <p className={styles.tooltip__text}>{tooltip.text}</p>
          <button
            onClick={handleTooltipClose}
            className={styles.tooltip__button}
          >
            Понятно
          </button>
        </div>
      ))}
    </div>
  );
};

export default Tooltip;
