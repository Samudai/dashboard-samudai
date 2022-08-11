import React, { useEffect } from 'react';
import Detail from './comps/BlockDetail';
import DragButton from './comps/BlockDragButton';
import Header from './comps/BlockHeader';
import Scrollable from './comps/BlockScrollable';
import Title from './comps/BlockTitle';
import Link from './comps/BlockLink';
import clsx from 'clsx';
import { useResize } from 'hooks/useResize';
import { getMediaClasses } from 'utils/breakpoint/getMediaClasses';
import { BlockProps } from './types';
import './Block.scss';

const Block = React.forwardRef<HTMLDivElement, BlockProps>(
  ({ className, media, additionalClass, children, ...props }, ref) => {
    const { elementRef, contentSize } = useResize<HTMLDivElement>();
    const mediaClasses = getMediaClasses(media || {}, contentSize.width);

    useEffect(() => {
      if (ref && typeof ref === 'object') {
        ref.current = elementRef.current;
      }
    }, [elementRef.current]);

    return (
      <div
        {...props}
        ref={elementRef}
        className={clsx('block', className, additionalClass, mediaClasses)}
      >
        {children}
      </div>
    );
  }
);

export default Object.assign(Block, {
  Title,
  Header,
  Detail,
  Scrollable,
  DragButton,
  Link
});
