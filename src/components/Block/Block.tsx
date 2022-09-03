import React, { useEffect } from 'react';
import Detail from './elements/BlockDetail';
import DragButton from './elements/BlockDragButton';
import Header from './elements/BlockHeader';
import Scrollable from './elements/BlockScrollable';
import Title from './elements/BlockTitle';
import Link from './elements/BlockLink';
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
        data-role="block-scrollable"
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
