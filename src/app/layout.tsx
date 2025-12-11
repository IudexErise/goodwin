'use client';

import React, { Suspense } from 'react';
import Script from 'next/script';

import { AccountContextProvider } from '@/contexts/account/context';
import YandexMetrika from '@/components/yandexMetrika/yandexMetrika';

import { Jost } from 'next/font/google';
const jost = Jost({ subsets: ['latin'] });

import './globals.css';
import { TaleContextProvider } from '@/contexts/tale/context';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html prefix="og: http://ogp.me.ns#" lang="ru">
      <body className={jost.className}>
        <Script id="metrika-counter" strategy="afterInteractive">
          {`(function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
              m[i].l=1*new Date();
              for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
              k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})
              (window, document, "script", "https://mc.yandex.ru/metrika/tag.js", "ym");
 
              ym(98098343, "init", {
                    defer: true,
                    clickmap:true,
                    trackLinks:true,
                    accurateTrackBounce:true,
                    webvisor:true
              });`}
        </Script>
        <Suspense fallback={<></>}>
          <YandexMetrika />
        </Suspense>
        <AccountContextProvider>
          <TaleContextProvider>
            {children}
            <div id="portal"></div>
          </TaleContextProvider>
        </AccountContextProvider>
      </body>
    </html>
  );
}
