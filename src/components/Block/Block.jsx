import React from 'react';
import BlockHeader from './comps/BlockHeader';
import BlockTitle from './comps/BlockTitle';
import BlockDetail from './comps/BlockDetail';
import BlockScrollable from './comps/BlockScrollable';
import getBlockClasses from './getBlockClasses';
import './Block.scss';
import BlockDragButton from './comps/BlockDragButton';

const Block = ({
  className,
  mini,
  extraClass,
  isDraggable,
  isDraggableActive,
  onClickDrag,
  children,
  ...props
}) => {
  console.log(onClickDrag)
  const cls = { className, mini, extraClass, isDraggable, initial: 'block' };

  return (
    <div {...props} className={getBlockClasses(cls)}>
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
