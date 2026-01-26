"use client";

import React from "react";
import Image from "next/image";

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
        <Image
          src="https://fra.cloud.appwrite.io/v1/storage/buckets/697755ed000e9dafb3c5/files/6977629d0029cdea445c/view?project=69775586003a91cac182&mode=admin"
          className={s.card__img}
          alt={title}
          width={304}
          height={214}
        />
        <div className={s.card__bg_hover}></div>
      </div>
      <p className={s.card__title}>{title}</p>
    </div>
  );
}
