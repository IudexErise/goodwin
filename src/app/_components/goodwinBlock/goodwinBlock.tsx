import React from "react";
import Image from "next/image";

import star from "@public/whiteStar.svg";

import { AppwriteImage } from "@/shared/components/AppwriteImage/AppwriteImage";

import s from "./goodwinBlock.module.scss";

export default async function GoodwinBlock() {
  return (
    <section className={s.goodwin}>
      <div className={`${s.goodwin__content} ${s.container}`}>
        <h2 className={`${s.goodwin__title}`}>Кто такой Гудвин?</h2>
        <p className={s.goodwin__text}>
          Знаком ли вам волшебник Изумрудного города{" "}
          <span className={`${s.goodwin__text_bold}`}>Гудвин</span>? Тот самый,
          к <br />
          которому шли Элли с Тотошкой, чтобы исполнить заветные желания <br />
          Страшилы, Железного Дровосека и Трусливого Льва...
        </p>
        <p className={`${s.goodwin__text} ${s.goodwin__text_bold}`}>
          При помощи нейросетей мы создали своего Гудвина – юного <br />
          волшебника, который умеет сочинять удивительные сказки!
        </p>
        <div className={s.goodwin__frame}>
          <Image
            className={`${s.goodwin__star} ${s.goodwin__star_top}`}
            src={star}
            alt="звездочка"
            width="34"
            height="34"
          />
          <Image
            className={`${s.goodwin__star} ${s.goodwin__star_right}`}
            src={star}
            alt="звездочка"
            width="34"
            height="34"
          />
          <Image
            className={`${s.goodwin__star} ${s.goodwin__star_bottom}`}
            src={star}
            alt="звездочка"
            width="34"
            height="34"
          />

          <Image
            src="https://fra.cloud.appwrite.io/v1/storage/buckets/697755ed000e9dafb3c5/files/69775be5000e8bbbd121/view?project=69775586003a91cac182&mode=admin"
            className={s.goodwin__book}
            alt="магическая книга"
            width={304}
            height={214}
          />
          <Image
            src="https://fra.cloud.appwrite.io/v1/storage/buckets/697755ed000e9dafb3c5/files/6978bf5d0003be816d2e/view?project=69775586003a91cac182&mode=admin"
            className={s.goodwin__bookMob}
            alt="магическая книга"
            width={204}
            height={204}
          />

          <Image
            src="https://fra.cloud.appwrite.io/v1/storage/buckets/697755ed000e9dafb3c5/files/69775a2e002bfe1f3a86/view?project=69775586003a91cac182&mode=admin"
            className={s.goodwin__goodwin}
            alt="юный Гудвин"
            width={304}
            height={214}
          />
          <Image
            src="https://fra.cloud.appwrite.io/v1/storage/buckets/697755ed000e9dafb3c5/files/6978bf650005463608dd/view?project=69775586003a91cac182&mode=admin"
            className={s.goodwin__goodwinMob}
            alt="юный Гудвин"
            width={204}
            height={204}
          />

          <Image
            src="https://fra.cloud.appwrite.io/v1/storage/buckets/697755ed000e9dafb3c5/files/69775bea003d5f4d3655/view?project=69775586003a91cac182&mode=admin"
            className={s.goodwin__ball}
            alt="магический шар"
            width={277}
            height={317}
          />
          <Image
            src="https://fra.cloud.appwrite.io/v1/storage/buckets/697755ed000e9dafb3c5/files/69775bea003d5f4d3655/view?project=69775586003a91cac182&mode=admin"
            className={s.goodwin__ballMob}
            alt="магический шар"
            width={204}
            height={204}
          />
        </div>
        <p className={s.goodwin__text}>
          Вместе с вами{" "}
          <span className={`${s.goodwin__text_bold}`}>Гудвин</span> готов
          учиться и совершенствоваться в мире <br />
          нейросетей. Наслаждайтесь чтением и прослушиванием сказок, созданных{" "}
          <br />
          по вашим предпочтениям с помощью магии современных технологий! <br />
        </p>
      </div>
    </section>
  );
}
