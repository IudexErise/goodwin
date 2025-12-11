import React from 'react';

import { StaticImageData } from 'next/image';

export interface TaleParamProps {
  imgSrc: string | StaticImageData;
  label: string;
  checked: boolean | undefined;
  onChange: React.ChangeEventHandler<HTMLInputElement> | undefined;
  name?: 'hero' | 'plot';
  className?: string;
  // wideItems: boolean
}
