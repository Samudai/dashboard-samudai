import React from 'react';
import cn from 'classnames';

const BlockTitle = ({ type = "h3", className, children, ...props }) => {
  const Title = ["h3", "h4", "h5"].includes(type) ? type : "h3";
  return (
    <Title {...props} className={cn("block-title", className)}>
      {children}
    </Title>
  );
}

export default BlockTitle;