import React from 'react';
import cn from 'classnames';
import './Switch.scss';

const Switch = ({ className, component, active, ...props }) => {
  const Component = component ?? "button";
  return (
    <Component {...props} className={cn('switch', className, { active })}>
      <div className="switch__track">
        <span className="switch__thumb"></span>
        <span className="switch__thumb switch__thumb_hidden"></span>
      </div>
    </Component>
  );
};

export default Switch;
