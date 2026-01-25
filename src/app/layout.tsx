"use client";

import React, { Suspense } from "react";

import { AccountContextProvider } from "@/contexts/account/context";

import { Jost } from "next/font/google";
const jost = Jost({ subsets: ["latin"] });

import "./globals.css";
import { TaleContextProvider } from "@/contexts/tale/context";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html prefix="og: http://ogp.me.ns#" lang="ru">
      <body className={jost.className}>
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
