import React from 'react';
import cn from 'classnames';
import MoveHandIcon from '@ui/SVG/MoveHandIcon';

const BlockDragButton = ({ isDraggable, isDraggableActive, onClickDrag }) => {
  return isDraggable ? (
    <button
      className={cn('block-move-drag', { active: isDraggableActive })}
      onClick={onClickDrag}
    >
      <MoveHandIcon />
    </button>
  ) : null;
};

export default BlockDragButton;
