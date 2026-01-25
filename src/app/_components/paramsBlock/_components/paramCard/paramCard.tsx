"use client";

import React from "react";

import { AppwriteImage } from "@/shared/components/AppwriteImage/AppwriteImage";

import s from "./paramCard.module.scss";

type ParamCardProps = {
  name: string;
  title: string;
  className?: string;
};

export default function ParamCard(props: ParamCardProps) {
  const { name, title } = props;

  return (
    <div className={s.card}>
      <div className={s.card__bg}>
        {/*         <AppwriteImage
          name={name}
          className={s.card__img}
          alt={title}
          width={304}
          height={214}
        /> */}
        <div className={s.card__bg_hover}></div>
      </div>
      <p className={s.card__title}>{title}</p>
    </div>
  );
}
