'use client';

import { FC } from "react";
import Image from 'next/image'

import { AppwriteImageData } from '@/shared/data/AppwriteImageMap'

interface AppwriteImageProps {
  name: string;
  alt?: string;
  className?: string;
  width?: number;
  height?: number;
  priority?: boolean;
  fill?: boolean;
}

export const AppwriteImage: FC<AppwriteImageProps> = (props) => {
  const { name, alt = '', className, width, height, priority, fill } = props;

  const { id, bucket } = AppwriteImageData[name];

  const srcURL = `https://api.goodwin-tales.com/v1/storage/buckets/${bucket}/files/${id}/view?project=655d1b45714fe1760cc6`;

  return <Image className={className} src={srcURL} alt={alt} width={width} height={height} priority={priority} fill={fill} />;
};
