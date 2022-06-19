import React from 'react';
import cn from 'classnames';

const BlockScrollable = ({className, children, ...props}) => {
  return (
    <div {...props} className={cn("block-scrollable", className)}>
      {children}
    </div>
  );
}

export default BlockScrollable;