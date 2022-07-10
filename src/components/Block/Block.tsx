import React, { useState, useEffect, useRef, Ref } from 'react';
import Header from './comps/BlockHeader';
import Title from './comps/BlockTitle';
import Detail from './comps/BlockDetail';
import Scrollable from './comps/BlockScrollable';
import DragButton from './comps/BlockDragButton';
import getBlockClasses from './getBlockClasses';
import { createResizer } from '@/scripts/resizer';
import { getMediaClasses } from '../../scripts/breakpoint/getMediaClasses';
import { BlockProps } from './types';
import './Block.scss';

const Block = React.forwardRef<HTMLDivElement, BlockProps>((props, ref) => {
  const {
    className,
    extraClass,
    isDraggable,
    isDraggableActive,
    onClickDrag,
    children,
    media,
    ...restProps
  } = props;
  const blockRef = useRef<HTMLDivElement>(null);
  const [mediaClasses, setMediaClasses] = useState<string | null>(null);
  const blockClasses = getBlockClasses({
    className,
    extraClass,
    isDraggable,
    mediaClasses,
    initial: 'block',
  });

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
    <div {...restProps} ref={blockRef} className={blockClasses}>
      <DragButton
        isDraggable={isDraggable}
        onClickDrag={onClickDrag}
        isDraggableActive={isDraggableActive}
      />
      {children}
    </div>
  );
});

export default Object.assign(Block, { Title, Header, Detail, Scrollable });
