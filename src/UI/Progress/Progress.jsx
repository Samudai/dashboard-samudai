import React from 'react';
import cn from 'classnames';
import './Progress.scss';

const Progress = ({ percent, color, className, ...props }) => {
  return (
    <div {...props} className={cn("progress", className)}>
      <span className="progress-line" style={{ backgroundColor: color, width: `${percent}%` }}></span>
    </div>
  );
};

export default Progress;
