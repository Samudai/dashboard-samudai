import React from 'react';
import cn from 'classnames';
import './Button.scss';

const Button = ({ color = 'orange', className, children, ...props }) => {
  return (
    <button
      type="button"
      className={cn('button', color, className)}
      {...props}
    >
      {children}
    </button>
  );
};
export default Button;
