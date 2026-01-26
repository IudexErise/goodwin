"use client";

import React from "react";
import Image from "next/image";

import { AppwriteImage } from "@/shared/components/AppwriteImage/AppwriteImage";

import s from "./descriptionBlock.module.scss";

export default function DescriptionBlock() {
  return (
    <section className={s.description}>
      <div className={s.container}>
        <h2 className={s.description__title}>Как это работает?</h2>
        <p className={s.description__p}>
          Наши сказки генерирует нейросеть, но про что они будут – решаете вы!
        </p>
        <div className={s.description__cards}>
          <div className={`${s.description__card} ${s.card_hover}`}>
            <Image
              src="https://fra.cloud.appwrite.io/v1/storage/buckets/697755ed000e9dafb3c5/files/69775bf1003533ec880b/view?project=69775586003a91cac182&mode=admin"
              className={s.description__card_desc}
              alt="часы"
              width={304}
              height={214}
            />
            {/*             <AppwriteImage
              name="hero"
              className={s.description__card_desc}
              alt="вини пух"
              width={304}
              height={214}
            />
            <AppwriteImage
              name="hero-mob"
              className={s.description__card_mob}
              alt="вини пух"
              width={204}
              height={204}
            /> */}
            <div>
              <h3 className={s.description__subtitle}>Герои</h3>
              <p className={`${s.description__text}`}>
                Создайте сказку с участием <br />
                любимых героев или даже <br />
                сказку, где главным героем <br />
                будете вы!
              </p>
            </div>
          </div>
          <div className={`${s.description__card} ${s.card_hover}`}>
            <Image
              src="https://fra.cloud.appwrite.io/v1/storage/buckets/697755ed000e9dafb3c5/files/69775bf1003533ec880b/view?project=69775586003a91cac182&mode=admin"
              className={s.description__card_desc}
              alt="часы"
              width={304}
              height={214}
            />
            {/*             <AppwriteImage
              name="age"
              className={s.description__card_desc}
              alt="девочка и мальчик в лесу"
              width={304}
              height={214}
            />
            <AppwriteImage
              name="age-mob"
              className={s.description__card_mob}
              alt="девочка и мальчик в лесу"
              width={204}
              height={204}
            /> */}
            <div>
              <h3 className={s.description__subtitle}>Имя</h3>
              <p className={`${s.description__text}`}>
                Фантазируйте и <br />
                придумывайте имена <br />
                главным героям
              </p>
            </div>
          </div>
          <div className={`${s.description__card} ${s.card_hover}`}>
            <Image
              src="https://fra.cloud.appwrite.io/v1/storage/buckets/697755ed000e9dafb3c5/files/69775bf1003533ec880b/view?project=69775586003a91cac182&mode=admin"
              className={s.description__card_desc}
              alt="часы"
              width={304}
              height={214}
            />
            {/*            <AppwriteImage
              name="plot"
              className={s.description__card_desc}
              alt="чаша с зельем"
              width={304}
              height={214}
            />
            <AppwriteImage
              name="plot-mob"
              className={s.description__card_mob}
              alt="чаша с зельем"
              width={204}
              height={204}
            /> */}
            <div>
              <h3 className={s.description__subtitle}>Сюжет</h3>
              <p className={`${s.description__text}`}>
                Создавайте сказки по <br />
                мотивам любимых историй
              </p>
            </div>
          </div>
          <div
            className={`${s.description__card} ${s.description__card_disable}`}
          >
            <Image
              src="https://fra.cloud.appwrite.io/v1/storage/buckets/697755ed000e9dafb3c5/files/69775bf1003533ec880b/view?project=69775586003a91cac182&mode=admin"
              className={s.description__card_desc}
              alt="часы"
              width={304}
              height={214}
            />
            {/*             <AppwriteImage
              name="time"
              className={s.description__card_desc}
              alt="часы"
              width={304}
              height={214}
            />
            <AppwriteImage
              name="time-mob"
              className={s.description__card_mob}
              alt="часы"
              width={204}
              height={204}
            /> */}

            <div>
              <h3 className={s.description__subtitle}>Другие опции</h3>
              <p className={`${s.description__text} `}>
                Больше интересных опций <br />
                будет добавлено со <br />
                временем
              </p>
              <p className={s.description__text_small}>Скоро</p>
            </div>
          </div>
        </div>
        <p className={`${s.description__p}`}>
          Настраивая эти и другие опции, читайте и слушайте истории, созданные
          специально для вас!
        </p>
      </div>
    </section>
  );
}
