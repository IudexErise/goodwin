'use client';

import React from 'react';
import 'swiper/scss';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, EffectFade, Autoplay, Keyboard } from 'swiper/modules';

import TaleParam from '../taleParam/taleParam';

import { RANDOM_IMG, RANDOM_IMG_WIDE } from './_lib/constants';
import { TaleParamsBlockProps } from './_lib/types';

import styles from './taleParamsBlock.module.scss';

export default function TaleParamsBlock(props: TaleParamsBlockProps) {
  const { slides, selectedOption, onOptionChange, className, wideItems } =
    props;

  const taleParamImg = wideItems ? RANDOM_IMG_WIDE : RANDOM_IMG;

  return (
    <Swiper
      modules={[Pagination, Autoplay, EffectFade, Keyboard]}
      keyboard={{
        enabled: true,
      }}
      pagination={{
        clickable: true,
        clickableClass: `${styles.pagination}`,
        bulletClass: `${styles.bullet}`,
        bulletActiveClass: `${styles.bullet_active}`,
        renderBullet: function (_, className) {
          return `<svg class="${className}" width="34" height="29" viewBox="0 0 34 29">
          <path d="M17.0007 5L21.2856 12.7129L29 16.9987L21.286 21.2843L16.9993 29.0002L12.7142 21.287L5 17.0013L12.7142 12.7156L17.0007 5Z "/>
        </svg>`;
        },
      }}
      loop={true}
    >
      {slides.map((slide) => {
        return (
          <SwiperSlide key={slide.id} className={styles.slide}>
            {slide.slideParams.map((param) => {
              return (
                <TaleParam
                  key={param.value}
                  className={className}
                  label={param.value}
                  imgSrc={param.image}
                  checked={selectedOption === param.value}
                  onChange={() => onOptionChange(param.value)}
                  // wideItems={wideItems}
                />
              );
            })}
            <TaleParam
              key={slide.randomButtonId}
              className={className}
              label={'Случайно'}
              imgSrc={taleParamImg}
              checked={selectedOption === 'Случайно'}
              onChange={() => onOptionChange('Случайно')}
              // wideItems={wideItems}
            />
          </SwiperSlide>
        );
      })}
    </Swiper>
  );
}
