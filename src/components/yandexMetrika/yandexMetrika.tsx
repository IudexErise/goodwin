'use client';

import { useEffect } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';

declare const ym: any;

export default function YandexMetrika() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    const url = `${pathname}?${searchParams}`;

    if (typeof ym !== 'undefined') {
      ym(98098343, 'hit', url);
    }
  }, [pathname, searchParams]);

  return null;
}
