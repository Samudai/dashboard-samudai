import { useEffect, useRef, useState } from 'react';
import { createResizer } from './resizer';

export interface ContentSizeType {
  width: number;
  height: number;
}

function useResize<E extends HTMLElement>() {
  const elementRef = useRef<E>(null);
  const [contentSize, setContentSize] = useState<ContentSizeType>({
    width: 0,
    height: 0,
  });

  useEffect(() => {
    if (elementRef.current) {
      let observer = createResizer((data) => {
        setContentSize(data);
      });
      observer.observe(elementRef.current);

      return () => {
        observer.disconnect();
      };
    }
  }, [elementRef.current]);

  return { elementRef, contentSize };
}

export default useResize;
