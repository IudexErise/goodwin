"use client";

import { AppwriteImage } from "@/shared/components/AppwriteImage/AppwriteImage";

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
      {/*      <AppwriteImage
        name={`skill${skillNumber}`}
        alt=""
        width={444}
        height={330}
        className={styles.image}
      /> */}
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
