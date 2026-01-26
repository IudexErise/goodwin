"use client";

import Link from "next/link";
import React, { useContext, useEffect, useState } from "react";
import Image from "next/image";

import "swiper/scss";
import { Swiper, SwiperSlide } from "swiper/react";
import {
  Pagination,
  EffectFade,
  Autoplay,
  Keyboard,
  Navigation,
} from "swiper/modules";

import { AppwriteImage } from "@/shared/components/AppwriteImage/AppwriteImage";
import { AccountContext } from "@/contexts/account/context";

import { OUR_TALES_LIST } from "./_lib/constants";

import s from "./ourTalesBlock.module.scss";

export default function OurTalesBlock() {
  const [activeStep, setActiveStep] = useState(0);
  const [windowWidth, setWindowWidth] = useState(0);

  useEffect(() => {
    setWindowWidth(window.innerWidth);
  }, []);

  const { account } = useContext(AccountContext);
  const { session } = account || {};

  return (
    <section className={s.tales}>
      <div className={`${s.container}`}>
        <h2 className={`${s.tales__title}`}>Наши сказки</h2>
        <p className={`${s.tales__text} ${s.tales__p}`}>
          Примеры удивительных историй, созданных нашими пользователями
        </p>
        <div className={s.tales__swiper}>
          <Swiper
            modules={[Pagination, Autoplay, EffectFade, Keyboard, Navigation]}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
            }}
            keyboard={{
              enabled: true,
            }}
            breakpoints={{
              1023: {
                autoplay: {
                  delay: 7000,
                  disableOnInteraction: false,
                },
                slidesPerGroup: 3,
                slidesPerView: 3,
              },
            }}
            pagination={{
              clickable: true,
              clickableClass: `${s.pagination}`,
              bulletClass: `${s.bullet}`,
              bulletActiveClass: `${s.bullet_active}`,
              renderBullet: function (_, className) {
                return `<svg class="${className}" width="34" height="29" viewBox="0 0 34 29">
                <path d="M17.0007 5L21.2856 12.7129L29 16.9987L21.286 21.2843L16.9993 29.0002L12.7142 21.287L5 17.0013L12.7142 12.7156L17.0007 5Z "/>
              </svg>`;
              },
            }}
            onSwiper={() => {
              const activeIndex = activeStep;
              setActiveStep(activeIndex);
            }}
            loop={true}
            spaceBetween={40}
          >
            {OUR_TALES_LIST.map((tale, index) => {
              if (windowWidth < 807 && index >= 3) return null;
              return (
                <SwiperSlide key={tale.id} className={s.tales__card}>
                  <Image
                    src="https://fra.cloud.appwrite.io/v1/storage/buckets/697755ed000e9dafb3c5/files/69775fde00171bd68c1b/view?project=69775586003a91cac182&mode=admin"
                    className={s.tales__desc}
                    alt="персонаж сказки"
                    width={304}
                    height={214}
                  />
                  {/*                   
                  <AppwriteImage
                    name={tale.src.mob}
                    className={s.tales__mob}
                    alt="персонаж сказки"
                    width={204}
                    height={204}
                  /> */}

                  <h3 className={`${s.tales__subtitle}`}>{tale.title}</h3>

                  <p className={`${s.tales__text}`}>{tale.descripttion}</p>
                  <p className={`${s.tales__age}`}>{tale.age}</p>
                </SwiperSlide>
              );
            })}
          </Swiper>
        </div>
        {session ? (
          <Link href="/tales" className={`${s.tales__link} ${s.tales__block}`}>
            Создать сказку
          </Link>
        ) : (
          <p className={`${s.tales__text} ${s.tales__auth}`}>
            <Link href="/auth" className={`${s.tales__link}`}>
              Войдите
            </Link>
            , чтобы начать творить
          </p>
        )}
      </div>
    </section>
  );
}
