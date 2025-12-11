import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

type PortalProps = {
  children: any; //React.ReactNode;
  show?: boolean;
  onClose?: () => void;
  selector?: string;
};

const Portal = ({ children, selector = '#portal' }: PortalProps) => {
  const [mounted, setMounted] = useState(false);
  const [element, setElement] = useState<Element | null>(null);

  useEffect(() => {
    const el = document.querySelector(selector);
    setElement(el);
    setMounted(true);
  }, [selector]);

  return mounted && element ? createPortal(children, element) : null;
};
export default Portal;
