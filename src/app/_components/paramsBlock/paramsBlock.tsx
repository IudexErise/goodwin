'use client';

import React from 'react';

import 'swiper/scss';
import 'swiper/scss/effect-fade';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, EffectFade, Autoplay, Keyboard } from 'swiper/modules';

import ParamCard from './_components/paramCard/paramCard';

import s from './paramsBlock.module.scss';

export default function ParamsBlock() {
  return (
    <section className={s.params}>
      <div className={s.container}>
        <h2 className={s.params__title}>
          Хочу создать историю по параметрам...
        </h2>
        <Swiper
          modules={[Pagination, Autoplay, EffectFade, Keyboard]}
          autoplay={{
            delay: 7000,
            disableOnInteraction: false,
          }}
          keyboard={{
            enabled: true,
          }}
          loop={true}
          pagination={{
            clickable: true,
            clickableClass: `${s.pagination}`,
            bulletClass: `${s.bullet}`,
            bulletActiveClass: `${s.bullet_active}`,

            renderBullet: function (_, className) {
              return `<svg class="${className}" width="34" height="29" viewBox="0 0 34 29">
                        <path d="M17.0007 5L21.2856 12.7129L29 16.9987L21.286 21.2843L16.9993 29.0002L12.7142 21.287L5 17.0013L12.7142 12.7156L17.0007 5Z"/>
                      </svg>`;
            },
          }}
        >
          <SwiperSlide>
            <div className={s.params__slide}>
              <ParamCard name="param1" title="Главная героиня – волшебница" />
              <ParamCard name="param2" title="Героиню зовут Мария" />
              <ParamCard name="param3" title="По мотивам сказки «Аладдин»" />
              <ParamCard name="param4" title="Для читателя от 12 лет" />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className={s.params__slide}>
              <ParamCard name="param5" title="Главный герой – детектив" />
              <ParamCard name="param6" title="Героя зовут Леша" />
              <ParamCard
                name="param7"
                title="На основе «Бременских музыкантов»"
              />
              <ParamCard name="param8" title="Для читателя 7-11 лет" />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className={s.params__slide}>
              <ParamCard name="param9" title="Главный герой – врач" />
              <ParamCard name="param10" title="Героя зовут Андрей" />
              <ParamCard name="param11" title="По мотивам сказки «Маугли»" />
              <ParamCard name="param12" title="Для читателя 4-6 лет" />
            </div>
          </SwiperSlide>
        </Swiper>
      </div>
    </section>
  );
}
