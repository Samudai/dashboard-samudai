import DetailIcon from '@ui/SVG/DetailIcon';
import cn from 'classnames';
import React from 'react';

const BlockDetail = ({ className, button, ...props }) => {
  return (
    <div className={cn('block-detail', className)}>
      <button {...props}>
        <DetailIcon />
      </button>
    </div>
  );
};

export default BlockDetail;
