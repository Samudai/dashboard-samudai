import React from 'react';
import cn from 'classnames';
import './Switch.scss';

const Switch = ({ className, active, ...props }) => {
  return (
    <button {...props} className={cn('switch', className, { active })}>
      <div className="switch__track">
        <span className="switch__thumb"></span>
        <span className="switch__thumb switch__thumb_hidden"></span>
      </div>
    </button>
  );
};

export default Switch;
