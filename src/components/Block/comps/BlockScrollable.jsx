import React from 'react';
import cn from 'classnames';

const BlockScrollable = ({className, children, component, ...props}) => {
  const Tag = component ?? "div";
  return (
    <Tag {...props} className={cn("block-scrollable", className)}>
      {children}
    </Tag>
  );
}

export default BlockScrollable;