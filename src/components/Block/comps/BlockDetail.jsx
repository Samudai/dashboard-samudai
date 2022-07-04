import DotsIcon from '@ui/SVG/DotsIcon';
import cn from 'classnames';
import React from 'react';

const BlockDetail = ({ className, button, type, ...props }) => {
  return (
    <div className={cn('block-detail', type, className)}>
      <button {...props}>
        <DotsIcon type={type} />
      </button>
    </div>
  );
};

export default BlockDetail;
