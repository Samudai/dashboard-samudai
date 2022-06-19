import React from 'react';

const BlockTitle = ({ type = "h3", children, ...props }) => {
  const Title = ["h3", "h4", "h5"].includes(type) ? type : "h3";
  return (
    <Title className="block-title" {...props}>
      {children}
    </Title>
  );
}

export default BlockTitle;