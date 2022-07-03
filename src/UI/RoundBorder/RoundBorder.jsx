import React from 'react';
import cn from 'classnames';
import './RoundBorder.scss';

const RoundBorder = ({ className, color }) => {
  return (
    <div className={cn("round-border", className)}>
      <span></span>
      <i></i>
    </div>
  );
}

export default RoundBorder;