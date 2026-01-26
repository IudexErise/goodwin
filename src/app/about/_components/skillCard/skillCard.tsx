"use client";

import { AppwriteImage } from "@/shared/components/AppwriteImage/AppwriteImage";
import Image from "next/image";

import styles from "./skillCard.module.scss";

interface SkillCardProps {
  skillNumber: string;
  headline: string;
  splitInTwo: boolean;
  description: string;
}

export default function SkillCard(props: SkillCardProps) {
  const { skillNumber, headline, splitInTwo, description } = props;

  let headlinePart1 = headline.split(" ")[0];
  let headlinePart2 = headline.substring(headlinePart1.length + 1);

  return (
    <div className={styles.container}>
      <Image
        src="https://fra.cloud.appwrite.io/v1/storage/buckets/697755ed000e9dafb3c5/files/69776371000c9d6b0155/view?project=69775586003a91cac182&mode=admin"
        alt=""
        width={444}
        height={330}
        className={styles.image}
      />
      {splitInTwo ? (
        <>
          <div className={styles.headline}>{headlinePart1}</div>
          <div className={styles.headline}>{headlinePart2}</div>
        </>
      ) : (
        <div className={styles.headline}>{headline}</div>
      )}
      <p className={styles.text}>{description}</p>
    </div>
  );
}
