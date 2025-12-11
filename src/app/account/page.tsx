'use client';

import Image from 'next/image';
import { useContext } from 'react';

import stars from '@public/BG.png';
import starsMob from '@public/BG-MOB.png';

import { AvatarContextProvider } from '@/contexts/avatar';
import { AccountContext } from '@/contexts/account/context';
import { TooltipProvider, useTooltipContext } from '@/contexts/tooltips';

import Tooltip from '@/shared/components/tooltip/tooltip';
import Header from '@/shared/components/header/header';
import Footer from '@/shared/components/footer/footer';

import AccountSettings from './_components/accountSettings/accountSettings';
import ProfilePicture from './_components/profilePicture/profilePicture';

import { TOOLTIPS } from './_lib/constants';

import styles from './page.module.scss';

export default function Account() {
  const { account } = useContext(AccountContext);
  const { user } = account || {};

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
        <AvatarContextProvider>
          <Header hideContext={true} />
          <main>
            <TooltipProvider>
              <Tooltip tooltips={TOOLTIPS} />
              <div className={`${styles.container}`}>
                <h2 className={`${styles.title}`}>Аккаунт</h2>
                <div className={styles.sections}>
                  <h3 className={styles.section__active}>Настройки</h3>
                  <SubscriptionLink />
                </div>
                <div className={`${styles.content}`}>
                  <ProfilePicture />
                  <AccountSettings
                    email={user?.email || ''}
                    name={user?.name || ''}
                    provider={''}
                  />
                </div>
              </div>
            </TooltipProvider>
          </main>
        </AvatarContextProvider>
      </div>
      <Footer />
    </>
  );
}

function SubscriptionLink() {
  const { currentTooltip, isAnimationComplete } = useTooltipContext();
  return (
    /*     <Link href="/account/subscription"> */
    <h3
      className={`${styles.section__inactive} ${
        currentTooltip === 2 && !isAnimationComplete
          ? styles.section_highlight
          : ''
      } `}
    >
      Чары
    </h3>
    /*     </Link> */
  );
}
