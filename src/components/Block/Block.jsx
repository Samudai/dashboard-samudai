import React, { useState, useEffect, useRef } from 'react';
import BlockHeader from './comps/BlockHeader';
import BlockTitle from './comps/BlockTitle';
import BlockDetail from './comps/BlockDetail';
import BlockScrollable from './comps/BlockScrollable';
import BlockDragButton from './comps/BlockDragButton';
import getBlockClasses from './getBlockClasses';
import { createResizer } from '@/scripts/resizer';
import { getMediaClasses } from '../../scripts/breakpoint/getMediaClasses';
import './Block.scss';

const Block = ({
  className,
  mini,
  extraClass,
  isDraggable,
  isDraggableActive,
  onClickDrag,
  children,
  media,
  ...props
}) => {
  const blockRef = useRef();
  const [mediaClasses, setMediaClasses] = useState(null);
  const cls = { className, mini, extraClass, isDraggable, mediaClasses, initial: 'block' };

  const onResize = (width) => {
    const cls = getMediaClasses(media, width);
    console.log('re', cls, mediaClasses)
    if(cls !== mediaClasses) {
      setMediaClasses(cls);
    }
  };

  useEffect(() => {
    if(!media) return;
    const resizeObserver = createResizer(onResize);
    resizeObserver.observe(blockRef.current);
    return () => resizeObserver.disconnect();
  }, [media, mediaClasses]);

  return (
    <div ref={blockRef} {...props} className={getBlockClasses(cls)}>
      <BlockDragButton
        isDraggable={isDraggable}
        onClickDrag={onClickDrag}
        isDraggableActive={isDraggableActive}
      />
      {children}
    </div>
  );
};

Block.Title = BlockTitle;
Block.Header = BlockHeader;
Block.Detail = BlockDetail;
Block.Scrollable = BlockScrollable;

export default Block;
