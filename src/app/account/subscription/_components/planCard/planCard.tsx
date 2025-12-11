'use client';

import { AppwriteImage } from '@/shared/components/AppwriteImage/AppwriteImage';

import styles from './planCard.module.scss';

type PlanCardProps = {
  planName: string;
  imageName: string;
  discount: number;
  currencyAmount: string;
  details: string;
  initialPrice: number;
  finalPrice: number;
  active?: boolean;
  endDate?: string;
};

export default function PlanCard(props: PlanCardProps) {
  const {
    planName,
    imageName,
    discount,
    currencyAmount,
    details,
    initialPrice,
    finalPrice,
    active,
    endDate,
  } = props;

  return (
    <div className={styles.dealContainer}>
      {!active && (
        <div>
          <svg
            className={styles.deal}
            width="178"
            height="85"
            viewBox="0 0 178 85"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M170 69L178 70.1305L170 85L170 69Z" fill="#4C0016" />
            <path
              d="M-1.02199e-07 6.01478L0 3.67675L178 6.01479L178 70.1308C108.467 64.1361 69.5096 64.632 -2.9048e-06 70.1308L-2.79867e-06 67.7028L33.986 37.0387L-1.02199e-07 6.01478Z"
              fill="#A5300C"
            />
            <path
              d="M-1.02199e-07 6.01478L0 3.67675L178 6.01479L178 70.1308C108.467 64.1361 69.5096 64.632 -2.9048e-06 70.1308L-2.79867e-06 67.7028L33.986 37.0387L-1.02199e-07 6.01478Z"
              fill="url(#paint0_radial_8774_54312)"
              fill-opacity="0.1"
            />
            <path
              d="M-1.60701e-07 3.67639C69.2691 -0.845205 108.219 -1.59155 178 3.6764L178 67.1549C108.787 61.258 69.7408 63.0842 -0.00390921 67.7055L33.986 34.4349L-1.60701e-07 3.67639Z"
              fill="url(#paint1_linear_8774_54312)"
            />
            <defs>
              <radialGradient
                id="paint0_radial_8774_54312"
                cx="0"
                cy="0"
                r="1"
                gradientUnits="userSpaceOnUse"
                gradientTransform="translate(89 36.9038) rotate(-180) scale(89 33.227)"
              >
                <stop stop-color="#FAFE26" />
                <stop offset="1" stop-color="#1B03AE" />
              </radialGradient>
              <linearGradient
                id="paint1_linear_8774_54312"
                x1="178"
                y1="33.8527"
                x2="-0.00390773"
                y2="33.8527"
                gradientUnits="userSpaceOnUse"
              >
                <stop stop-color="#CB4609" />
                <stop offset="1" stop-color="#CEC78D" />
              </linearGradient>
            </defs>
          </svg>
          <svg
            className={styles.deal__mobile}
            width="110"
            height="52"
            viewBox="0 0 110 52"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M104.501 41.9111L109.5 42.909L104.501 51.89L104.501 41.9111Z"
              fill="#4C0016"
            />
            <path
              d="M0.52343 3.43455L0.52343 1.99511L109.5 3.43456L109.5 42.9085C66.9297 39.2177 43.0791 39.523 0.523428 42.9085L0.523428 41.4137L21.3306 22.5348L0.52343 3.43455Z"
              fill="#A5300C"
            />
            <path
              d="M0.52343 3.43455L0.52343 1.99511L109.5 3.43456L109.5 42.9085C66.9297 39.2177 43.0791 39.523 0.523428 42.9085L0.523428 41.4137L21.3306 22.5348L0.52343 3.43455Z"
              fill="url(#paint0_radial_8838_8234)"
              fill-opacity="0.1"
            />
            <path
              d="M0.5 1.99489C42.9075 -0.737437 66.7788 -0.962188 109.5 2.22115L109.5 40.5802C67.1267 37.0168 43.2149 38.6239 0.51615 41.4165L21.3325 20.808L0.5 1.99489Z"
              fill="url(#paint1_linear_8838_8234)"
            />
            <defs>
              <radialGradient
                id="paint0_radial_8838_8234"
                cx="0"
                cy="0"
                r="1"
                gradientUnits="userSpaceOnUse"
                gradientTransform="translate(55.0117 22.4518) rotate(-180) scale(54.4883 20.4567)"
              >
                <stop stop-color="#FAFE26" />
                <stop offset="1" stop-color="#1B03AE" />
              </radialGradient>
              <linearGradient
                id="paint1_linear_8838_8234"
                x1="109.5"
                y1="20.6531"
                x2="0.499999"
                y2="20.6531"
                gradientUnits="userSpaceOnUse"
              >
                <stop stop-color="#CB4609" />
                <stop offset="1" stop-color="#CEC78D" />
              </linearGradient>
            </defs>
          </svg>

          <div className={styles.dealAmount}>−{discount}%</div>
        </div>
      )}
      <div className={styles.container}>
        <AppwriteImage
          className={styles.image}
          name={imageName}
          width={456}
          height={675}
          alt=""
        />
        <AppwriteImage
          className={styles.image__mobile}
          name={`${imageName}Mobile`}
          width={350}
          height={304}
          alt=""
        />
        <h4 className={styles.headline}>{planName.split(' ')[0]}</h4>
        <h4 className={styles.headline}>{planName.split(' ')[1]}</h4>
        <AppwriteImage
          className={styles.currency}
          name="currency"
          width={134}
          height={165}
          alt=""
        />
        <p className={styles.text}>{currencyAmount} чар на месяц</p>
        <p className={styles.subtext}>{details}</p>
        {active ? (
          <div className={styles.endDate}>Действует до {endDate}</div>
        ) : (
          <button className={styles.button}>
            Купить за <del>{initialPrice}</del> {finalPrice} ₽
          </button>
        )}
      </div>
    </div>
  );
}
