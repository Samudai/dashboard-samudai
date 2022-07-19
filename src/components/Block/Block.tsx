import React, { useState, useEffect, useRef } from 'react';
import clsx from 'clsx';
import Header from './comps/BlockHeader';
import Title from './comps/BlockTitle';
import Detail from './comps/BlockDetail';
import Scrollable from './comps/BlockScrollable';
import DragButton from './comps/BlockDragButton';
import { createResizer } from 'root/utils/device/resizer';
import { getMediaClasses } from 'root/utils/breakpoint/getMediaClasses';
import { BlockProps } from './types';
import './Block.scss';

const Block = React.forwardRef<HTMLDivElement, BlockProps>(
  ({ className, media, additionalClass, children, ...props }, ref) => {
    const blockRef = useRef<HTMLDivElement>(null);
    const [mediaClasses, setMediaClasses] = useState<string | null>(null);

    const onResize = (width: number) => {
      if (media) {
        const cls = getMediaClasses(media, width);
        if (cls !== mediaClasses) {
          setMediaClasses(cls);
        }
      }
    };

    useEffect(() => {
      if (ref && blockRef.current) {
        if (typeof ref === 'function') {
          ref(blockRef.current);
        } else {
          ref.current = blockRef.current;
        }
      }
    }, [blockRef.current]);

    useEffect(() => {
      if (!media || !blockRef.current) return;
      const resizeObserver = createResizer(onResize);
      resizeObserver.observe(blockRef.current);
      return () => resizeObserver.disconnect();
    }, [media, mediaClasses]);

    return (
      <div
        {...props}
        ref={blockRef}
        className={clsx('block', className, additionalClass, mediaClasses)}
      >
        {children}
      </div>
    );
  },
);

export default Object.assign(Block, { Title, Header, Detail, Scrollable, DragButton });
