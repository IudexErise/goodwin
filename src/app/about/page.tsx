"use client";

import Image from "next/image";
import Link from "next/link";

import Header from "@/shared/components/header/header";
import Footer from "@/shared/components/footer/footer";
import { AppwriteImage } from "@/shared/components/AppwriteImage/AppwriteImage";

import letter from "@public/letter.svg";
import stars from "@public/BG.png";
import starsMob from "@public/BG-MOB.png";
import videoCover from "@public/aboutVideoCover.png";

import SkillCard from "./_components/skillCard/skillCard";

import styles from "./page.module.scss";

export default function About() {
  return (
    <>
      <div className={`${styles.wrapper} ${styles.background}`}>
        <Image
          className={`${styles.bg__stars_desk} ${styles.bg__stars}`}
          src={stars}
          alt=""
        />
        <Image
          className={`${styles.bg__stars_mob} ${styles.bg__stars}`}
          src={starsMob}
          alt=""
        />
        <Header />
        <main className={styles.main}>
          <div className={styles.about}>
            <div className={styles.about__textSection}>
              <h2 className={styles.about__headline}>О проекте</h2>
              <div className={styles.about__line} />
              <div className={styles.about__quote}>
                {/*                <AppwriteImage
                  width={54}
                  height={38}
                  alt=""
                  name="quotes"
                  className={styles.about__quotes}
                /> */}
                <p className={styles.about__hello}>Привет, друзья!</p>
              </div>
              <div className={styles.about__lineMobile} />
              <p className={styles.about__text}>На связи команда «Гудвина»!</p>
              <p className={styles.about__text}>
                На протяжении долгого времени мы трудились и продолжаем
                трудиться над созданием{" "}
                <span className={styles.about__textBold}>
                  уникального сервиса
                </span>
                , который станет спутником наших юных пользователей в мир{" "}
                <span className={styles.about__textBold}>развития</span> и{" "}
                <span className={styles.about__textBold}>воображения</span>!
              </p>
              <p className={styles.about__text}>
                «Гудвин» создан для детей{" "}
                <span className={styles.about__textBold}>школьного</span> и{" "}
                <span className={styles.about__textBold}>дошкольного</span>{" "}
                возрастов, начиная с 4 лет. Он работает при помощи нейросетей и
                является полезным инструментом для развития различных навыков у
                детей.
              </p>
              <p className={styles.about__text}>
                С «Гудвином» ребенок может развиваться{" "}
                <span className={styles.about__textBold}>самостоятельно</span>,
                а у взрослых будет больше свободного времени на себя.
              </p>
              <div className={styles.about__line} />
            </div>
            <div className={styles.video}>
              <Image src={videoCover} alt="" className={styles.video__cover} />
              <video
                className={styles.video__animation}
                muted
                loop
                autoPlay
                playsInline
              >
                <source src="./aboutProjectVideo.webm" type="video/webm" />
                <source src="./aboutProjectVideo.ogv" type="video/ogg" />
                <source src="./aboutProjectVideo.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
          <div className={styles.skills}>
            <h2 className={styles.skills__headline}>
              Во время создания, чтения и прослушивания сказок ребёнок
              развивает:
            </h2>
            <div className={styles.skills__cards}>
              <SkillCard
                skillNumber="1"
                headline="Навыки чтения"
                description="Интерес ребёнка к созданным сказкам позволит улучшить скорость чтения и запоминание слов. 
              Мы сделали шрифт максимально комфортным для разных возрастов."
                splitInTwo={false}
              />
              <SkillCard
                skillNumber="2"
                headline="Навыки письма"
                description="Дети могут практиковаться в формулировке и описании историй, что 
              положительно будет сказываться на их грамотности и языковом развитии."
                splitInTwo={false}
              />
              <SkillCard
                skillNumber="3"
                headline="Творческое мышление"
                description="Использование сервиса позволяет детям проявить фантазию в создании 
              уникальных историй. Это способствует развитию творческого мышления и воображения."
                splitInTwo={false}
              />
              <SkillCard
                skillNumber="4"
                headline="Компьютерные навыки"
                description="Использование «Гудвина» даёт детям возможность ознакомиться с технологиями 
              нейросетей и понять, как с ними можно взаимодействовать и как их применять."
                splitInTwo={true}
              />
              <SkillCard
                skillNumber="5"
                headline="Эмоциональный отклик"
                description="Создание собственных сказок может помочь детям выразить свои чувства 
              через истории, что позволяет лучше понять и управлять своими эмоциями."
                splitInTwo={true}
              />
              <SkillCard
                skillNumber="6"
                headline="Вдохновение и мотивацию"
                description="«Гудвин» может вдохновить детей на написание собственных сказок, стать 
              источником мотивации к развивитию и созданию чего-то уникального и ценного."
                splitInTwo={true}
              />
            </div>
          </div>
          <div className={styles.technologies}>
            <div className={styles.technologies__textSection}>
              <p className={styles.technologies__text}>
                В проекте используется контент, –
                <span className={styles.technologies__text__highlighted}>
                  {" "}
                  Текст, Изображения, Аудио{" "}
                </span>
                – сгенерированный при помощи следующих сервисов и продуктов*:
              </p>
              <p className={styles.technologies__textUnder}>
                *Мы внимательно следим за качеством своего контента и используем
                актуальные версии сервисов
              </p>
            </div>
            <div className={styles.technologies__list}>
              <div className={styles.technologies__item}>
                {/*                 <AppwriteImage name="gpt" width={60} height={60} alt="" /> */}
                <p className={styles.technologies__item__name}>
                  OpenAI’s ChatGPT и Text-to-speech
                </p>
              </div>
              <div className={styles.technologies__item}>
                {/*                 <AppwriteImage name="fusion" width={60} height={60} alt="" /> */}
                <p className={styles.technologies__item__name}>
                  FusionBrain.AI (Kandinsky)
                </p>
              </div>
              <div className={styles.technologies__item}>
                {/*                 <AppwriteImage name="leonardo" width={60} height={60} alt="" /> */}
                <p className={styles.technologies__item__name}>Leonardo.AI</p>
              </div>
              <div className={styles.technologies__item}>
                {/*                 <AppwriteImage name="icmd" width={60} height={60} alt="" /> */}
                <p className={styles.technologies__item__name}>
                  Image Creator from Microsoft Designer
                </p>
              </div>
            </div>
            <p className={styles.technologies__textUnderMobile}>
              *Мы внимательно следим за качеством своего контента и используем
              актуальные версии сервисов
            </p>
          </div>
          <div className={styles.contacts}>
            <Image
              width={150}
              height={100}
              alt=""
              src={letter}
              className={styles.contacts__letter}
            />
            <p className={styles.contacts__text}>
              Мы стремимся быть как можно ближе к нашей аудитории и развивать
              различные каналы коммуникации. Вы можете связаться с нами, чтобы
              задать вопрос, поделиться мнением о проекте или предложить свою
              идею, одним из следующих способов:
            </p>
            <div className={styles.contacts__links}>
              <Link
                href="mailto:admin@goodwin-tales.com"
                className={styles.contacts__links__item}
              >
                {/*                 <AppwriteImage
                  width={48}
                  height={48}
                  alt=""
                  name="mail"
                  className={styles.contacts__links__item__icon}
                /> */}
                <span className={styles.contacts__links__item__name}>
                  admin@goodwin-tales.com
                </span>
                {/*                 <AppwriteImage width={18} height={18} alt="" name="link" /> */}
              </Link>
              <Link
                href="https://t.me/Goodwintales"
                className={styles.contacts__links__item}
                target="_blank"
              >
                {/*                 <AppwriteImage
                  width={48}
                  height={48}
                  alt=""
                  name="tg"
                  className={styles.contacts__links__item__icon}
                /> */}
                <span className={styles.contacts__links__item__name}>
                  Телеграм
                </span>
                {/*                 <AppwriteImage width={18} height={18} alt="" name="link" /> */}
              </Link>
              <Link
                href="https://vk.com/goodwin_skazki"
                target="_blank"
                className={styles.contacts__links__item}
              >
                {/*                 <AppwriteImage
                  width={48}
                  height={48}
                  alt=""
                  name="vk"
                  className={styles.contacts__links__item__icon}
                /> */}
                <span className={styles.contacts__links__item__name}>
                  Вконтакте
                </span>
                {/*                 <AppwriteImage width={18} height={18} alt="" name="link" /> */}
              </Link>
            </div>
          </div>
          <div className={styles.message}>
            {/*             <AppwriteImage
              width={32}
              height={23}
              alt=""
              name="quotes"
              className={styles.message__quotesMobile}
            /> */}
            <div className={styles.message__line} />
            <div className={styles.message__quote}>
              {/*               <AppwriteImage
                width={54}
                height={38}
                alt=""
                name="quotes"
                className={styles.message__quotes}
              /> */}
              <p className={styles.message__text}>
                Мы благодарны каждому из вас за то, что вы с нами! Надеемся, что
                «Гудвин» станет для вас спутником в мир безграничного волшебства
                и воображения. Мы же, в свою очередь, будем помогать ему в этом.
              </p>
            </div>
            <div className={styles.message__line} />
            <p className={styles.message__signature}>Команда «Гудвина»</p>
          </div>
        </main>
      </div>
      <Footer />
    </>
  );
}
