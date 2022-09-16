import React from 'react';
import clsx from 'clsx';
import './Button.scss';

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  color?:
    | 'orange'
    | 'green'
    | 'blue'
    | 'yellow'
    | 'lavender'
    | 'gray'
    | 'white'
    | 'black'
    | 'transparent';
  type?: 'submit' | 'reset' | 'button';
  className?: string;
  children?: React.ReactNode;
};

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ color = 'orange', type = 'button', className, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        {...props}
        type={type}
        className={clsx('button', color, className)}
      >
        {children}
      </button>
    );
  }
);
export default Button;
