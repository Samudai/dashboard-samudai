import React, { useState, useEffect, useRef } from 'react';
import Header from './comps/BlockHeader';
import Title from './comps/BlockTitle';
import Detail from './comps/BlockDetail';
import Scrollable from './comps/BlockScrollable';
import DragButton from './comps/BlockDragButton';
import getBlockClasses from './getBlockClasses';
import { createResizer } from '@/scripts/resizer';
import { getMediaClasses } from '../../scripts/breakpoint/getMediaClasses';
import './Block.scss';

const Block = React.forwardRef((props, ref) => {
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
  const blockRef = useRef();
  const [mediaClasses, setMediaClasses] = useState(null);
  const blockClasses = getBlockClasses({
    className,
    extraClass,
    isDraggable,
    mediaClasses,
    initial: 'block',
  });

  const onResize = (width) => {
    const cls = getMediaClasses(media, width);
    if (cls !== mediaClasses) {
      setMediaClasses(cls);
    }
  };

  const setRefs = (node) => {
    if (ref) ref.current = node;
    blockRef.current = node;
  };

  useEffect(() => {
    if (!media) return;
    const resizeObserver = createResizer(onResize);
    resizeObserver.observe(blockRef.current);
    return () => resizeObserver.disconnect();
  }, [media, mediaClasses]);

  return (
    <div {...restProps} ref={setRefs} className={blockClasses}>
      <DragButton
        isDraggable={isDraggable}
        onClickDrag={onClickDrag}
        isDraggableActive={isDraggableActive}
      />
      {children}
    </div>
  );
});

Object.assign(Block, {
  Header,
  Title,
  Detail,
  Scrollable,
});

export default Block;
