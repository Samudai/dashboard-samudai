import React from 'react';
import cn from 'classnames';

const BlockHeader = ({ className, children, ...props }) => {
  return (
    <header {...props} className={cn("block-header", className)}>
      {children}
    </header>
  );
}

export default BlockHeader;