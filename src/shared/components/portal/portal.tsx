"use client";

import React, { ReactNode, useEffect, useState } from "react";
import { createPortal } from "react-dom";

type PortalProps = {
  children: ReactNode;
  selector?: string;
};

export default function Portal({
  children,
  selector = "#portal",
}: PortalProps): React.ReactElement | null {
  const [mounted, setMounted] = useState(false);
  const [element, setElement] = useState<Element | null>(null);

  useEffect(() => {
    const el = document.querySelector(selector);
    setElement(el);
    setMounted(true);
  }, [selector]);

  if (!mounted || !element) return null;

  return createPortal(children, element) as unknown as React.ReactElement;
}
