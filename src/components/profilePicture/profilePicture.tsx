"use client";

import regenerate from "../../../public/regenerate.svg";
import styles from "./profilePicture.module.scss";
import Image from "next/image";
import { AppwriteImage } from "@/shared/components/AppwriteImage/AppwriteImage";
import { AvatarContext } from "@/contexts/avatar";
import { useTooltipContext } from "@/contexts/tooltips";
import { useContext, useState } from "react";

export default function ProfilePicture() {
  const { avatar, setAvatar } = useContext(AvatarContext)!;
  const { currentTooltip, isAnimationComplete } = useTooltipContext();
  const [generatedNumbers, setGeneratedNumbers] = useState<number[]>([]);

  const generateRandomNumber = () => {
    let newNumber: number;
    do {
      newNumber = Math.floor(Math.random() * 101);
    } while (generatedNumbers.includes(newNumber));
    setAvatar(newNumber.toString());
    setGeneratedNumbers([...generatedNumbers, newNumber]);
    localStorage.setItem("avatar", newNumber.toString());
  };

  return (
    <div
      className={`${styles.profiles}  ${
        currentTooltip === 1 && !isAnimationComplete
          ? styles.profiles_active
          : ""
      }`}
    >
      {avatar === null ? (
        <div className={styles.avatar} />
      ) : (
        <AppwriteImage
          name={`avatar${avatar}`}
          className={styles.avatar}
          alt="Ваш аватар"
          width={348}
          height={348}
          priority={true}
        />
      )}
      <div className={styles.frame}>
        <button
          className={`${styles.button} ${styles.button_regenerate}`}
          onClick={() => generateRandomNumber()}
        >
          <Image src={regenerate} alt="" />
        </button>
      </div>
    </div>
  );
}
