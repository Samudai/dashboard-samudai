import React from 'react';
import cn from 'classnames';
import buttonColors from './buttonColors.json';
import './Button.scss';

const Button = ({ color = 'default', className, children, ...props }) => {
  return (
    <button
      type="button"
      className={cn('button', className)}
      style={{ backgroundColor: buttonColors[color || 'default'] }}
      {...props}
    >
      {children}
    </button>
  );
};
export {buttonColors};
export default Button;
